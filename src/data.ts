export interface Order {
  id: string;
  customer: string;
  status: "active" | "trial" | "paused" | "cancelled";
  totalCents: number;
  createdAt: string;
}

export interface Invoice {
  id: string;
  orderId: string;
  customer: string;
  status: "paid" | "pending" | "overdue";
  amountCents: number;
  issuedAt: string;
}

export const orders: Order[] = [
  { id: "ord-1001", customer: "Cedarcrest Timber", status: "active", totalCents: 42000, createdAt: "2026-07-04" },
  { id: "ord-1002", customer: "Meadowbrook Dairy", status: "trial", totalCents: 15000, createdAt: "2026-07-11" },
  { id: "ord-1003", customer: "Silverline Transit", status: "active", totalCents: 68500, createdAt: "2026-07-19" },
  { id: "ord-1004", customer: "Sunridge Roasters", status: "paused", totalCents: 23000, createdAt: "2026-08-02" },
  { id: "ord-1005", customer: "Harborlight Freight", status: "active", totalCents: 91000, createdAt: "2026-08-14" },
  { id: "ord-1006", customer: "Stonegate Hardware", status: "cancelled", totalCents: 19500, createdAt: "2026-08-21" },
  { id: "ord-1007", customer: "Riverbend Textiles", status: "trial", totalCents: 12000, createdAt: "2026-09-03" },
  { id: "ord-1008", customer: "Oakridge Supply", status: "active", totalCents: 54000, createdAt: "2026-09-12" },
  { id: "ord-1009", customer: "Clearwater Ceramics", status: "paused", totalCents: 31000, createdAt: "2026-09-25" },
  { id: "ord-1010", customer: "Pinecrest Logistics", status: "active", totalCents: 77500, createdAt: "2026-10-06" },
  { id: "ord-1011", customer: "Ironbridge Tools", status: "trial", totalCents: 18000, createdAt: "2026-10-18" },
  { id: "ord-1012", customer: "Mapleleaf Printing", status: "cancelled", totalCents: 26000, createdAt: "2026-10-29" }
];

export const invoices: Invoice[] = [
  { id: "inv-2001", orderId: "ord-1001", customer: "Cedarcrest Timber", status: "paid", amountCents: 42000, issuedAt: "2026-07-05" },
  { id: "inv-2002", orderId: "ord-1003", customer: "Silverline Transit", status: "paid", amountCents: 68500, issuedAt: "2026-07-20" },
  { id: "inv-2003", orderId: "ord-1004", customer: "Sunridge Roasters", status: "overdue", amountCents: 23000, issuedAt: "2026-08-03" },
  { id: "inv-2004", orderId: "ord-1005", customer: "Harborlight Freight", status: "paid", amountCents: 91000, issuedAt: "2026-08-15" },
  { id: "inv-2005", orderId: "ord-1008", customer: "Oakridge Supply", status: "pending", amountCents: 54000, issuedAt: "2026-09-13" },
  { id: "inv-2006", orderId: "ord-1009", customer: "Clearwater Ceramics", status: "overdue", amountCents: 31000, issuedAt: "2026-09-26" },
  { id: "inv-2007", orderId: "ord-1010", customer: "Pinecrest Logistics", status: "pending", amountCents: 77500, issuedAt: "2026-10-07" },
  { id: "inv-2008", orderId: "ord-1002", customer: "Meadowbrook Dairy", status: "paid", amountCents: 15000, issuedAt: "2026-10-15" }
];
