
// "use client";

// import Link from "next/link";
// import { useParams, notFound } from "next/navigation";
// import {
//   ArrowLeft,
//   CalendarDays,
//   CheckCircle2,
//   Clock,
//   Package,
//   Receipt,
//   RotateCcw,
//   UserRound,
//   Wallet,
//   XCircle,
// } from "lucide-react";

// import {
//   initialReturns,
//   type CustomerReturn,
// } from "@/lib/mock-data/returns";

// const formatMAD = (cents: number) =>
//   new Intl.NumberFormat("fr-MA", {
//     style: "currency",
//     currency: "MAD",
//     minimumFractionDigits: 2,
//   }).format(cents / 100);

// const formatDate = (date: string) =>
//   new Intl.DateTimeFormat("fr-MA", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   }).format(new Date(date));

// function StatusBadge({ status }: { status: CustomerReturn["status"] }) {
//   const styles = {
//     COMPLETED: "bg-emerald-50 text-emerald-700",
//     PENDING: "bg-amber-50 text-amber-700",
//     REJECTED: "bg-red-50 text-red-700",
//   };

//   const labels = {
//     COMPLETED: "Completed",
//     PENDING: "Pending",
//     REJECTED: "Rejected",
//   };

//   const icons = {
//     COMPLETED: CheckCircle2,
//     PENDING: Clock,
//     REJECTED: XCircle,
//   };

//   const Icon = icons[status];

//   return (
//     <span
//       className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}
//     >
//       <Icon className="h-3.5 w-3.5" />
//       {labels[status]}
//     </span>
//   );
// }

// function RestockBadge({
//   status,
// }: {
//   status: CustomerReturn["items"][number]["restockStatus"];
// }) {
//   const styles = {
//     RESTOCKED: "bg-emerald-50 text-emerald-700",
//     DAMAGED: "bg-red-50 text-red-700",
//     NOT_RESTOCKED: "bg-gray-100 text-gray-600",
//   };

//   const labels = {
//     RESTOCKED: "Restocked",
//     DAMAGED: "Damaged",
//     NOT_RESTOCKED: "Not restocked",
//   };

//   return (
//     <span
//       className={`rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
//     >
//       {labels[status]}
//     </span>
//   );
// }

// function InfoRow({
//   label,
//   value,
// }: {
//   label: string;
//   value: React.ReactNode;
// }) {
//   return (
//     <div className="flex items-center justify-between gap-4 py-3">
//       <span className="text-sm text-muted-foreground">{label}</span>
//       <span className="text-right text-sm font-medium">{value}</span>
//     </div>
//   );
// }

// export default function ReturnDetailsPage() {
//   const params = useParams<{ returnId: string }>();

//   const record = initialReturns.find(
//     (item) => item.id === params.returnId
//   );

//   if (!record) notFound();

//   const totalItems = record.items.reduce(
//     (sum, item) => sum + item.quantity,
//     0
//   );

//   const restockedItems = record.items
//     .filter((item) => item.restockStatus === "RESTOCKED")
//     .reduce((sum, item) => sum + item.quantity, 0);

//   const damagedItems = record.items
//     .filter((item) => item.restockStatus === "DAMAGED")
//     .reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <div className="space-y-6 pb-10">
//       {/* Header */}
//       <div>
//         <Link
//           href="/returns"
//           className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to returns
//         </Link>

//         <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <div>
//             <div className="flex flex-wrap items-center gap-3">
//               <h1 className="text-2xl font-semibold tracking-tight">
//                 {record.returnNumber}
//               </h1>
//               <StatusBadge status={record.status} />
//             </div>
//             <p className="mt-1 text-sm text-muted-foreground">
//               Return details and refund information
//             </p>
//           </div>

//           <Link
//             href={`/sales/${record.saleId}`}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-md border px-4 text-sm font-medium hover:bg-muted"
//           >
//             <Receipt className="h-4 w-4" />
//             View original sale
//           </Link>
//         </div>
//       </div>

//       {/* Summary */}
//       <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <div className="rounded-xl border bg-card p-5">
//           <div className="flex items-center justify-between">
//             <p className="text-sm text-muted-foreground">Refund amount</p>
//             <Wallet className="h-4 w-4 text-muted-foreground" />
//           </div>
//           <p className="mt-3 text-2xl font-semibold">
//             {formatMAD(record.refundAmountCents)}
//           </p>
//         </div>

//         <div className="rounded-xl border bg-card p-5">
//           <div className="flex items-center justify-between">
//             <p className="text-sm text-muted-foreground">Items returned</p>
//             <Package className="h-4 w-4 text-muted-foreground" />
//           </div>
//           <p className="mt-3 text-2xl font-semibold">{totalItems}</p>
//         </div>

//         <div className="rounded-xl border bg-card p-5">
//           <div className="flex items-center justify-between">
//             <p className="text-sm text-muted-foreground">Restocked items</p>
//             <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
//           </div>
//           <p className="mt-3 text-2xl font-semibold">{restockedItems}</p>
//         </div>

