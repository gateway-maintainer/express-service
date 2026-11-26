import { spawn } from "node:child_process";
import net from "node:net";
import { performance } from "node:perf_hooks";

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close(() => reject(new Error("Could not determine port")));
        return;
      }
      const { port } = address;
      server.close((err) => {
        if (err) reject(err);
        else resolve(port);
      });
    });
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function stopChild(child) {
  return new Promise((resolve) => {
    if (child.exitCode !== null || child.killed) {
      resolve();
      return;
    }
    child.once("exit", () => resolve());
    child.kill("SIGTERM");
  });
}

async function measureOnce() {
  const port = await getFreePort();
  const start = performance.now();
  const child = spawn(process.execPath, ["dist/server.js"], {
    env: { ...process.env, PORT: String(port) },
    stdio: "ignore"
  });

  try {
    while (true) {
      if (child.exitCode !== null) {
        throw new Error(`Server exited early with code ${child.exitCode}`);
      }
      try {
        const res = await fetch(`http://127.0.0.1:${port}/health`);
        if (res.status === 200) {
          return performance.now() - start;
        }
      } catch {
      }
      await sleep(10);
    }
  } finally {
    await stopChild(child);
  }
}

const runs = [];
for (let i = 0; i < 5; i++) {
  const elapsed = await measureOnce();
  runs.push(elapsed);
  console.log(`Run ${i + 1}: ${elapsed.toFixed(1)} ms`);
}

const sorted = [...runs].sort((a, b) => a - b);
const median = sorted[Math.floor(sorted.length / 2)];
console.log(`Median: ${median.toFixed(1)} ms`);
