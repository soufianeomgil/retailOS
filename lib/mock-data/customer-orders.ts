
export type CustomerOrder = {
  id: string;
  customerId: string;
  orderNumber: string;
  date: string;
  status: "COMPLETED" | "PARTIALLY_REFUNDED" | "REFUNDED";
  paymentMethod: "CASH";
  items: {
    productName: string;
    variantName: string;
    sku: string;
    quantity: number;
    unitPriceCents: number;
  }[];
  subtotalCents: number;
  refundedCents: number;
  totalCents: number;
};

export const initialCustomerOrders: CustomerOrder[] = [
  {
    id: "order-1",
    customerId: "cus-1",
    orderNumber: "SAL-1024",
    date: "2026-11-28T15:30:00",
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
    refundedCents: 0,
    totalCents: 60000,
  },
  {
    id: "order-2",
    customerId: "cus-1",
    orderNumber: "SAL-0988",
    date: "2026-10-12T12:20:00",
    status: "COMPLETED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Mini Crossbody Bag",
        variantName: "Brown",
        sku: "BAG-002-BRN",
        quantity: 1,
        unitPriceCents: 35000,
      },
    ],
    subtotalCents: 35000,
    refundedCents: 0,
    totalCents: 35000,
  },
  {
    id: "order-3",
    customerId: "cus-2",
    orderNumber: "SAL-1019",
    date: "2026-11-25T12:20:00",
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
    refundedCents: 15000,
    totalCents: 30000,
  },
  {
    id: "order-4",
    customerId: "cus-3",
    orderNumber: "SAL-1012",
    date: "2026-11-20T16:45:00",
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
    ],
    subtotalCents: 45000,
    refundedCents: 0,
    totalCents: 45000,
  },
  {
    id: "order-5",
    customerId: "cus-4",
    orderNumber: "SAL-1008",
    date: "2026-11-18T17:10:00",
    status: "PARTIALLY_REFUNDED",
    paymentMethod: "CASH",
    items: [
      {
        productName: "Gold Pendant Necklace",
        variantName: "Gold",
        sku: "JWL-001-GLD",
        quantity: 1,
        unitPriceCents: 18000,
      },
      {
        productName: "Classic Everyday Wallet",
        variantName: "Black",
        sku: "WAL-001-BLK",
        quantity: 1,
        unitPriceCents: 15000,
      },
    ],
    subtotalCents: 33000,
    refundedCents: 25000,
    totalCents: 8000,
  },
  {
    id: "order-6",
    customerId: "cus-6",
    orderNumber: "SAL-1027",
    date: "2026-11-29T11:15:00",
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
    refundedCents: 0,
    totalCents: 45000,
  },
];
