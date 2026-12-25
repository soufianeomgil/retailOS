
// "use client";

// import { useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   Search,
//   Wallet,
//   Receipt,
//   CalendarDays,
//   ArrowDownLeft,
// } from "lucide-react";

// import {
//   initialSupplierPayments,
//   type SupplierPayment,
// } from "@/lib/mock-data/supplier-payments";

// const formatMAD = (cents: number) =>
//   new Intl.NumberFormat("fr-MA", {
//     style: "currency",
//     currency: "MAD",
//     maximumFractionDigits: 2,
//   }).format(cents / 100);

// const formatDate = (date: string) =>
//   new Intl.DateTimeFormat("fr-MA", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   }).format(new Date(`${date}T12:00:00`));

// export default function SupplierPaymentsPage() {
//   const [payments] = useState<SupplierPayment[]>(
//     initialSupplierPayments.filter((payment) => payment.amountCents > 0)
//   );

//   const [search, setSearch] = useState("");

//   const summary = useMemo(() => {
//     return {
//       totalPaid: payments.reduce(
//         (total, payment) => total + payment.amountCents,
//         0
//       ),
//       paymentCount: payments.length,
//       supplierCount: new Set(payments.map((payment) => payment.supplierId))
//         .size,
//     };
//   }, [payments]);

//   const filteredPayments = payments.filter((payment) => {
//     const query = search.toLowerCase().trim();

//     return (
//       !query ||
//       payment.paymentNumber.toLowerCase().includes(query) ||
//       payment.supplierName.toLowerCase().includes(query) ||
//       payment.purchaseNumber.toLowerCase().includes(query)
//     );
//   });

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold tracking-tight">
//           Supplier payments
//         </h1>
//         <p className="mt-1 text-sm text-muted-foreground">
//           Track payments made to suppliers and monitor payment history.
//         </p>
//       </div>

//       <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
//         <SummaryCard
//           title="Total payments"
//           value={formatMAD(summary.totalPaid)}
//           description="Total recorded supplier payments"
//           icon={<Wallet className="h-4 w-4" />}
//         />

//         <SummaryCard
//           title="Payment transactions"
//           value={String(summary.paymentCount)}
//           description="Recorded payment entries"
//           icon={<Receipt className="h-4 w-4" />}
//         />

//         <SummaryCard
//           title="Suppliers paid"
//           value={String(summary.supplierCount)}
//           description="Suppliers with recorded payments"
//           icon={<ArrowDownLeft className="h-4 w-4" />}
//         />
//       </div>

//       <section className="rounded-xl border bg-card">
//         <div className="flex flex-col gap-4 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h2 className="font-semibold">Payment history</h2>
//             <p className="mt-1 text-sm text-muted-foreground">
//               {filteredPayments.length} payments found
//             </p>
//           </div>

//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//             <input
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               placeholder="Search payments..."
//               className="h-9 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus:border-primary sm:w-64"
//             />
//           </div>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-sm">
//             <thead>
//               <tr className="border-b bg-muted/40 text-left text-muted-foreground">
//                 <th className="px-4 py-3 font-medium">Payment</th>
//                 <th className="px-4 py-3 font-medium">Supplier</th>
//                 <th className="px-4 py-3 font-medium">Purchase order</th>
//                 <th className="px-4 py-3 font-medium">Date</th>
//                 <th className="px-4 py-3 font-medium">Method</th>
//                 <th className="px-4 py-3 text-right font-medium">
//                   Amount
//                 </th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredPayments.map((payment) => (
//                 <PaymentRow key={payment.id} payment={payment} />
//               ))}

//               {filteredPayments.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="px-4 py-12 text-center text-muted-foreground"
//                   >
//                     No supplier payments found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </section>
//     </div>
//   );
// }

// function PaymentRow({ payment }: { payment: SupplierPayment }) {
//   return (
//     <tr className="border-b last:border-0 hover:bg-muted/30">
//       <td className="whitespace-nowrap px-4 py-4 font-medium">
//         {payment.paymentNumber}
//       </td>

//       <td className="whitespace-nowrap px-4 py-4">
//         {payment.supplierName}
//       </td>

//       <td className="whitespace-nowrap px-4 py-4">
//         <Link
//           href={`/purchases/${payment.purchaseId}`}
//           className="font-medium text-primary hover:underline"
//         >
//           {payment.purchaseNumber}
//         </Link>
//       </td>

//       <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
//         <span className="inline-flex items-center gap-2">
//           <CalendarDays className="h-3.5 w-3.5" />
//           {formatDate(payment.paymentDate)}
//         </span>
//       </td>

//       <td className="px-4 py-4">Cash</td>

//       <td className="whitespace-nowrap px-4 py-4 text-right font-semibold">
//         {formatMAD(payment.amountCents)}
//       </td>
//     </tr>
//   );
// }

// function SummaryCard({
//   title,
//   value,
//   description,
//   icon,
// }: {
//   title: string;
//   value: string;
//   description: string;
//   icon: React.ReactNode;
// }) {
//   return (
//     <div className="rounded-xl border bg-card p-4">
//       <div className="flex items-center justify-between">
//         <p className="text-sm text-muted-foreground">{title}</p>
//         <div className="rounded-md bg-muted p-2 text-muted-foreground">
//           {icon}
//         </div>
//       </div>

//       <p className="mt-3 text-2xl font-semibold">{value}</p>
//       <p className="mt-1 text-xs text-muted-foreground">{description}</p>
//     </div>
//   );
// }

import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page