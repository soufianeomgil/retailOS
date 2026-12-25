
import { Suspense } from "react";

import PurchaseDetailsClient from "@/components/layout/purchase-details-client";
import { initialPurchases } from "@/lib/mock-data/purchases";
import { initialSupplierPayments } from "@/lib/mock-data/supplier-payments";

type PurchaseDetailsPageProps = {
  params: Promise<{ purchaseId: string }>;
};

export default function PurchaseDetailsPage({
  params,
}: PurchaseDetailsPageProps) {
  return (
    <Suspense fallback={<PurchaseDetailsFallback />}>
      <PurchaseDetailsContent params={params} />
    </Suspense>
  );
}

async function PurchaseDetailsContent({
  params,
}: PurchaseDetailsPageProps) {
  const { purchaseId } = await params;

  const purchase =
    initialPurchases.find((item) => item.id === purchaseId) ?? null;

  const payments = initialSupplierPayments.filter(
    (payment) => payment.amountCents > 0
  );

  return (
    <PurchaseDetailsClient
      initialPurchase={purchase}
      initialPayments={payments}
    />
  );
}

function PurchaseDetailsFallback() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header */}
      <div className="space-y-2">
        <div className="h-8 w-64 rounded-md bg-muted" />
        <div className="h-4 w-40 rounded-md bg-muted" />
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 rounded-xl bg-muted" />
        ))}
      </div>

      {/* Main content */}
      <div className="h-64 rounded-xl bg-muted" />
      <div className="h-48 rounded-xl bg-muted" />
    </div>
  );
}
