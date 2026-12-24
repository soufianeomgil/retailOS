
export type SupplierStatus = "ACTIVE" | "INACTIVE";

export type Supplier = {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  country: string;
  notes?: string;
  status: SupplierStatus;
  totalPurchasesCents: number;
  totalPaidCents: number;
  outstandingBalanceCents: number;
  lastPurchaseAt?: string;
  createdAt: string;
};

export const initialSuppliers: Supplier[] = [
  {
    id: "sup-1",
    name: "Atlas Fashion Wholesale",
    contactPerson: "Youssef Amrani",
    phone: "+212 600 111 001",
    email: "contact@atlasfashion.example",
    address: "Industrial Zone, Street 12",
    city: "Casablanca",
    country: "Morocco",
    notes: "Main supplier for handbags and crossbody bags.",
    status: "ACTIVE",
    totalPurchasesCents: 12500000,
    totalPaidCents: 10000000,
    outstandingBalanceCents: 2500000,
    lastPurchaseAt: "2026-12-02",
    createdAt: "2026-06-10T10:00:00",
  },
  {
    id: "sup-2",
    name: "Marrakech Accessories",
    contactPerson: "Salma Bennani",
    phone: "+212 600 111 002",
    email: "sales@marrakechaccessories.example",
    city: "Marrakech",
    country: "Morocco",
    notes: "Jewelry, wallets and fashion accessories.",
    status: "ACTIVE",
    totalPurchasesCents: 6800000,
    totalPaidCents: 6800000,
    outstandingBalanceCents: 0,
    lastPurchaseAt: "2026-11-25",
    createdAt: "2026-07-15T11:30:00",
  },
  {
    id: "sup-3",
    name: "Casa Leather Goods",
    contactPerson: "Omar Tazi",
    phone: "+212 600 111 003",
    city: "Casablanca",
    country: "Morocco",
    notes: "Leather handbags and premium collections.",
    status: "ACTIVE",
    totalPurchasesCents: 9200000,
    totalPaidCents: 7200000,
    outstandingBalanceCents: 2000000,
    lastPurchaseAt: "2026-11-18",
    createdAt: "2026-08-01T09:00:00",
  },
  {
    id: "sup-4",
    name: "Rabat Style Distribution",
    contactPerson: "Hassan Alaoui",
    phone: "+212 600 111 004",
    city: "Rabat",
    country: "Morocco",
    notes: "General fashion accessories.",
    status: "INACTIVE",
    totalPurchasesCents: 3500000,
    totalPaidCents: 3500000,
    outstandingBalanceCents: 0,
    lastPurchaseAt: "2026-09-12",
    createdAt: "2026-05-20T14:00:00",
  },
  {
    id: "sup-5",
    name: "North Fashion Imports",
    contactPerson: "Meryem Chraibi",
    phone: "+212 600 111 005",
    city: "Tangier",
    country: "Morocco",
    notes: "New supplier. Potential source for handbags and shoes.",
    status: "ACTIVE",
    totalPurchasesCents: 0,
    totalPaidCents: 0,
    outstandingBalanceCents: 0,
    createdAt: "2026-10-05T12:00:00",
  },
];
