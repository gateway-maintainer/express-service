# Consumer Notes

Collected integration notes from teams calling this service.

## 2025-11-12 — Partner Portal Team
Reads order lists via `GET /orders?status=active,trial` with comma-separated status values to populate the partner overview widget.

## 2026-01-18 — Billing Team
Queries invoices by status using `GET /invoices?filter[status]=paid` and `GET /invoices?filter[status]=overdue` during nightly reconciliation.

## 2026-03-04 — Finance Export Job
Pulls monthly summaries from `GET /reports/summary?month=2026-02` and triggers batch invoice exports with `POST /invoices/export`.

## 2026-04-22 — Uptime Monitor
Polls `GET /` every 60 seconds and asserts a `404` status with JSON body `{"error":"not found"}` to verify the application router is handling unmatched traffic.

## 2026-06-09 — Reporting Team
Fetches multi-status order slices using bracketed query parameters, such as `GET /orders?status[]=active&status[]=trial`, for weekly cohort rollups.

## 2026-08-15 — Data Engineering Team
Downloads quarterly CSV files from `/files/` using paths like `GET /files/reports/2026/q3.csv` and `GET /files/reports/2026/q4.csv`.

## 2026-09-30 — Platform Operations
Production containers run on Node.js 22. The platform readiness probe calls `GET /health` and restarts the container if it does not answer within 1 second of process start.
