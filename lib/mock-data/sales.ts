
export type SaleStatus =
  | "COMPLETED"
  | "PARTIALLY_REFUNDED"
  | "REFUNDED";

export type Sale = {
  id: string;
  saleNumber: string;
  customerId?: string;
  customerName: string;
  date: string;
  status: SaleStatus;
  paymentMethod: "CASH";
  items: {
    productName: string;
    variantName: string;
    sku: string;
    quantity: number;
    unitPriceCents: number;
  }[];
  subtotalCents: number;
  totalCents: number;
  refundedCents: number;
};

export const initialSales: Sale[] = [
  {
    id: "sale-1",
    saleNumber: "SAL-1032",
    customerId: "cus-1",
    customerName: "Sara Amrani",
    date: "2026-12-04T14:30:00",
    status: "COMPLETED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Classic Leather Handbag",
        variantName: "Black",
        sku: "BAG-001-BLK",
        quantity: 1,
        unitPriceCents: 45000,
      },
      {
        productName: "Classic Everyday Wallet",
        variantName: "Black",
        sku: "WAL-001-BLK",
        quantity: 1,
        unitPriceCents: 15000,
      },
    ],
    subtotalCents: 60000,
    totalCents: 60000,
    refundedCents: 0,
  },
  {
    id: "sale-2",
    saleNumber: "SAL-1031",
    customerId: "cus-6",
    customerName: "Hiba Mansouri",
    date: "2026-12-04T12:15:00",
    status: "COMPLETED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Mini Crossbody Bag",
        variantName: "Brown",
        sku: "BAG-002-BRN",
        quantity: 2,
        unitPriceCents: 35000,
      },
    ],
    subtotalCents: 70000,
    totalCents: 70000,
    refundedCents: 0,
  },
  {
    id: "sale-3",
    saleNumber: "SAL-1030",
    customerId: "cus-2",
    customerName: "Nour El Idrissi",
    date: "2026-12-03T17:45:00",
    status: "PARTIALLY_REFUNDED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Classic Leather Handbag",
        variantName: "Beige",
        sku: "BAG-001-BGE",
        quantity: 1,
        unitPriceCents: 45000,
      },
    ],
    subtotalCents: 45000,
    totalCents: 45000,
    refundedCents: 15000,
  },
  {
    id: "sale-4",
    saleNumber: "SAL-1029",
    customerName: "Walk-in customer",
    date: "2026-12-03T11:20:00",
    status: "COMPLETED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Elegant Shoulder Bag",
        variantName: "Cream",
        sku: "BAG-003-CRM",
        quantity: 1,
        unitPriceCents: 55000,
      },
    ],
    subtotalCents: 55000,
    totalCents: 55000,
    refundedCents: 0,
  },
  {
    id: "sale-5",
    saleNumber: "SAL-1028",
    customerId: "cus-4",
    customerName: "Imane Alaoui",
    date: "2026-12-02T16:10:00",
    status: "REFUNDED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Classic Everyday Wallet",
        variantName: "Brown",
        sku: "WAL-001-BRN",
        quantity: 1,
        unitPriceCents: 15000,
      },
    ],
    subtotalCents: 15000,
    totalCents: 15000,
    refundedCents: 15000,
  },
  {
    id: "sale-6",
    saleNumber: "SAL-1027",
    customerId: "cus-6",
    customerName: "Hiba Mansouri",
    date: "2026-11-29T13:05:00",
    status: "COMPLETED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Classic Leather Handbag",
        variantName: "Brown",
        sku: "BAG-001-BRN",
        quantity: 1,
        unitPriceCents: 45000,
      },
    ],
    subtotalCents: 45000,
    totalCents: 45000,
    refundedCents: 0,
  },
  {
    id: "sale-7",
    saleNumber: "SAL-1026",
    customerName: "Walk-in customer",
    date: "2026-11-28T18:30:00",
    status: "COMPLETED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Mini Crossbody Bag",
        variantName: "Black",
        sku: "BAG-002-BLK",
        quantity: 1,
        unitPriceCents: 35000,
      },
    ],
    subtotalCents: 35000,
    totalCents: 35000,
    refundedCents: 0,
  },
  {
    id: "sale-8",
    saleNumber: "SAL-1025",
    customerId: "cus-3",
    customerName: "Salma Benali",
    date: "2026-11-27T15:40:00",
    status: "COMPLETED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Elegant Shoulder Bag",
        variantName: "Black",
        sku: "BAG-003-BLK",
        quantity: 1,
        unitPriceCents: 55000,
      },
    ],
    subtotalCents: 55000,
    totalCents: 55000,
    refundedCents: 0,
  },
];
