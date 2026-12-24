"use client";

import { useMemo, useState } from "react";
import {
  Banknote,
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  Search,
  Lock,
  Unlock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  initialCashRegister,
  type CashMovementType,
} from "@/lib/mock-data/cash-register";

const formatMAD = (cents: number) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 2,
  }).format(cents / 100);

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("fr-MA", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));

const movementLabels: Record<CashMovementType, string> = {
  SALE: "Sale",
  EXPENSE: "Expense",
  SUPPLIER_PAYMENT: "Supplier payment",
  CUSTOMER_REFUND: "Customer refund",
  OPENING_BALANCE: "Opening balance",
  ADJUSTMENT: "Adjustment",
};

export default function CashRegisterPage() {
  const [session, setSession] = useState(initialCashRegister);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [countedCash, setCountedCash] = useState("");
  const [showReconciliation, setShowReconciliation] = useState(false);

  const cashIn = useMemo(
    () =>
      session.movements
        .filter((movement) => movement.direction === "IN")
        .reduce((total, movement) => total + movement.amountCents, 0),
    [session.movements]
  );

  const cashOut = useMemo(
    () =>
      session.movements
        .filter((movement) => movement.direction === "OUT")
        .reduce((total, movement) => total + movement.amountCents, 0),
    [session.movements]
  );

  const expectedBalance =
    session.openingBalanceCents + cashIn - cashOut;

  const countedCashCents =
    countedCash.trim() === ""
      ? null
      : Math.round(Number(countedCash) * 100);

  const difference =
    countedCashCents === null
      ? null
      : countedCashCents - expectedBalance;

  const filteredMovements = session.movements.filter((movement) => {
    const matchesSearch =
      movement.description.toLowerCase().includes(search.toLowerCase()) ||
      movement.movementNumber.toLowerCase().includes(search.toLowerCase()) ||
      movement.reference?.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      typeFilter === "ALL" || movement.type === typeFilter;

    return matchesSearch && matchesType;
  });

  const handleCloseRegister = () => {
    if (
      countedCashCents === null ||
      !Number.isFinite(countedCashCents) ||
      countedCashCents < 0
    ) {
      return;
    }

    setSession((current) => ({
      ...current,
      status: "CLOSED",
      closingBalanceCents: countedCashCents,
      closedAt: new Date().toISOString(),
    }));

    setShowReconciliation(false);
  };

  const statCards = [
    {
      label: "Opening balance",
      value: formatMAD(session.openingBalanceCents),
      description: "Cash at session opening",
      icon: Wallet,
    },
    {
      label: "Cash received",
      value: formatMAD(cashIn),
      description: "Total cash inflows",
      icon: ArrowDownLeft,
    },
    {
      label: "Cash paid out",
      value: formatMAD(cashOut),
      description: "Total cash outflows",
      icon: ArrowUpRight,
    },
    {
      label: "Expected balance",
      value: formatMAD(expectedBalance),
      description: "Current expected cash",
      icon: Banknote,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Cash Register
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor your store&apos;s cash movements and reconcile your register.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${
              session.status === "OPEN"
                ? "bg-emerald-500/10 text-emerald-600"
                : "bg-muted text-muted-foreground"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                session.status === "OPEN"
                  ? "bg-emerald-500"
                  : "bg-muted-foreground"
              }`}
            />
            {session.status === "OPEN" ? "Register open" : "Register closed"}
          </span>
        </div>
      </div>

      {/* Session information */}
      <div className="rounded-xl border bg-card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Current session</p>
            <p className="mt-1 font-semibold">{session.sessionNumber}</p>
            <p className="text-sm text-muted-foreground">
              {session.storeName}
            </p>
          </div>

          <div className="text-sm text-muted-foreground">
            <p>Opened at</p>
            <p className="mt-1 font-medium text-foreground">
              {formatDate(session.openedAt)}
            </p>
          </div>

          {session.closedAt && (
            <div className="text-sm text-muted-foreground">
              <p>Closed at</p>
              <p className="mt-1 font-medium text-foreground">
                {formatDate(session.closedAt)}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div key={card.label} className="rounded-xl border bg-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Reconciliation */}
      <div className="rounded-xl border bg-card p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Cash reconciliation</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Compare the physical cash in your register with the expected balance.
            </p>
          </div>

          {session.status === "OPEN" ? (
            <button
              onClick={() => setShowReconciliation((value) => !value)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <Lock className="h-4 w-4" />
              Close register
            </button>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <CheckCircle2 className="h-4 w-4" />
              Session closed
            </span>
          )}
        </div>

        {session.status === "CLOSED" && (
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">Expected cash</p>
              <p className="mt-1 text-xl font-semibold">
                {formatMAD(expectedBalance)}
              </p>
            </div>
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">Counted cash</p>
              <p className="mt-1 text-xl font-semibold">
                {formatMAD(session.closingBalanceCents ?? 0)}
              </p>
            </div>
            <div className="rounded-lg bg-muted/50 p-4">
              <p className="text-sm text-muted-foreground">Difference</p>
              <p className="mt-1 text-xl font-semibold">
                {formatMAD(
                  (session.closingBalanceCents ?? 0) - expectedBalance
                )}
              </p>
            </div>
          </div>
        )}

        {showReconciliation && session.status === "OPEN" && (
          <div className="mt-5 space-y-4 border-t pt-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground">
                  Expected cash balance
                </p>
                <p className="mt-2 text-2xl font-semibold">
                  {formatMAD(expectedBalance)}
                </p>
              </div>

              <div>
                <label
                  htmlFor="countedCash"
                  className="text-sm font-medium"
                >
                  Actual cash counted (MAD)
                </label>
                <input
                  id="countedCash"
                  type="number"
                  min="0"
                  step="0.01"
                  value={countedCash}
                  onChange={(event) => setCountedCash(event.target.value)}
                  placeholder="Enter counted cash"
                  className="mt-2 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            {difference !== null && Number.isFinite(difference) && (
              <div className="flex items-start gap-3 rounded-lg border p-4">
                {difference === 0 ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600" />
                )}
                <div>
                  <p className="text-sm font-medium">
                    {difference === 0
                      ? "Cash balances match"
                      : difference > 0
                        ? "Cash surplus"
                        : "Cash shortage"}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Difference: {formatMAD(difference)}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2">
              <button
                onClick={() => setShowReconciliation(false)}
                className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
              >
                Cancel
              </button>
              <button
                onClick={handleCloseRegister}
                disabled={
                  countedCashCents === null ||
                  !Number.isFinite(countedCashCents) ||
                  countedCashCents < 0
                }
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Lock className="h-4 w-4" />
                Confirm and close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Movements */}
      <div className="rounded-xl border bg-card">
        <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Cash movements</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              All cash transactions recorded during this session.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search movements..."
                className="w-full rounded-lg border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring sm:w-56"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="ALL">All types</option>
              <option value="SALE">Sales</option>
              <option value="EXPENSE">Expenses</option>
              <option value="SUPPLIER_PAYMENT">Supplier payments</option>
              <option value="CUSTOMER_REFUND">Customer refunds</option>
              <option value="OPENING_BALANCE">Opening balance</option>
              <option value="ADJUSTMENT">Adjustments</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30 text-left text-muted-foreground">
                <th className="px-5 py-3 font-medium">Movement</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Reference</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredMovements.map((movement) => (
                <tr
                  key={movement.id}
                  className="border-b last:border-0 hover:bg-muted/20"
                >
                  <td className="px-5 py-4">
                    <div className="font-medium">
                      {movement.description}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {movement.movementNumber}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                      {movementLabels[movement.type]}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    {movement.reference || "—"}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">
                    {formatDate(movement.date)}
                  </td>
                  <td
                    className={`whitespace-nowrap px-5 py-4 text-right font-semibold ${
                      movement.direction === "IN"
                        ? "text-emerald-600"
                        : "text-foreground"
                    }`}
                  >
                    {movement.direction === "IN" ? "+" : "−"}
                    {formatMAD(movement.amountCents)}
                  </td>
                </tr>
              ))}

              {filteredMovements.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-muted-foreground"
                  >
                    No cash movements found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t px-5 py-3 text-sm text-muted-foreground">
          Showing {filteredMovements.length} of {session.movements.length} movements
        </div>
      </div>
    </div>
  );
}
