import { Router } from "express";
import { orders } from "../data.js";

export const ordersRouter = Router();

ordersRouter.get("/", (req, res) => {
  const raw = req.query.status ?? req.query["status[]"];
  if (raw === undefined) {
    res.json({ orders });
    return;
  }
  const statuses = Array.isArray(raw) ? raw.map(String) : [String(raw)];
  res.json({ orders: orders.filter((order) => statuses.includes(order.status)) });
});
