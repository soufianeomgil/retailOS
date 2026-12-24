
export type SupplierPayment = {
  id: string;
  paymentNumber: string;
  supplierId: string;
  supplierName: string;
  purchaseId: string;
  purchaseNumber: string;
  amountCents: number;
  paymentMethod: "CASH";
  paymentDate: string;
  reference?: string;
  notes?: string;
  createdAt: string;
};

export const initialSupplierPayments: SupplierPayment[] = [
  {
    id: "pay-1",
    paymentNumber: "SP-1001",
    supplierId: "sup-1",
    supplierName: "Atlas Fashion Wholesale",
    purchaseId: "pur-1",
    purchaseNumber: "PO-1001",
    amountCents: 250000,
    paymentMethod: "CASH",
    paymentDate: "2026-12-04",
    reference: "Initial payment",
    notes: "First payment for PO-1001",
    createdAt: "2026-12-04T10:30:00.000Z",
  },
  {
    id: "pay-2",
    paymentNumber: "SP-1002",
    supplierId: "sup-2",
    supplierName: "Marrakech Accessories",
    purchaseId: "pur-2",
    purchaseNumber: "PO-1002",
    amountCents: 0,
    paymentMethod: "CASH",
    paymentDate: "2026-12-05",
    reference: "No payment recorded",
    createdAt: "2026-12-05T10:00:00.000Z",
  },
];
