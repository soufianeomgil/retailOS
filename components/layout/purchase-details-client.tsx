
"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  Truck,
  Wallet,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  type Purchase,
  type PurchaseItem,
} from "@/lib/mock-data/purchases";

import {
  type SupplierPayment,
} from "@/lib/mock-data/supplier-payments";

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

const statusStyles: Record<string, string> = {
  DRAFT: "bg-gray-100 text-gray-700",
  ORDERED: "bg-blue-100 text-blue-700",
  PARTIALLY_RECEIVED: "bg-amber-100 text-amber-700",
  RECEIVED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const statusLabels: Record<string, string> = {
  DRAFT: "Draft",
  ORDERED: "Ordered",
  PARTIALLY_RECEIVED: "Partially received",
  RECEIVED: "Received",
  CANCELLED: "Cancelled",
};

type PurchaseDetailsClientProps = {
  initialPurchase: Purchase | null;
  initialPayments: SupplierPayment[];
};

export default function PurchaseDetailsClient({
  initialPurchase,
  initialPayments,
}: PurchaseDetailsClientProps) {
  const [purchase, setPurchase] = useState<Purchase | null>(
    initialPurchase
  );

  const [payments, setPayments] = useState<SupplierPayment[]>(
    initialPayments
  );

  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [paymentReference, setPaymentReference] = useState("");
  const [paymentNotes, setPaymentNotes] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState("");

  const [receiving, setReceiving] = useState(false);
  const [receiveQuantities, setReceiveQuantities] = useState<
    Record<string, number>
  >({});
  const [receiveError, setReceiveError] = useState("");
  const [receiveSuccess, setReceiveSuccess] = useState("");

  if (!purchase) {
    return (
      <div className="space-y-4 py-16 text-center">
        <Package className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="text-xl font-semibold">
          Purchase order not found
        </h1>
        <p className="text-sm text-muted-foreground">
          This purchase order does not exist in the current mock data.
        </p>
        <Link
          href="/purchases"
          className="inline-flex rounded-md border px-4 py-2 text-sm hover:bg-muted"
        >
          Back to purchases
        </Link>
      </div>
    );
  }

  const canReceive =
    purchase.status === "ORDERED" ||
    purchase.status === "PARTIALLY_RECEIVED";

  const totalOrdered = purchase.items.reduce(
    (total, item) => total + item.quantityOrdered,
    0
  );

  const totalReceived = purchase.items.reduce(
    (total, item) => total + item.quantityReceived,
    0
  );

  const remainingUnits = totalOrdered - totalReceived;

  const progress =
    totalOrdered > 0
      ? Math.round((totalReceived / totalOrdered) * 100)
      : 0;

  const purchasePayments = payments.filter(
    (payment) => payment.purchaseId === purchase.id
  );

  const updateReceiveQuantity = (itemId: string, value: number) => {
    setReceiveQuantities((current) => ({
      ...current,
      [itemId]: value,
    }));
  };

  const handleReceiveStock = () => {
    setReceiveError("");
    setReceiveSuccess("");

    if (!canReceive) {
      setReceiveError("This purchase order cannot receive stock.");
      return;
    }

    const hasInvalidQuantity = purchase.items.some((item) => {
      const quantity = receiveQuantities[item.id] ?? 0;
      const remaining = item.quantityOrdered - item.quantityReceived;

      return (
        !Number.isInteger(quantity) ||
        quantity < 0 ||
        quantity > remaining
      );
    });

    if (hasInvalidQuantity) {
      setReceiveError(
        "Received quantities must be whole numbers and cannot exceed the remaining quantities."
      );
      return;
    }

    const totalToReceive = purchase.items.reduce(
      (total, item) =>
        total + (receiveQuantities[item.id] ?? 0),
      0
    );

    if (totalToReceive <= 0) {
      setReceiveError("Enter at least one quantity to receive.");
      return;
    }

    const updatedItems: PurchaseItem[] = purchase.items.map((item) => ({
      ...item,
      quantityReceived:
        item.quantityReceived + (receiveQuantities[item.id] ?? 0),
    }));

    const allReceived = updatedItems.every(
      (item) => item.quantityReceived === item.quantityOrdered
    );

    const updatedPurchase: Purchase = {
      ...purchase,
      items: updatedItems,
      status: allReceived ? "RECEIVED" : "PARTIALLY_RECEIVED",
      receivedDate: allReceived
        ? new Date().toISOString().slice(0, 10)
        : purchase.receivedDate,
      updatedAt: new Date().toISOString(),
    };

    setPurchase(updatedPurchase);
    setReceiveQuantities({});
    setReceiving(false);

    setReceiveSuccess(
      `${totalToReceive} unit(s) recorded as received successfully.`
    );
  };

  const handleRecordPayment = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setPaymentError("");
    setPaymentSuccess("");

    const amountMAD = Number(paymentAmount);

    if (!Number.isFinite(amountMAD) || amountMAD <= 0) {
      setPaymentError("Enter a valid payment amount.");
      return;
    }

    const amountCents = Math.round(amountMAD * 100);

    if (amountCents > purchase.outstandingBalanceCents) {
      setPaymentError(
        `Payment cannot exceed the outstanding balance of ${formatMAD(
          purchase.outstandingBalanceCents
        )}.`
      );
      return;
    }

    if (!paymentDate) {
      setPaymentError("Select a payment date.");
      return;
    }

    const paymentNumber = `SP-${String(
      Math.max(
        1000,
        ...payments.map((payment) => {
          const number = Number(
            payment.paymentNumber.replace("SP-", "")
          );

          return Number.isFinite(number) ? number : 1000;
        })
      ) + 1
    )}`;

    const newPayment: SupplierPayment = {
      id: crypto.randomUUID(),
      paymentNumber,
      supplierId: purchase.supplierId,
      supplierName: purchase.supplierName,
      purchaseId: purchase.id,
      purchaseNumber: purchase.purchaseNumber,
      amountCents,
      paymentMethod: "CASH",
      paymentDate,
      reference: paymentReference.trim() || undefined,
      notes: paymentNotes.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    const newAmountPaid =
      purchase.amountPaidCents + amountCents;

    const newOutstanding =
      purchase.totalCents - newAmountPaid;

    const updatedPurchase: Purchase = {
      ...purchase,
      amountPaidCents: newAmountPaid,
      outstandingBalanceCents: newOutstanding,
      paymentStatus:
        newOutstanding === 0 ? "PAID" : "PARTIALLY_PAID",
      updatedAt: new Date().toISOString(),
    };

    setPayments((current) => [...current, newPayment]);
    setPurchase(updatedPurchase);

    setPaymentAmount("");
    setPaymentDate("");
    setPaymentReference("");
    setPaymentNotes("");
    setShowPaymentForm(false);

    setPaymentSuccess(
      `${formatMAD(amountCents)} payment recorded successfully.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Link
            href="/purchases"
            className="mt-1 rounded-md border p-2 hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">
                {purchase.purchaseNumber}
              </h1>

              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  statusStyles[purchase.status]
                }`}
              >
                {statusLabels[purchase.status]}
              </span>
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              Purchase order from {purchase.supplierName}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {purchase.outstandingBalanceCents > 0 &&
            purchase.status !== "DRAFT" &&
            purchase.status !== "CANCELLED" && (
              <button
                type="button"
                onClick={() => {
                  setShowPaymentForm((current) => !current);
                  setPaymentError("");
                  setPaymentDate(
                    new Date().toISOString().slice(0, 10)
                  );
                }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border px-4 text-sm font-medium hover:bg-muted"
              >
                <Wallet className="h-4 w-4" />
                Record payment
              </button>
            )}

          {canReceive && (
            <button
              type="button"
              onClick={() => {
                setReceiving((current) => !current);
                setReceiveError("");
                setReceiveSuccess("");
                setReceiveQuantities({});
              }}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <Truck className="h-4 w-4" />
              Receive stock
            </button>
          )}
        </div>
      </div>

      {/* Success messages */}
      {receiveSuccess && (
        <div className="flex items-center gap-2 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {receiveSuccess}
        </div>
      )}

      {paymentSuccess && (
        <div className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          {paymentSuccess}
        </div>
      )}

      {/* Payment form */}
      {showPaymentForm && (
        <section className="rounded-xl border border-primary/30 bg-card p-5">
          <div className="mb-5">
            <h2 className="font-semibold">
              Record supplier payment
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Outstanding balance:{" "}
              <span className="font-semibold text-foreground">
                {formatMAD(purchase.outstandingBalanceCents)}
              </span>
            </p>
          </div>

          <form
            onSubmit={handleRecordPayment}
            className="space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Payment amount (MAD)
                </label>
                <input
                  type="number"
                  min="0.01"
                  max={purchase.outstandingBalanceCents / 100}
                  step="0.01"
                  required
                  value={paymentAmount}
                  onChange={(event) =>
                    setPaymentAmount(event.target.value)
                  }
                  placeholder="500.00"
                  className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Payment date
                </label>
                <input
                  type="date"
                  required
                  value={paymentDate}
                  onChange={(event) =>
                    setPaymentDate(event.target.value)
                  }
                  className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Reference
                </label>
                <input
                  value={paymentReference}
                  onChange={(event) =>
                    setPaymentReference(event.target.value)
                  }
                  placeholder="Optional reference"
                  className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Payment method
                </label>
                <input
                  value="Cash"
                  disabled
                  className="h-10 w-full rounded-md border bg-muted px-3 text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Notes
              </label>
              <textarea
                rows={2}
                value={paymentNotes}
                onChange={(event) =>
                  setPaymentNotes(event.target.value)
                }
                placeholder="Optional payment notes..."
                className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>

            {paymentError && (
              <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                {paymentError}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowPaymentForm(false);
                  setPaymentError("");
                }}
                className="h-10 rounded-md border px-4 text-sm font-medium hover:bg-muted"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Confirm payment
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Order total"
          value={formatMAD(purchase.totalCents)}
          icon={<Package className="h-4 w-4" />}
        />

        <SummaryCard
          title="Amount paid"
          value={formatMAD(purchase.amountPaidCents)}
          icon={<Wallet className="h-4 w-4" />}
        />

        <SummaryCard
          title="Outstanding balance"
          value={formatMAD(purchase.outstandingBalanceCents)}
          icon={<AlertCircle className="h-4 w-4" />}
        />

        <SummaryCard
          title="Units received"
          value={`${totalReceived} / ${totalOrdered}`}
          icon={<Truck className="h-4 w-4" />}
        />
      </div>

      {/* Order information */}
      <section className="rounded-xl border bg-card p-5">
        <h2 className="font-semibold">Order information</h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem
            label="Supplier"
            value={purchase.supplierName}
          />
          <InfoItem
            label="Store"
            value={purchase.storeName}
          />
          <InfoItem
            label="Order date"
            value={formatDate(purchase.orderDate)}
          />
          <InfoItem
            label="Expected delivery"
            value={formatDate(purchase.expectedDeliveryDate)}
          />
          <InfoItem
            label="Received date"
            value={formatDate(purchase.receivedDate)}
          />
          <InfoItem
            label="Payment status"
            value={purchase.paymentStatus.replaceAll("_", " ")}
          />
        </div>

        {purchase.notes && (
          <div className="mt-5 border-t pt-4">
            <p className="text-xs text-muted-foreground">Notes</p>
            <p className="mt-1 text-sm">{purchase.notes}</p>
          </div>
        )}
      </section>

      {/* Receiving progress */}
      <section className="rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold">Receiving progress</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {remainingUnits} unit(s) remaining
            </p>
          </div>

          <span className="text-sm font-semibold">
            {progress}%
          </span>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-muted-foreground">
          <span>{totalReceived} received</span>
          <span>{totalOrdered} ordered</span>
        </div>
      </section>

      {/* Receive stock form */}
      {receiving && (
        <section className="rounded-xl border border-primary/30 bg-card p-5">
          <h2 className="font-semibold">Receive products</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter the quantities that physically arrived in this delivery.
          </p>

          <div className="mt-5 space-y-4">
            {purchase.items.map((item) => {
              const remaining =
                item.quantityOrdered - item.quantityReceived;

              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium">{item.productName}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.variantName} · {item.sku}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Ordered: {item.quantityOrdered} · Received:{" "}
                      {item.quantityReceived} · Remaining: {remaining}
                    </p>
                  </div>

                  <div className="w-full sm:w-36">
                    <label className="mb-1 block text-xs font-medium">
                      Receive now
                    </label>
                    <input
                      type="number"
                      min="0"
                      max={remaining}
                      step="1"
                      disabled={remaining === 0}
                      value={receiveQuantities[item.id] ?? 0}
                      onChange={(event) =>
                        updateReceiveQuantity(
                          item.id,
                          Number(event.target.value)
                        )
                      }
                      className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary disabled:opacity-50"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {receiveError && (
            <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
              {receiveError}
            </p>
          )}

          <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => {
                setReceiving(false);
                setReceiveError("");
                setReceiveQuantities({});
              }}
              className="h-10 rounded-md border px-4 text-sm font-medium hover:bg-muted"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleReceiveStock}
              className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Confirm received quantities
            </button>
          </div>
        </section>
      )}

      {/* Purchase items */}
      <section className="rounded-xl border bg-card">
        <div className="border-b p-5">
          <h2 className="font-semibold">Ordered products</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Products and quantities included in this purchase order.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40 text-left text-muted-foreground">
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">SKU</th>
                <th className="px-5 py-3 text-center font-medium">
                  Ordered
                </th>
                <th className="px-5 py-3 text-center font-medium">
                  Received
                </th>
                <th className="px-5 py-3 text-center font-medium">
                  Remaining
                </th>
                <th className="px-5 py-3 text-right font-medium">
                  Unit cost
                </th>
                <th className="px-5 py-3 text-right font-medium">
                  Total
                </th>
              </tr>
            </thead>

            <tbody>
              {purchase.items.map((item) => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="px-5 py-4">
                    <p className="font-medium">{item.productName}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.variantName}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">
                    {item.sku}
                  </td>

                  <td className="px-5 py-4 text-center">
                    {item.quantityOrdered}
                  </td>

                  <td className="px-5 py-4 text-center">
                    {item.quantityReceived}
                  </td>

                  <td className="px-5 py-4 text-center">
                    {item.quantityOrdered - item.quantityReceived}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    {formatMAD(item.unitCostCents)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-right font-medium">
                    {formatMAD(item.totalCostCents)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Payment history */}
      <section className="rounded-xl border bg-card">
        <div className="border-b p-5">
          <h2 className="font-semibold">Payment history</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Payments recorded against this purchase order.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40 text-left text-muted-foreground">
                <th className="px-5 py-3 font-medium">
                  Payment number
                </th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Reference</th>
                <th className="px-5 py-3 font-medium">Method</th>
                <th className="px-5 py-3 text-right font-medium">
                  Amount
                </th>
              </tr>
            </thead>

            <tbody>
              {purchasePayments.map((payment) => (
                <tr
                  key={payment.id}
                  className="border-b last:border-0"
                >
                  <td className="px-5 py-4 font-medium">
                    {payment.paymentNumber}
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    {formatDate(payment.paymentDate)}
                  </td>
                  <td className="px-5 py-4">
                    {payment.reference || "—"}
                  </td>
                  <td className="px-5 py-4">Cash</td>
                  <td className="px-5 py-4 text-right font-semibold">
                    {formatMAD(payment.amountCents)}
                  </td>
                </tr>
              ))}

              {purchasePayments.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center text-muted-foreground"
                  >
                    No payments recorded for this purchase order.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>
        <div className="rounded-md bg-muted p-2 text-muted-foreground">
          {icon}
        </div>
      </div>
      <p className="mt-3 text-xl font-semibold">{value}</p>
    </div>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-medium capitalize">{value}</p>
    </div>
  );
}
