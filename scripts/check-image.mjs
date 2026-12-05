import { spawn, spawnSync } from "node:child_process";
import { getFreePort, sleep, stopChild } from "./server-process.mjs";

async function checkImage() {
  const port = await getFreePort();
  const child = spawn("docker", ["run", "--rm", "-p", `${port}:3000`, process.argv[2]], {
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
          return spawnSync("npx", ["vitest", "run", "test/contract.test.ts"], {
            stdio: "inherit",
            env: { ...process.env, TARGET_URL: `http://127.0.0.1:${port}`}
          }).status;
        }
      } catch {
      }
      await sleep(10);
    }
  } finally {
    await stopChild(child);
  }
}

process.exitCode = await checkImage();
