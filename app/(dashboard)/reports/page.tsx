
import { connection } from "next/server";
import ReportsClient from "@/components/layout/reports-client";

export default async function ReportsPage() {
  await connection();

  const referenceDate = new Date();

  return <ReportsClient referenceDate={referenceDate} />;
}
