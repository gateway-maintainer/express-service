import { spawn } from "node:child_process";
import { performance } from "node:perf_hooks";
import { getFreePort, sleep, stopChild } from "./server-process.mjs";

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
