
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Receipt,
  Wallet,
  TrendingUp,
  CalendarDays,
  X,
  ArrowUpRight,
  Filter,
} from "lucide-react";

import {
  initialExpenses,
  expenseCategories,
  type Expense,
  type ExpenseCategory,
} from "@/lib/mock-data/expenses";

type ExpenseFormData = {
  title: string;
  description: string;
  category: ExpenseCategory;
  amount: string;
  date: string;
  reference: string;
};

const emptyForm: ExpenseFormData = {
  title: "",
  description: "",
  category: "OTHER",
  amount: "",
  date: "2026-12-04",
  reference: "",
};

function formatMAD(amountCents: number) {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(amountCents / 100);
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getCategoryLabel(category: ExpenseCategory) {
  return (
    expenseCategories.find((item) => item.value === category)?.label ??
    category
  );
}

function getNextExpenseNumber(expenses: Expense[]) {
  const highestNumber = expenses.reduce((highest, expense) => {
    const number = Number(expense.expenseNumber.replace("EXP-", ""));
    return Number.isNaN(number) ? highest : Math.max(highest, number);
  }, 1000);

  return `EXP-${highestNumber + 1}`;
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("ALL");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [form, setForm] = useState<ExpenseFormData>(emptyForm);
  const [error, setError] = useState("");

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((expense) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
          expense.title.toLowerCase().includes(searchValue) ||
          expense.expenseNumber.toLowerCase().includes(searchValue) ||
          expense.reference?.toLowerCase().includes(searchValue) ||
          expense.description?.toLowerCase().includes(searchValue);

        const matchesCategory =
          categoryFilter === "ALL" ||
          expense.category === categoryFilter;

        const matchesDate =
          dateFilter === "ALL" ||
          (dateFilter === "THIS_MONTH" &&
            expense.date.startsWith("2026-12")) ||
          (dateFilter === "LAST_MONTH" &&
            expense.date.startsWith("2026-11"));

        return matchesSearch && matchesCategory && matchesDate;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, search, categoryFilter, dateFilter]);

  const totalExpenses = filteredExpenses.reduce(
    (total, expense) => total + expense.amountCents,
    0
  );

  const averageExpense =
    filteredExpenses.length > 0
      ? totalExpenses / filteredExpenses.length
      : 0;

  const largestExpense = filteredExpenses.reduce<Expense | null>(
    (largest, expense) =>
      !largest || expense.amountCents > largest.amountCents
        ? expense
        : largest,
    null
  );

  const handleAddExpense = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const amount = Number(form.amount);

    if (!form.title.trim()) {
      setError("Please enter an expense title.");
      return;
    }

    if (!form.amount || !Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    if (!form.date) {
      setError("Please select an expense date.");
      return;
    }

    const newExpense: Expense = {
      id: `exp-${Date.now()}`,
      expenseNumber: getNextExpenseNumber(expenses),
      title: form.title.trim(),
      description: form.description.trim() || undefined,
      category: form.category,
      amountCents: Math.round(amount * 100),
      paymentMethod: "CASH",
      date: form.date,
      reference: form.reference.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    setExpenses((current) => [newExpense, ...current]);
    setForm(emptyForm);
    setIsDialogOpen(false);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setForm(emptyForm);
    setError("");
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Expenses
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track and manage your store&apos;s operating expenses.
          </p>
        </div>

        <button
          onClick={() => setIsDialogOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add expense
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total expenses"
          value={formatMAD(totalExpenses)}
          description="Based on current filters"
          icon={<Wallet className="h-5 w-5" />}
        />

        <SummaryCard
          title="Total records"
          value={filteredExpenses.length.toString()}
          description="Expenses displayed"
          icon={<Receipt className="h-5 w-5" />}
        />

        <SummaryCard
          title="Average expense"
          value={formatMAD(averageExpense)}
          description="Average per expense"
          icon={<TrendingUp className="h-5 w-5" />}
        />

        <SummaryCard
          title="Largest expense"
          value={
            largestExpense
              ? formatMAD(largestExpense.amountCents)
              : formatMAD(0)
          }
          description={largestExpense?.title ?? "No expenses found"}
          icon={<ArrowUpRight className="h-5 w-5" />}
        />
      </div>

      {/* Expense table */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-4 border-b border-border p-4">
          <div>
            <h2 className="font-semibold text-foreground">
              All expenses
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A complete record of your business expenses.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search expenses..."
                className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none transition focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Category filter */}
            <div className="relative">
              <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="h-10 w-full appearance-none rounded-lg border border-input bg-background pl-9 pr-8 text-sm outline-none focus:ring-2 focus:ring-ring lg:w-48"
              >
                <option value="ALL">All categories</option>
                {expenseCategories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Date filter */}
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={dateFilter}
                onChange={(event) => setDateFilter(event.target.value)}
                className="h-10 w-full appearance-none rounded-lg border border-input bg-background pl-9 pr-8 text-sm outline-none focus:ring-2 focus:ring-ring lg:w-44"
              >
                <option value="ALL">All dates</option>
                <option value="THIS_MONTH">December 2026</option>
                <option value="LAST_MONTH">November 2026</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Expense</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Payment</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredExpenses.map((expense) => (
                <tr
                  key={expense.id}
                  className="transition hover:bg-muted/30"
                >
                  <td className="px-5 py-4">
                    <div className="font-medium text-foreground">
                      {expense.title}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {expense.expenseNumber}
                      {expense.reference
                        ? ` · ${expense.reference}`
                        : ""}
                    </div>
                    {expense.description && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {expense.description}
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                      {getCategoryLabel(expense.category)}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-muted-foreground">
                    {formatDate(expense.date)}
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-muted-foreground">
                      Cash
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right font-semibold tabular-nums text-foreground">
                    {formatMAD(expense.amountCents)}
                  </td>
                </tr>
              ))}

              {filteredExpenses.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-14 text-center"
                  >
                    <Receipt className="mx-auto h-8 w-8 text-muted-foreground/50" />
                    <p className="mt-3 font-medium text-foreground">
                      No expenses found
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
          Showing {filteredExpenses.length} of {expenses.length} expenses
        </div>
      </div>

      {/* Add expense dialog */}
      {isDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-border bg-card shadow-xl">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Add expense
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Record a new business expense.
                </p>
              </div>

              <button
                type="button"
                onClick={closeDialog}
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddExpense} className="space-y-4 p-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">
                  Expense title *
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="e.g. Monthly store rent"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Add more details..."
                  rows={2}
                  className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        category: event.target.value as ExpenseCategory,
                      })
                    }
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  >
                    {expenseCategories.map((category) => (
                      <option
                        key={category.value}
                        value={category.value}
                      >
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">
                    Amount (MAD) *
                  </label>
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={form.amount}
                    onChange={(event) =>
                      setForm({ ...form, amount: event.target.value })
                    }
                    placeholder="0.00"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">
                    Expense date *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(event) =>
                      setForm({ ...form, date: event.target.value })
                    }
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">
                    Reference
                  </label>
                  <input
                    value={form.reference}
                    onChange={(event) =>
                      setForm({ ...form, reference: event.target.value })
                    }
                    placeholder="Optional reference"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="rounded-lg bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground">
                Payment method: <span className="font-medium text-foreground">Cash</span>
                <span className="ml-1">(currently the only supported method)</span>
              </div>

              {error && (
                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={closeDialog}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                >
                  Save expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">
          {title}
        </p>
        <div className="rounded-lg bg-muted p-2 text-muted-foreground">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </p>

      <p className="mt-1 truncate text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
