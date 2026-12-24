import ReportsClient from "@/components/layout/reports-client";



export default function ReportsPage() {
  const referenceDate = new Date();

  return <ReportsClient referenceDate={referenceDate} />;
}
