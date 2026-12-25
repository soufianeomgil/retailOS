
import ReportsClient from "@/components/layout/reports-client";

export default function ReportsPage() {
  const referenceDate = new Date("2026-12-25T23:59:59.999");

  return <ReportsClient referenceDate={referenceDate} />;
}
