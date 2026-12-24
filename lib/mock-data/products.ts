
export type ProductStatus = "Active" | "Inactive";

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  priceCents: number;
  stock: number;
  variants: number;
  status: ProductStatus;
};

export const initialProducts: Product[] = [
  {
    id: "1",
    name: "Classic Leather Handbag",
    sku: "BAG-001",
    category: "Handbags",
    priceCents: 45000,
    stock: 24,
    variants: 3,
    status: "Active",
  },
  {
    id: "2",
    name: "Mini Crossbody Bag",
    sku: "BAG-002",
    category: "Handbags",
    priceCents: 35000,
    stock: 18,
    variants: 2,
    status: "Active",
  },
  {
    id: "3",
    name: "Elegant Shoulder Bag",
    sku: "BAG-003",
    category: "Handbags",
    priceCents: 52000,
    stock: 2,
    variants: 3,
    status: "Active",
  },
  {
    id: "4",
    name: "Gold Pendant Necklace",
    sku: "JWL-001",
    category: "Jewelry",
    priceCents: 18000,
    stock: 12,
    variants: 2,
    status: "Active",
  },
  {
    id: "5",
    name: "Classic Everyday Wallet",
    sku: "WAL-001",
    category: "Accessories",
    priceCents: 15000,
    stock: 4,
    variants: 2,
    status: "Active",
  },
  {
    id: "6",
    name: "Pearl Earrings",
    sku: "JWL-002",
    category: "Jewelry",
    priceCents: 12000,
    stock: 0,
    variants: 1,
    status: "Inactive",
  },
];

export const productCategories = [
  "Handbags",
  "Jewelry",
  "Accessories",
  "Wallets",
];


export type ProductVariant = {
  id: string;
  productId: string;
  name: string;
  sku: string;
  barcode?: string;
  costPriceCents: number;
  sellingPriceCents: number;
  stock: number;
  status: "Active" | "Inactive";
};

export const initialVariants: ProductVariant[] = [
  {
    id: "v1",
    productId: "1",
    name: "Black",
    sku: "BAG-001-BLK",
    barcode: "600100000001",
    costPriceCents: 18000,
    sellingPriceCents: 45000,
    stock: 10,
    status: "Active",
  },
  {
    id: "v2",
    productId: "1",
    name: "Brown",
    sku: "BAG-001-BRN",
    costPriceCents: 18000,
    sellingPriceCents: 45000,
    stock: 8,
    status: "Active",
  },
  {
    id: "v3",
    productId: "1",
    name: "Beige",
    sku: "BAG-001-BGE",
    costPriceCents: 18000,
    sellingPriceCents: 45000,
    stock: 6,
    status: "Active",
  },
  {
    id: "v4",
    productId: "2",
    name: "Black",
    sku: "BAG-002-BLK",
    costPriceCents: 14000,
    sellingPriceCents: 35000,
    stock: 12,
    status: "Active",
  },
  {
    id: "v5",
    productId: "2",
    name: "Brown",
    sku: "BAG-002-BRN",
    costPriceCents: 14000,
    sellingPriceCents: 35000,
    stock: 6,
    status: "Active",
  },
];
