import { Router } from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = fileURLToPath(new URL("../../data", import.meta.url));

export const filesRouter = Router();

filesRouter.get("/*filepath", async (req, res) => {
  const params = req.params as Record<string, string | undefined>;
  const requested = typeof params[0] === "string" ? params[0] : "";
  const resolved = path.resolve(dataDir, requested);
  if (resolved === dataDir) {
    res.status(404).json({ error: "not found" });
    return;
  }
  if (!resolved.startsWith(dataDir + path.sep)) {
    res.status(400).json({ error: "invalid path" });
    return;
  }
  try {
    const content = await readFile(resolved, "utf8");
    res.type(path.extname(resolved) || "text/plain").send(content);
  } catch {
    res.status(404).json({ error: "not found" });
  }
});
