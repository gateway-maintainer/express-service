import express from "express";
import { ordersRouter } from "./routes/orders.js";
import { invoicesRouter } from "./routes/invoices.js";
import { filesRouter } from "./routes/files.js";

export const app = express();

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/orders", ordersRouter);
app.use("/invoices", invoicesRouter);
app.use("/files", filesRouter);

app.all("/{*splat}", (_req, res) => {
  res.status(404).json({ error: "not found" });
});
