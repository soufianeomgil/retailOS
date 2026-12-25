
// "use client";

// import { useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   Search,
//   ReceiptText,
//   Wallet,
//   ShoppingBag,
//   RotateCcw,
//   ArrowUpRight,
// } from "lucide-react";

// import {
//   initialSales,
//   type Sale,
//   type SaleStatus,
// } from "@/lib/mock-data/sales";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// type StatusFilter = "ALL" | SaleStatus;
// type DateFilter = "ALL" | "TODAY" | "7_DAYS" | "30_DAYS";

// const formatMoney = (cents: number) =>
//   new Intl.NumberFormat("fr-MA", {
//     style: "currency",
//     currency: "MAD",
//     maximumFractionDigits: 2,
//   }).format(cents / 100);

// const formatDate = (value: string) =>
//   new Intl.DateTimeFormat("en-MA", {
//     dateStyle: "medium",
//     timeStyle: "short",
//   }).format(new Date(value));

// function getStatusLabel(status: SaleStatus) {
//   switch (status) {
//     case "COMPLETED":
//       return "Completed";
//     case "PARTIALLY_REFUNDED":
//       return "Partially refunded";
//     case "REFUNDED":
//       return "Refunded";
//   }
// }

// function getStatusVariant(
//   status: SaleStatus
// ): "secondary" | "outline" {
//   return status === "COMPLETED" ? "secondary" : "outline";
// }

// function getNetAmount(sale: Sale) {
//   return sale.totalCents - sale.refundedCents;
// }

// function MetricCard({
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
//     <Card className="shadow-none">
//       <CardContent className="p-5">
//         <div className="flex items-center justify-between gap-3">
//           <p className="text-sm text-muted-foreground">
//             {title}
//           </p>

//           <div className="rounded-lg bg-muted p-2">
//             {icon}
//           </div>
//         </div>

//         <p className="mt-3 text-xl font-bold">{value}</p>

//         <p className="mt-1 text-xs text-muted-foreground">
//           {description}
//         </p>
//       </CardContent>
//     </Card>
//   );
// }

// export default function SalesPage() {
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] =
//     useState<StatusFilter>("ALL");
//   const [dateFilter, setDateFilter] =
//     useState<DateFilter>("ALL");

//   const totalRevenue = initialSales.reduce(
//     (sum, sale) => sum + getNetAmount(sale),
//     0
//   );

//   const totalRefunds = initialSales.reduce(
//     (sum, sale) => sum + sale.refundedCents,
//     0
//   );

//   const totalSales = initialSales.length;

//   const averageSale =
//     totalSales > 0
//       ? Math.round(totalRevenue / totalSales)
//       : 0;

 
// const filteredSales = useMemo(() => {
//   const query = search.trim().toLowerCase();

//   const now = new Date();
//   const startDate = new Date(now);
//   startDate.setHours(0, 0, 0, 0);

//   if (dateFilter === "7_DAYS") {
//     startDate.setDate(startDate.getDate() - 6);
//   }

//   if (dateFilter === "30_DAYS") {
//     startDate.setDate(startDate.getDate() - 29);
//   }

//   return initialSales
//     .filter((sale) => {
//       const matchesSearch =
//         !query ||
//         sale.saleNumber.toLowerCase().includes(query) ||
//         sale.customerName.toLowerCase().includes(query) ||
//         sale.items.some(
//           (item) =>
//             item.productName.toLowerCase().includes(query) ||
//             item.sku.toLowerCase().includes(query)
//         );

//       const matchesStatus =
//         statusFilter === "ALL" ||
//         sale.status === statusFilter;

//       const saleDate = new Date(sale.date);

//       const matchesDate =
//         dateFilter === "ALL" || saleDate >= startDate;

//       return matchesSearch && matchesStatus && matchesDate;
//     })
//     .sort(
//       (a, b) =>
//         new Date(b.date).getTime() -
//         new Date(a.date).getTime()
//     );
// }, [initialSales, search, statusFilter, dateFilter]);


//   return (
//     <div className="space-y-6">
//       {/* Page heading */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight">
//             Sales
//           </h1>

//           <p className="mt-1 text-sm text-muted-foreground">
//             Track and manage your store transactions.
//           </p>
//         </div>

//         <Button >
//           <Link href="/pos">
//             <ShoppingBag className="mr-2 size-4" />
//             New sale
//           </Link>
//         </Button>
//       </div>

//       {/* KPI cards */}
//       <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         <MetricCard
//           title="Net revenue"
//           value={formatMoney(totalRevenue)}
//           description="Sales after recorded refunds"
//           icon={<Wallet className="size-5" />}
//         />

//         <MetricCard
//           title="Total sales"
//           value={totalSales.toString()}
//           description="Recorded transactions"
//           icon={<ReceiptText className="size-5" />}
//         />

//         <MetricCard
//           title="Average sale"
//           value={formatMoney(averageSale)}
//           description="Net revenue ÷ transactions"
//           icon={<ShoppingBag className="size-5" />}
//         />

//         <MetricCard
//           title="Total refunds"
//           value={formatMoney(totalRefunds)}
//           description="Recorded refunded amounts"
//           icon={<RotateCcw className="size-5" />}
//         />
//       </div>

