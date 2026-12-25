
import PurchaseDetailsClient from "@/components/layout/purchase-details-client";
import { initialPurchases } from "@/lib/mock-data/purchases";
import { initialSupplierPayments } from "@/lib/mock-data/supplier-payments";


type PurchaseDetailsPageProps = {
  params: Promise<{ purchaseId: string }>;
};

export default async function PurchaseDetailsPage({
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