//         <div className="rounded-xl border bg-card p-5">
//           <div className="flex items-center justify-between">
//             <p className="text-sm text-muted-foreground">Damaged items</p>
//             <XCircle className="h-4 w-4 text-muted-foreground" />
//           </div>
//           <p className="mt-3 text-2xl font-semibold">{damagedItems}</p>
//         </div>
//       </div>

//       <div className="grid gap-6 lg:grid-cols-3">
//         {/* Main content */}
//         <div className="space-y-6 lg:col-span-2">
//           {/* Returned items */}
//           <section className="rounded-xl border bg-card">
//             <div className="border-b p-5">
//               <h2 className="font-semibold">Returned items</h2>
//               <p className="mt-1 text-sm text-muted-foreground">
//                 Products and their inventory disposition
//               </p>
//             </div>

//             <div className="divide-y">
//               {record.items.map((item, index) => (
//                 <div
//                   key={`${item.sku}-${index}`}
//                   className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
//                 >
//                   <div className="min-w-0">
//                     <p className="font-medium">{item.productName}</p>
//                     <p className="mt-1 text-sm text-muted-foreground">
//                       {item.variantName} · {item.sku}
//                     </p>
//                     <p className="mt-2 text-xs text-muted-foreground">
//                       Qty: {item.quantity} ×{" "}
//                       {formatMAD(item.unitPriceCents)}
//                     </p>
//                   </div>

//                   <div className="flex flex-wrap items-center gap-3 sm:justify-end">
//                     <RestockBadge status={item.restockStatus} />
//                     <p className="font-medium">
//                       {formatMAD(item.unitPriceCents * item.quantity)}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>

//           {/* Return reason */}
//           <section className="rounded-xl border bg-card p-5">
//             <div className="flex items-center gap-2">
//               <RotateCcw className="h-4 w-4 text-muted-foreground" />
//               <h2 className="font-semibold">Return reason</h2>
//             </div>
//             <p className="mt-3 text-sm text-muted-foreground">
//               {record.reason || "No reason provided."}
//             </p>
//           </section>
//         </div>

//         {/* Sidebar */}
//         <div className="space-y-6">
//           <section className="rounded-xl border bg-card p-5">
//             <div className="flex items-center gap-2">
//               <Wallet className="h-4 w-4 text-muted-foreground" />
//               <h2 className="font-semibold">Refund summary</h2>
//             </div>

//             <div className="mt-4 divide-y">
//               <InfoRow
//                 label="Refund method"
//                 value="Cash"
//               />
//               <InfoRow
//                 label="Return status"
//                 value={<StatusBadge status={record.status} />}
//               />
//               <InfoRow
//                 label="Refund amount"
//                 value={formatMAD(record.refundAmountCents)}
//               />
//             </div>

//             {record.status === "PENDING" && (
//               <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
//                 This return is pending. No completed refund should be assumed.
//               </p>
//             )}

//             {record.status === "REJECTED" && (
//               <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-800">
//                 This return was rejected. No refund was issued.
//               </p>
//             )}
//           </section>

//           <section className="rounded-xl border bg-card p-5">
//             <h2 className="font-semibold">Customer</h2>
//             <div className="mt-4 flex items-center gap-3">
//               <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
//                 <UserRound className="h-5 w-5 text-muted-foreground" />
//               </div>
//               <div className="min-w-0">
//                 <p className="truncate text-sm font-medium">
//                   {record.customerName}
//                 </p>
//                 <p className="text-xs text-muted-foreground">
//                   {record.customerId ? "Registered customer" : "Walk-in customer"}
//                 </p>
//               </div>
//             </div>

//             {record.customerId && (
//               <Link
//                 href={`/customers/${record.customerId}`}
//                 className="mt-4 block text-sm font-medium text-primary hover:underline"
//               >
//                 View customer profile
//               </Link>
//             )}
//           </section>

//           <section className="rounded-xl border bg-card p-5">
//             <h2 className="font-semibold">Return information</h2>
//             <div className="mt-3 divide-y">
//               <InfoRow
//                 label="Return number"
//                 value={record.returnNumber}
//               />
//               <InfoRow
//                 label="Original sale"
//                 value={record.saleNumber}
//               />
//               <InfoRow
//                 label="Return date"
//                 value={
//                   <span className="inline-flex items-center gap-1.5">
//                     <CalendarDays className="h-3.5 w-3.5" />
//                     {formatDate(record.date)}
//                   </span>
//                 }
//               />
//             </div>
//           </section>
//         </div>
//       </div>

//       <p className="text-center text-xs text-muted-foreground">
//         Demo data only. Refunds and inventory quantities are not modified.
//       </p>
//     </div>
//   );
// }

import React from 'react'

const page = () => {
  return (
    <div>error Heae</div>
  )
}

export default page