//       {/* Sales table */}
//       <Card className="shadow-none">
//         <CardHeader className="space-y-4">
//           <div>
//             <CardTitle>All transactions</CardTitle>

//             <p className="mt-1 text-sm text-muted-foreground">
//               {filteredSales.length} of {initialSales.length} sample sales
//             </p>
//           </div>

//           {/* Search and filters */}
//           <div className="flex flex-col gap-3 lg:flex-row">
//             <div className="relative flex-1">
//               <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

//               <Input
//                 placeholder="Search sale, customer, product or SKU..."
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//                 className="pl-9"
//               />
//             </div>

//             <select
//               value={statusFilter}
//               onChange={(event) =>
//                 setStatusFilter(event.target.value as StatusFilter)
//               }
//               className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
//               aria-label="Filter by sale status"
//             >
//               <option value="ALL">All statuses</option>
//               <option value="COMPLETED">Completed</option>
//               <option value="PARTIALLY_REFUNDED">
//                 Partially refunded
//               </option>
//               <option value="REFUNDED">Refunded</option>
//             </select>

//             <select
//               value={dateFilter}
//               onChange={(event) =>
//                 setDateFilter(event.target.value as DateFilter)
//               }
//               className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
//               aria-label="Filter by date"
//             >
//               <option value="ALL">All dates</option>
//               <option value="TODAY">Today</option>
//               <option value="7_DAYS">Last 7 days</option>
//               <option value="30_DAYS">Last 30 days</option>
//             </select>
//           </div>
//         </CardHeader>

//         <CardContent>
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[850px] text-sm">
//               <thead>
//                 <tr className="border-b text-left text-muted-foreground">
//                   <th className="px-3 py-3 font-medium">
//                     Sale
//                   </th>
//                   <th className="px-3 py-3 font-medium">
//                     Customer
//                   </th>
//                   <th className="px-3 py-3 font-medium">
//                     Date
//                   </th>
//                   <th className="px-3 py-3 font-medium">
//                     Items
//                   </th>
//                   <th className="px-3 py-3 font-medium">
//                     Payment
//                   </th>
//                   <th className="px-3 py-3 font-medium">
//                     Status
//                   </th>
//                   <th className="px-3 py-3 text-right font-medium">
//                     Net amount
//                   </th>
//                   <th className="px-3 py-3" />
//                 </tr>
//               </thead>

//               <tbody>
//                 {filteredSales.map((sale) => {
//                   const itemCount = sale.items.reduce(
//                     (sum, item) => sum + item.quantity,
//                     0
//                   );

//                   return (
//                     <tr
//                       key={sale.id}
//                       className="border-b last:border-0 hover:bg-muted/40"
//                     >
//                       <td className="px-3 py-4 font-medium">
//                         {sale.saleNumber}
//                       </td>

//                       <td className="px-3 py-4">
//                         {sale.customerId ? (
//                           <Link
//                             href={`/customers/${sale.customerId}`}
//                             className="hover:underline"
//                           >
//                             {sale.customerName}
//                           </Link>
//                         ) : (
//                           <span className="text-muted-foreground">
//                             {sale.customerName}
//                           </span>
//                         )}
//                       </td>

//                       <td className="px-3 py-4 text-muted-foreground">
//                         {formatDate(sale.date)}
//                       </td>

//                       <td className="px-3 py-4">
//                         {itemCount}
//                       </td>

//                       <td className="px-3 py-4">
//                         Cash
//                       </td>

//                       <td className="px-3 py-4">
//                         <Badge variant={getStatusVariant(sale.status)}>
//                           {getStatusLabel(sale.status)}
//                         </Badge>
//                       </td>

//                       <td className="px-3 py-4 text-right font-semibold">
//                         {formatMoney(getNetAmount(sale))}
//                       </td>

//                       <td className="px-3 py-4 text-right">
//                         <Button
//                           variant="ghost"
//                           size="icon"
                          
//                         >
//                           <Link
//                             href={`/sales/${sale.id}`}
//                             aria-label={`View ${sale.saleNumber}`}
//                           >
//                             <ArrowUpRight className="size-4" />
//                           </Link>
//                         </Button>
//                       </td>
//                     </tr>
//                   );
//                 })}
//               </tbody>
//             </table>
//           </div>

//           {filteredSales.length === 0 && (
//             <div className="py-12 text-center">
//               <ReceiptText className="mx-auto size-8 text-muted-foreground" />

//               <p className="mt-3 font-medium">
//                 No sales found
//               </p>

//               <p className="mt-1 text-sm text-muted-foreground">
//                 Try changing your search or filters.
//               </p>

//               <Button
//                 variant="outline"
//                 className="mt-4"
//                 onClick={() => {
//                   setSearch("");
//                   setStatusFilter("ALL");
//                   setDateFilter("ALL");
//                 }}
//               >
//                 Clear filters
//               </Button>
//             </div>
//           )}
//         </CardContent>
//       </Card>

//       <p className="text-xs text-muted-foreground">
//         Prototype data only. Sales and revenue figures are calculated
//         from the sample transactions above.
//       </p>
//     </div>
//   );
// }


import React from 'react'

const page = () => {
  return (
    <div>fix Date issue</div>
  )
}

export default page