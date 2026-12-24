
export type CashMovementType =
  | "SALE"
  | "EXPENSE"
  | "SUPPLIER_PAYMENT"
  | "CUSTOMER_REFUND"
  | "OPENING_BALANCE"
  | "ADJUSTMENT";

export type CashMovementDirection = "IN" | "OUT";

export type CashMovement = {
  id: string;
  movementNumber: string;
  type: CashMovementType;
  direction: CashMovementDirection;
  amountCents: number;
  description: string;
  reference?: string;
  date: string;
  createdAt: string;
};

export type CashRegisterStatus = "OPEN" | "CLOSED";

export type CashRegisterSession = {
  id: string;
  sessionNumber: string;
  storeId: string;
  storeName: string;
  status: CashRegisterStatus;
  openingBalanceCents: number;
  closingBalanceCents?: number;
  openedAt: string;
  closedAt?: string;
  movements: CashMovement[];
};

export const initialCashRegister: CashRegisterSession = {
  id: "cash-1",
  sessionNumber: "REG-1001",
  storeId: "store-1",
  storeName: "Lunelle Store",
  status: "OPEN",
  openingBalanceCents: 500000,
  openedAt: "2026-12-07T09:00:00.000Z",
  movements: [
    {
      id: "mov-1",
      movementNumber: "MOV-1001",
      type: "SALE",
      direction: "IN",
      amountCents: 60000,
      description: "Sale SAL-1032",
      reference: "SAL-1032",
      date: "2026-12-07",
      createdAt: "2026-12-07T10:30:00.000Z",
    },
    {
      id: "mov-2",
      movementNumber: "MOV-1002",
      type: "EXPENSE",
      direction: "OUT",
      amountCents: 15000,
      description: "Store supplies",
      reference: "EXP-1001",
      date: "2026-12-07",
      createdAt: "2026-12-07T11:00:00.000Z",
    },
    {
      id: "mov-3",
      movementNumber: "MOV-1003",
      type: "SUPPLIER_PAYMENT",
      direction: "OUT",
      amountCents: 25000,
      description: "Payment to Atlas Fashion Wholesale",
      reference: "SP-1001",
      date: "2026-12-07",
      createdAt: "2026-12-07T12:00:00.000Z",
    },
    {
      id: "mov-4",
      movementNumber: "MOV-1004",
      type: "CUSTOMER_REFUND",
      direction: "OUT",
      amountCents: 15000,
      description: "Refund for sale SAL-1030",
      reference: "RET-1001",
      date: "2026-12-07",
      createdAt: "2026-12-07T14:00:00.000Z",
    },
  ],
};
