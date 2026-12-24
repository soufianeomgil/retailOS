
export type Customer = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
  createdAt: string;
  totalOrders: number;
  totalSpentCents: number;
  totalRefundedCents: number;
  lastPurchaseAt?: string;
};

export const initialCustomers: Customer[] = [
  {
    id: "cus-1",
    name: "Sara Amrani",
    phone: "+212 600 111 222",
    email: "sara@example.com",
    notes: "Prefers to be contacted by WhatsApp.",
    createdAt: "2026-08-12T10:00:00",
    totalOrders: 8,
    totalSpentCents: 285000,
    totalRefundedCents: 0,
    lastPurchaseAt: "2026-11-28T15:30:00",
  },
  {
    id: "cus-2",
    name: "Nour El Idrissi",
    phone: "+212 600 222 333",
    createdAt: "2026-09-03T11:00:00",
    totalOrders: 4,
    totalSpentCents: 147000,
    totalRefundedCents: 15000,
    lastPurchaseAt: "2026-11-25T12:20:00",
  },
  {
    id: "cus-3",
    name: "Salma Benali",
    phone: "+212 600 333 444",
    createdAt: "2026-10-14T14:00:00",
    totalOrders: 1,
    totalSpentCents: 45000,
    totalRefundedCents: 0,
    lastPurchaseAt: "2026-11-20T16:45:00",
  },
  {
    id: "cus-4",
    name: "Imane Alaoui",
    phone: "+212 600 444 555",
    createdAt: "2026-07-21T09:30:00",
    totalOrders: 6,
    totalSpentCents: 213000,
    totalRefundedCents: 25000,
    lastPurchaseAt: "2026-11-18T17:10:00",
  },
  {
    id: "cus-5",
    name: "Meryem Tazi",
    phone: "+212 600 555 666",
    createdAt: "2026-11-10T13:00:00",
    totalOrders: 1,
    totalSpentCents: 35000,
    totalRefundedCents: 0,
    lastPurchaseAt: "2026-11-10T13:00:00",
  },
  {
    id: "cus-6",
    name: "Hiba Mansouri",
    phone: "+212 600 666 777",
    createdAt: "2026-06-02T10:00:00",
    totalOrders: 12,
    totalSpentCents: 425000,
    totalRefundedCents: 30000,
    lastPurchaseAt: "2026-11-29T11:15:00",
  },
];
