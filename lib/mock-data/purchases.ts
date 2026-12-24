
export type PurchaseStatus =
  | "DRAFT"
  | "ORDERED"
  | "PARTIALLY_RECEIVED"
  | "RECEIVED"
  | "CANCELLED";

export type PurchasePaymentStatus =
  | "UNPAID"
  | "PARTIALLY_PAID"
  | "PAID";

export type PurchaseItem = {
  id: string;
  productId: string;
  variantId: string;
  productName: string;
  variantName: string;
  sku: string;

  quantityOrdered: number;
  quantityReceived: number;

  unitCostCents: number;
  totalCostCents: number;
};

export type Purchase = {
  id: string;
  purchaseNumber: string;

  supplierId: string;
  supplierName: string;

  storeId: string;
  storeName: string;

  status: PurchaseStatus;
  paymentStatus: PurchasePaymentStatus;

  items: PurchaseItem[];

  subtotalCents: number;
  totalCents: number;

  amountPaidCents: number;
  outstandingBalanceCents: number;

  orderDate: string;
  expectedDeliveryDate?: string;
  receivedDate?: string;

  notes?: string;

  createdAt: string;
  updatedAt: string;
};

export const initialPurchases: Purchase[] = [
  {
    id: "pur-1",
    purchaseNumber: "PO-1001",

    supplierId: "sup-1",
    supplierName: "Atlas Fashion Wholesale",

    storeId: "store-1",
    storeName: "Lunelle Store",

    status: "RECEIVED",
    paymentStatus: "PARTIALLY_PAID",

    items: [
      {
        id: "pur-item-1",
        productId: "prod-1",
        variantId: "var-1",
        productName: "Classic Leather Handbag",
        variantName: "Black",
        sku: "BAG-001-BLK",
        quantityOrdered: 10,
        quantityReceived: 10,
        unitCostCents: 22000,
        totalCostCents: 220000,
      },
      {
        id: "pur-item-2",
        productId: "prod-1",
        variantId: "var-2",
        productName: "Classic Leather Handbag",
        variantName: "Brown",
        sku: "BAG-001-BRN",
        quantityOrdered: 8,
        quantityReceived: 8,
        unitCostCents: 22000,
        totalCostCents: 176000,
      },
    ],

    subtotalCents: 396000,
    totalCents: 396000,

    amountPaidCents: 250000,
    outstandingBalanceCents: 146000,

    orderDate: "2026-12-01",
    expectedDeliveryDate: "2026-12-03",
    receivedDate: "2026-12-03",

    notes: "First December handbag restock.",

    createdAt: "2026-12-01T10:00:00",
    updatedAt: "2026-12-03T15:00:00",
  },

  {
    id: "pur-2",
    purchaseNumber: "PO-1002",

    supplierId: "sup-2",
    supplierName: "Marrakech Accessories",

    storeId: "store-1",
    storeName: "Lunelle Store",

    status: "PARTIALLY_RECEIVED",
    paymentStatus: "UNPAID",

    items: [
      {
        id: "pur-item-3",
        productId: "prod-4",
        variantId: "var-4",
        productName: "Gold Pendant Necklace",
        variantName: "Gold",
        sku: "JWL-001-GLD",
        quantityOrdered: 20,
        quantityReceived: 12,
        unitCostCents: 8500,
        totalCostCents: 170000,
      },
      {
        id: "pur-item-4",
        productId: "prod-5",
        variantId: "var-6",
        productName: "Classic Everyday Wallet",
        variantName: "Black",
        sku: "WAL-001-BLK",
        quantityOrdered: 10,
        quantityReceived: 0,
        unitCostCents: 7000,
        totalCostCents: 70000,
      },
    ],

    subtotalCents: 240000,
    totalCents: 240000,

    amountPaidCents: 0,
    outstandingBalanceCents: 240000,

    orderDate: "2026-12-02",
    expectedDeliveryDate: "2026-12-06",

    notes: "Waiting for the remaining jewelry and wallets.",

    createdAt: "2026-12-02T11:00:00",
    updatedAt: "2026-12-04T12:00:00",
  },

  {
    id: "pur-3",
    purchaseNumber: "PO-1003",

    supplierId: "sup-3",
    supplierName: "Casa Leather Goods",

    storeId: "store-1",
    storeName: "Lunelle Store",

    status: "ORDERED",
    paymentStatus: "UNPAID",

    items: [
      {
        id: "pur-item-5",
        productId: "prod-2",
        variantId: "var-5",
        productName: "Mini Crossbody Bag",
        variantName: "Black",
        sku: "BAG-002-BLK",
        quantityOrdered: 15,
        quantityReceived: 0,
        unitCostCents: 18000,
        totalCostCents: 270000,
      },
    ],

    subtotalCents: 270000,
    totalCents: 270000,

    amountPaidCents: 0,
    outstandingBalanceCents: 270000,

    orderDate: "2026-12-04",
    expectedDeliveryDate: "2026-12-08",

    notes: "New crossbody bag collection.",

    createdAt: "2026-12-04T09:30:00",
    updatedAt: "2026-12-04T09:30:00",
  },

  {
    id: "pur-4",
    purchaseNumber: "PO-1004",

    supplierId: "sup-1",
    supplierName: "Atlas Fashion Wholesale",

    storeId: "store-1",
    storeName: "Lunelle Store",

    status: "DRAFT",
    paymentStatus: "UNPAID",

    items: [
      {
        id: "pur-item-6",
        productId: "prod-1",
        variantId: "var-3",
        productName: "Classic Leather Handbag",
        variantName: "Beige",
        sku: "BAG-001-BGE",
        quantityOrdered: 5,
        quantityReceived: 0,
        unitCostCents: 22000,
        totalCostCents: 110000,
      },
    ],

    subtotalCents: 110000,
    totalCents: 110000,

    amountPaidCents: 0,
    outstandingBalanceCents: 110000,

    orderDate: "2026-12-05",

    notes: "Draft order, not yet sent to supplier.",

    createdAt: "2026-12-05T09:00:00",
    updatedAt: "2026-12-05T09:00:00",
  },
];
