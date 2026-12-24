
export type InventoryItem = {
  id: string;
  productName: string;
  variantName: string;
  sku: string;
  category: string;
  storeId: string;
  storeName: string;
  quantity: number;
  lowStockThreshold: number;
  costPriceCents: number;
};

export type StockMovement = {
  id: string;
  inventoryItemId: string;
  productName: string;
  variantName: string;
  sku: string;
  type: "RECEIVE" | "ADJUSTMENT" | "SALE" | "RETURN";
  quantityChange: number;
  reason: string;
  reference: string;
  date: string;
};

export const initialInventory: InventoryItem[] = [
  {
    id: "inv-1",
    productName: "Classic Leather Handbag",
    variantName: "Black",
    sku: "BAG-001-BLK",
    category: "Handbags",
    storeId: "store-1",
    storeName: "Lunelle Store",
    quantity: 10,
    lowStockThreshold: 5,
    costPriceCents: 18000,
  },
  {
    id: "inv-2",
    productName: "Classic Leather Handbag",
    variantName: "Brown",
    sku: "BAG-001-BRN",
    category: "Handbags",
    storeId: "store-1",
    storeName: "Lunelle Store",
    quantity: 8,
    lowStockThreshold: 5,
    costPriceCents: 18000,
  },
  {
    id: "inv-3",
    productName: "Classic Leather Handbag",
    variantName: "Beige",
    sku: "BAG-001-BGE",
    category: "Handbags",
    storeId: "store-1",
    storeName: "Lunelle Store",
    quantity: 2,
    lowStockThreshold: 5,
    costPriceCents: 18000,
  },
  {
    id: "inv-4",
    productName: "Mini Crossbody Bag",
    variantName: "Black",
    sku: "BAG-002-BLK",
    category: "Handbags",
    storeId: "store-1",
    storeName: "Lunelle Store",
    quantity: 12,
    lowStockThreshold: 5,
    costPriceCents: 14000,
  },
  {
    id: "inv-5",
    productName: "Mini Crossbody Bag",
    variantName: "Brown",
    sku: "BAG-002-BRN",
    category: "Handbags",
    storeId: "store-1",
    storeName: "Lunelle Store",
    quantity: 0,
    lowStockThreshold: 5,
    costPriceCents: 14000,
  },
  {
    id: "inv-6",
    productName: "Gold Pendant Necklace",
    variantName: "Gold",
    sku: "JWL-001-GLD",
    category: "Jewelry",
    storeId: "store-1",
    storeName: "Lunelle Store",
    quantity: 3,
    lowStockThreshold: 5,
    costPriceCents: 7000,
  },
  {
    id: "inv-7",
    productName: "Classic Everyday Wallet",
    variantName: "Black",
    sku: "WAL-001-BLK",
    category: "Accessories",
    storeId: "store-1",
    storeName: "Lunelle Store",
    quantity: 15,
    lowStockThreshold: 5,
    costPriceCents: 6000,
  },
];

export const initialStockMovements: StockMovement[] = [
  {
    id: "mov-1",
    inventoryItemId: "inv-1",
    productName: "Classic Leather Handbag",
    variantName: "Black",
    sku: "BAG-001-BLK",
    type: "RECEIVE",
    quantityChange: 10,
    reason: "Initial stock",
    reference: "PO-1001",
    date: "2026-11-30T10:30:00",
  },
  {
    id: "mov-2",
    inventoryItemId: "inv-2",
    productName: "Classic Leather Handbag",
    variantName: "Brown",
    sku: "BAG-001-BRN",
    type: "RECEIVE",
    quantityChange: 8,
    reason: "Initial stock",
    reference: "PO-1001",
    date: "2026-11-30T10:35:00",
  },
  {
    id: "mov-3",
    inventoryItemId: "inv-1",
    productName: "Classic Leather Handbag",
    variantName: "Black",
    sku: "BAG-001-BLK",
    type: "SALE",
    quantityChange: -2,
    reason: "Customer sale",
    reference: "SAL-1024",
    date: "2026-11-30T14:32:00",
  },
  {
    id: "mov-4",
    inventoryItemId: "inv-3",
    productName: "Classic Leather Handbag",
    variantName: "Beige",
    sku: "BAG-001-BGE",
    type: "ADJUSTMENT",
    quantityChange: -1,
    reason: "Damaged item",
    reference: "ADJ-1001",
    date: "2026-11-29T16:20:00",
  },
];
