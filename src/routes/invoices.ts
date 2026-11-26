import { Router } from "express";
import { invoices } from "../data.js";

export const invoicesRouter = Router();

invoicesRouter.get("/", (req, res) => {
  const filter = req.query.filter as Record<string, unknown> | undefined;
  const status = typeof filter?.status === "string" ? filter.status : undefined;
  if (!status) {
    res.json({ invoices });
    return;
  }
  res.json({ invoices: invoices.filter((invoice) => invoice.status === status) });
});
