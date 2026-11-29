import { spawn } from "node:child_process";
import { once } from "node:events";
import { rm, writeFile } from "node:fs/promises";
import http  from "node:http";
import { afterAll, beforeAll, expect, it } from "vitest";

const BIG_FILE = "data/reports/2026/big.csv";
const SIZE = 20 * 1024 * 1024;

beforeAll(() => writeFile(BIG_FILE, "x".repeat(SIZE)));
afterAll(() => rm(BIG_FILE, {force: true})); 

it("finsihes an in-flight download and exits within 5 seconds of SIGTERM", async () => {
    const server = spawn("node", ["dist/server.js"], { env: { ...process.env, PORT: "3999"}});
    await once(server.stdout, "data");

    const download = await new Promise<http.IncomingMessage>((resolve) => 
    http.get({port:3999, path: "/files/reports/2026/big.csv" }, resolve));

    let received = 0;
    download.on("data", (chunck) => (received += chunck.length));
    download.on("error", () => {});
    download.pause();
    const closed = new Promise((resolve) => download.on("close", resolve));

    const start = Date.now();
    server.kill("SIGTERM");
    setTimeout(() => download.resume(), 1500);
    const  [code] = await once(server, "exit");
    const elapsed = Date.now() - start;
    await closed;

    console.log({ received, code, elapsed });
    expect(received).toBe(SIZE);
    expect(code).toBe(0);
    expect(elapsed).toBeLessThan(5000);
}, 15000)