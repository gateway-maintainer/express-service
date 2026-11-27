import { invoices, orders } from "../src/data.js";

export interface ContractCase {
  name: string;
  method: "GET";
  path: string;
  expectedStatus: number;
  expectedBody: unknown;
}

export const contractCases: ContractCase[] = [
  {
    name: "GET /health returns status ok",
    method: "GET",
    path: "/health",
    expectedStatus: 200,
    expectedBody: { status: "ok" }
  },
  {
    name: "GET /orders?status=active filters active orders",
    method: "GET",
    path: "/orders?status=active",
    expectedStatus: 200,
    expectedBody: { orders: orders.filter((order) => order.status === "active") }
  },
  {
    name: "GET /invoices returns all invoices",
    method: "GET",
    path: "/invoices",
    expectedStatus: 200,
    expectedBody: { invoices }
  },
  {
    name: "GET /files/reports/2026/q3.csv returns CSV text",
    method: "GET",
    path: "/files/reports/2026/q3.csv",
    expectedStatus: 200,
    expectedBody: "region,orders,revenue_cents\nwest,14,482000\ncentral,9,315000\neast,12,409500\n"
  },
  {
    name: "GET /files/../package.json rejects path traversal",
    method: "GET",
    path: "/files/../package.json",
    expectedStatus: 400,
    expectedBody: { error: "invalid path" }
  },
  {
    name: "GET /not-a-route returns 404 JSON",
    method: "GET",
    path: "/not-a-route",
    expectedStatus: 404,
    expectedBody: { error: "not found" }
  },
  {
    name: "GET /orders with bracketed statuses returns active and trial orders",
    method: "GET",
    path: "/orders?status[]=active&status[]=trial",
    expectedStatus: 200,
    expectedBody: { orders: orders.filter((order) => order.status === "active" || order.status === "trial") }
  },
  {
    name: "GET /invoices? filter[status]=paid returns paid invoices",
    method: "GET",
    path: "/invoices?filter[status]=paid",
    expectedStatus: 200,
    expectedBody: { invoices:invoices.filter((invoices) => invoices.status === "paid") }
  },
{
  name: "GET / returns 404 JSON",
  method: "GET",
  path: "/",
  expectedStatus: 404,
  expectedBody: { error: "not found" }
},
];
