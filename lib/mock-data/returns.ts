
export type ReturnStatus =
  | "COMPLETED"
  | "PENDING"
  | "REJECTED";

export type RestockStatus =
  | "RESTOCKED"
  | "DAMAGED"
  | "NOT_RESTOCKED";

export type CustomerReturn = {
  id: string;
  returnNumber: string;
  saleId: string;
  saleNumber: string;
  customerId?: string;
  customerName: string;
  date: string;
  status: ReturnStatus;
  refundMethod: "CASH";
  refundAmountCents: number;
  reason: string;
  items: {
    productName: string;
    variantName: string;
    sku: string;
    quantity: number;
    unitPriceCents: number;
    restockStatus: RestockStatus;
  }[];
};

export const initialReturns: CustomerReturn[] = [
  {
    id: "ret-1",
    returnNumber: "RET-1001",
    saleId: "sale-3",
    saleNumber: "SAL-1030",
    customerId: "cus-2",
    customerName: "Nour El Idrissi",
    date: "2026-12-03T19:00:00",
    status: "COMPLETED",
    refundMethod: "CASH",
    refundAmountCents: 15000,
    reason: "Product quality issue",
    items: [
      {
        productName: "Classic Leather Handbag",
        variantName: "Beige",
        sku: "BAG-001-BGE",
        quantity: 1,
        unitPriceCents: 45000,
        restockStatus: "RESTOCKED",
      },
    ],
  },
  {
    id: "ret-2",
    returnNumber: "RET-1002",
    saleId: "sale-5",
    saleNumber: "SAL-1028",
    customerId: "cus-4",
    customerName: "Imane Alaoui",
    date: "2026-12-02T18:00:00",
    status: "COMPLETED",
    refundMethod: "CASH",
    refundAmountCents: 15000,
    reason: "Changed mind",
    items: [
      {
        productName: "Classic Everyday Wallet",
        variantName: "Brown",
        sku: "WAL-001-BRN",
        quantity: 1,
        unitPriceCents: 15000,
        restockStatus: "RESTOCKED",
      },
    ],
  },
  {
    id: "ret-3",
    returnNumber: "RET-1003",
    saleId: "sale-2",
    saleNumber: "SAL-1031",
    customerId: "cus-6",
    customerName: "Hiba Mansouri",
    date: "2026-12-04T14:00:00",
    status: "PENDING",
    refundMethod: "CASH",
    refundAmountCents: 35000,
    reason: "Wrong product",
    items: [
      {
        productName: "Mini Crossbody Bag",
        variantName: "Brown",
        sku: "BAG-002-BRN",
        quantity: 1,
        unitPriceCents: 35000,
        restockStatus: "NOT_RESTOCKED",
      },
    ],
  },
  {
    id: "ret-4",
    returnNumber: "RET-1004",
    saleId: "sale-6",
    saleNumber: "SAL-1027",
    customerId: "cus-6",
    customerName: "Hiba Mansouri",
    date: "2026-11-29T15:00:00",
    status: "REJECTED",
    refundMethod: "CASH",
    refundAmountCents: 0,
    reason: "Outside return policy",
    items: [
      {
        productName: "Classic Leather Handbag",
        variantName: "Brown",
        sku: "BAG-001-BRN",
        quantity: 1,
        unitPriceCents: 45000,
        restockStatus: "NOT_RESTOCKED",
      },
    ],
  },
];
