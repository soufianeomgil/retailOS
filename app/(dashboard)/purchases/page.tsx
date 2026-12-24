"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  CalendarDays,
  Package,
  Plus,
  Search,
  ShoppingCart,
  Wallet,
} from "lucide-react";

import {
  initialPurchases,
  type Purchase,
  type PurchasePaymentStatus,
  type PurchaseStatus,
} from "@/lib/mock-data/purchases";

const formatMAD = (cents: number) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(cents / 100);

const formatDate = (date?: string) => {
  if (!date) return "—";

  return new Intl.DateTimeFormat("fr-MA", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
};

const statusStyles: Record<PurchaseStatus, string> = {
  DRAFT: "bg-gray-100 text-gray-700",
  ORDERED: "bg-blue-100 text-blue-700",
  PARTIALLY_RECEIVED: "bg-amber-100 text-amber-700",
  RECEIVED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const statusLabels: Record<PurchaseStatus, string> = {
  DRAFT: "Draft",
  ORDERED: "Ordered",
  PARTIALLY_RECEIVED: "Partially received",
  RECEIVED: "Received",
  CANCELLED: "Cancelled",
};

const paymentStyles: Record<PurchasePaymentStatus, string> = {
  UNPAID: "bg-red-100 text-red-700",
  PARTIALLY_PAID: "bg-amber-100 text-amber-700",
  PAID: "bg-green-100 text-green-700",
};

const paymentLabels: Record<PurchasePaymentStatus, string> = {
  UNPAID: "Unpaid",
  PARTIALLY_PAID: "Partially paid",
  PAID: "Paid",
};

export default function PurchasesPage() {
  const [purchases] = useState<Purchase[]>(initialPurchases);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [paymentFilter, setPaymentFilter] = useState("ALL");

  const summary = useMemo(() => {
    const activePurchases = purchases.filter(
      (purchase) =>
        purchase.status !== "DRAFT" && purchase.status !== "CANCELLED"
    );

    const totalPurchaseValue = activePurchases.reduce(
      (total, purchase) => total + purchase.totalCents,
      0
    );

    const outstandingPayables = purchases.reduce(
      (total, purchase) => total + purchase.outstandingBalanceCents,
      0
    );

    const pendingUnits = purchases
      .filter(
        (purchase) =>
          purchase.status === "ORDERED" ||
          purchase.status === "PARTIALLY_RECEIVED"
      )
      .reduce(
        (total, purchase) =>
          total +
          purchase.items.reduce(
            (itemTotal, item) =>
              itemTotal + item.quantityOrdered - item.quantityReceived,
            0
          ),
        0
      );

    return {
      totalPurchaseValue,
      outstandingPayables,
      purchaseOrderCount: activePurchases.length,
      pendingUnits,
    };
  }, [purchases]);

  const filteredPurchases = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return purchases.filter((purchase) => {
      const matchesSearch =
        !normalizedSearch ||
        purchase.purchaseNumber.toLowerCase().includes(normalizedSearch) ||
        purchase.supplierName.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "ALL" || purchase.status === statusFilter;

      const matchesPayment =
        paymentFilter === "ALL" ||
        purchase.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [purchases, search, statusFilter, paymentFilter]);

  return (
    <div className="space-y-6">
      {/* Page heading */}
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <h1 className="text-2xl font-semibold tracking-tight">Purchases</h1>
    <p className="mt-1 text-sm text-muted-foreground">
      Manage purchase orders, supplier payments, and incoming stock.
    </p>
  </div>

  <Link
    href="/purchases/new"
    className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
  >
    <Plus className="h-4 w-4" />
    Create purchase order
  </Link>
</div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total purchase value"
          value={formatMAD(summary.totalPurchaseValue)}
          description="Excludes drafts and cancelled orders"
          icon={<ShoppingCart className="h-4 w-4" />}
        />

        <SummaryCard
          title="Outstanding payables"
          value={formatMAD(summary.outstandingPayables)}
          description="Amount still owed to suppliers"
          icon={<Wallet className="h-4 w-4" />}
        />

        <SummaryCard
          title="Purchase orders"
          value={String(summary.purchaseOrderCount)}
          description="Active and completed orders"
          icon={<Package className="h-4 w-4" />}
        />

        <SummaryCard
          title="Pending receipt"
          value={String(summary.pendingUnits)}
          description="Units not yet received"
          icon={<ArrowDownToLine className="h-4 w-4" />}
        />
      </div>

      {/* Purchase orders */}
      <div className="rounded-xl border bg-card">
        <div className="flex flex-col gap-4 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Purchase orders</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filteredPurchases.length} purchase orders found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search PO or supplier..."
                className="h-9 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary sm:w-56"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-9 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              <option value="ALL">All statuses</option>
              <option value="DRAFT">Draft</option>
              <option value="ORDERED">Ordered</option>
              <option value="PARTIALLY_RECEIVED">Partially received</option>
              <option value="RECEIVED">Received</option>
              <option value="CANCELLED">Cancelled</option>
            </select>

            <select
              value={paymentFilter}
              onChange={(event) => setPaymentFilter(event.target.value)}
              className="h-9 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              <option value="ALL">All payments</option>
              <option value="UNPAID">Unpaid</option>
              <option value="PARTIALLY_PAID">Partially paid</option>
              <option value="PAID">Paid</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40 text-left text-muted-foreground">
                <th className="px-4 py-3 font-medium">Purchase order</th>
                <th className="px-4 py-3 font-medium">Supplier</th>
                <th className="px-4 py-3 font-medium">Order date</th>
                <th className="px-4 py-3 font-medium">Expected delivery</th>
                <th className="px-4 py-3 text-center font-medium">Items</th>
                <th className="px-4 py-3 text-right font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Payment</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredPurchases.map((purchase) => (
                <PurchaseRow
                  key={purchase.id}
                  purchase={purchase}
                />
              ))}

              {filteredPurchases.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Search className="h-8 w-8 text-muted-foreground/50" />
                      <p className="font-medium">No purchases found</p>
                      <p className="text-sm text-muted-foreground">
                        Try changing your search or filters.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Purchase data is currently mock data. Receiving stock and recording
        supplier payments will be implemented in the next workflows.
      </p>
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
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <div className="rounded-md bg-muted p-2 text-muted-foreground">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

function PurchaseRow({ purchase }: { purchase: Purchase }) {
  const totalItems = purchase.items.reduce(
    (total, item) => total + item.quantityOrdered,
    0
  );

  return (
    <tr className="border-b last:border-0 transition-colors hover:bg-muted/30">
      <td className="whitespace-nowrap px-4 py-4">
       <Link
  href={`/purchases/${purchase.id}`}
  className="font-medium hover:underline"
>
  {purchase.purchaseNumber}
</Link>
        <p className="mt-1 text-xs text-muted-foreground">
          {purchase.storeName}
        </p>
      </td>

      <td className="whitespace-nowrap px-4 py-4 font-medium">
        {purchase.supplierName}
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatDate(purchase.orderDate)}
        </span>
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
        {formatDate(purchase.expectedDeliveryDate)}
      </td>

      <td className="px-4 py-4 text-center">
        <span className="font-medium">{totalItems}</span>
        <span className="ml-1 text-xs text-muted-foreground">units</span>
      </td>

      <td className="whitespace-nowrap px-4 py-4 text-right font-medium">
        {formatMAD(purchase.totalCents)}
      </td>

      <td className="whitespace-nowrap px-4 py-4">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${paymentStyles[purchase.paymentStatus]}`}
        >
          {paymentLabels[purchase.paymentStatus]}
        </span>
      </td>

      <td className="whitespace-nowrap px-4 py-4">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[purchase.status]}`}
        >
          {statusLabels[purchase.status]}
        </span>
      </td>
    </tr>
  );
}
