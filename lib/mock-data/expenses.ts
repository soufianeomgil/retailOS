
export type ExpenseCategory =
  | "RENT"
  | "SALARIES"
  | "UTILITIES"
  | "MARKETING"
  | "TRANSPORTATION"
  | "SUPPLIES"
  | "MAINTENANCE"
  | "OTHER";

export type ExpensePaymentMethod = "CASH";

export type Expense = {
  id: string;
  expenseNumber: string;
  title: string;
  description?: string;
  category: ExpenseCategory;
  amountCents: number;
  paymentMethod: ExpensePaymentMethod;
  date: string;
  reference?: string;
  notes?: string;
  createdAt: string;
};

export const expenseCategories: {
  value: ExpenseCategory;
  label: string;
}[] = [
  { value: "RENT", label: "Rent" },
  { value: "SALARIES", label: "Salaries" },
  { value: "UTILITIES", label: "Utilities" },
  { value: "MARKETING", label: "Marketing" },
  { value: "TRANSPORTATION", label: "Transportation" },
  { value: "SUPPLIES", label: "Supplies" },
  { value: "MAINTENANCE", label: "Maintenance" },
  { value: "OTHER", label: "Other" },
];

export const initialExpenses: Expense[] = [
  {
    id: "exp-1",
    expenseNumber: "EXP-1001",
    title: "December store rent",
    description: "Monthly rent for Lunelle Store",
    category: "RENT",
    amountCents: 350000,
    paymentMethod: "CASH",
    date: "2026-12-01",
    reference: "RENT-DEC-2026",
    createdAt: "2026-12-01T10:00:00",
  },
  {
    id: "exp-2",
    expenseNumber: "EXP-1002",
    title: "Instagram advertising",
    description: "Local promotional campaign",
    category: "MARKETING",
    amountCents: 50000,
    paymentMethod: "CASH",
    date: "2026-12-02",
    reference: "ADS-DEC-01",
    createdAt: "2026-12-02T11:30:00",
  },
  {
    id: "exp-3",
    expenseNumber: "EXP-1003",
    title: "Electricity bill",
    description: "Monthly store electricity",
    category: "UTILITIES",
    amountCents: 45000,
    paymentMethod: "CASH",
    date: "2026-12-03",
    createdAt: "2026-12-03T09:15:00",
  },
  {
    id: "exp-4",
    expenseNumber: "EXP-1004",
    title: "Shopping bags and packaging",
    description: "Customer packaging supplies",
    category: "SUPPLIES",
    amountCents: 25000,
    paymentMethod: "CASH",
    date: "2026-12-03",
    reference: "SUP-204",
    createdAt: "2026-12-03T14:20:00",
  },
  {
    id: "exp-5",
    expenseNumber: "EXP-1005",
    title: "Product transportation",
    description: "Transportation of new inventory",
    category: "TRANSPORTATION",
    amountCents: 12000,
    paymentMethod: "CASH",
    date: "2026-12-04",
    createdAt: "2026-12-04T12:00:00",
  },
  {
    id: "exp-6",
    expenseNumber: "EXP-1006",
    title: "Store maintenance",
    description: "Minor repairs and maintenance",
    category: "MAINTENANCE",
    amountCents: 18000,
    paymentMethod: "CASH",
    date: "2026-11-28",
    createdAt: "2026-11-28T16:00:00",
  },
  {
    id: "exp-7",
    expenseNumber: "EXP-1007",
    title: "Employee salary",
    description: "Monthly employee payment",
    category: "SALARIES",
    amountCents: 250000,
    paymentMethod: "CASH",
    date: "2026-11-30",
    createdAt: "2026-11-30T10:00:00",
  },
  {
    id: "exp-8",
    expenseNumber: "EXP-1008",
    title: "Water bill",
    description: "Monthly water bill",
    category: "UTILITIES",
    amountCents: 8000,
    paymentMethod: "CASH",
    date: "2026-11-25",
    createdAt: "2026-11-25T09:00:00",
  },
];
