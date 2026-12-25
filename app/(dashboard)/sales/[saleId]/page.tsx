
// "use client";

// import Link from "next/link";
// import { useParams } from "next/navigation";
// import {
//   ArrowLeft,
//   CalendarDays,
//   UserRound,
 
//   ReceiptText,
//   Wallet,
//   RotateCcw,
//   Package,
//   ShoppingBag,
// } from "lucide-react";

// import {
//   initialSales,
//   type Sale,
//   type SaleStatus,
// } from "@/lib/mock-data/sales";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// const formatMoney = (cents: number) =>
//   new Intl.NumberFormat("fr-MA", {
//     style: "currency",
//     currency: "MAD",
//     maximumFractionDigits: 2,
//   }).format(cents / 100);

// const formatDate = (value: string) =>
//   new Intl.DateTimeFormat("en-MA", {
//     dateStyle: "full",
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

// function InfoItem({
//   label,
//   value,
// }: {
//   label: string;
//   value: string;
// }) {
//   return (
//     <div>
//       <p className="text-xs text-muted-foreground">{label}</p>
//       <p className="mt-1 font-medium">{value}</p>
//     </div>
//   );
// }

// export default function SaleDetailsPage() {
//   const params = useParams<{ saleId: string }>();
//   const saleId = params.saleId;

//   const sale = initialSales.find(
//     (item) => item.id === saleId
//   );

//   if (!sale) {
//     return (
//       <div className="space-y-4">
//         <h1 className="text-xl font-bold">Sale not found</h1>

//         <p className="text-sm text-muted-foreground">
//           This transaction may have been removed or the link is incorrect.
//         </p>

//         <Button variant="outline" >
//           <Link href="/sales">
//             <ArrowLeft className="mr-2 size-4" />
//             Back to sales
//           </Link>
//         </Button>
//       </div>
//     );
//   }

//   const itemCount = sale.items.reduce(
//     (sum, item) => sum + item.quantity,
//     0
//   );

//   const netAmount = sale.totalCents - sale.refundedCents;

//   return (
//     <div className="space-y-6">
//       {/* Back navigation */}
//       <Link
//         href="/sales"
//         className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
//       >
//         <ArrowLeft className="size-4" />
//         Back to sales
//       </Link>

//       {/* Page heading */}
//       <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
//         <div>
//           <div className="flex flex-wrap items-center gap-3">
//             <h1 className="text-2xl font-bold tracking-tight">
//               {sale.saleNumber}
//             </h1>

//             <Badge variant={getStatusVariant(sale.status)}>
//               {getStatusLabel(sale.status)}
//             </Badge>
//           </div>

//           <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
//             <span className="flex items-center gap-2">
//               <CalendarDays className="size-4" />
//               {formatDate(sale.date)}
//             </span>

//             <span className="flex items-center gap-2">
//               <ShoppingBag className="size-4" />
//               {itemCount} item(s)
//             </span>
//           </div>
//         </div>

//         <Button variant="outline" disabled>
//           <RotateCcw className="mr-2 size-4" />
//           Process return
//         </Button>
//       </div>

//       {/* Main content */}
//       <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
//         <div className="space-y-6">
//           {/* Products */}
//           <Card className="shadow-none">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Package className="size-5" />
//                 Items purchased
//               </CardTitle>
//             </CardHeader>

//             <CardContent>
//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[550px] text-sm">
//                   <thead>
//                     <tr className="border-b text-left text-muted-foreground">
//                       <th className="pb-3 font-medium">Product</th>
//                       <th className="px-3 pb-3 font-medium">SKU</th>
//                       <th className="px-3 pb-3 text-center font-medium">
//                         Qty
//                       </th>
//                       <th className="px-3 pb-3 text-right font-medium">
//                         Unit price
//                       </th>
//                       <th className="pb-3 pl-3 text-right font-medium">
//                         Total
//                       </th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {sale.items.map((item, index) => (
//                       <tr
//                         key={`${sale.id}-${index}`}
//                         className="border-b last:border-0"
//                       >
//                         <td className="py-4">
//                           <p className="font-medium">
//                             {item.productName}
//                           </p>
//                           <p className="mt-1 text-xs text-muted-foreground">
//                             {item.variantName}
//                           </p>
//                         </td>

//                         <td className="px-3 py-4 text-muted-foreground">
//                           {item.sku}
//                         </td>

//                         <td className="px-3 py-4 text-center">
//                           {item.quantity}
//                         </td>

//                         <td className="px-3 py-4 text-right">
//                           {formatMoney(item.unitPriceCents)}
//                         </td>

//                         <td className="py-4 pl-3 text-right font-medium">
//                           {formatMoney(
//                             item.unitPriceCents * item.quantity
//                           )}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               <div className="mt-4 flex items-center justify-between border-t pt-4 text-sm">
//                 <span className="text-muted-foreground">
//                   Total quantity
//                 </span>
//                 <span className="font-medium">
//                   {itemCount} item(s)
//                 </span>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Payment summary */}
//           <Card className="shadow-none">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Wallet className="size-5" />
//                 Payment summary
//               </CardTitle>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               <div className="flex justify-between gap-4 text-sm">
//                 <span className="text-muted-foreground">
//                   Subtotal
//                 </span>
//                 <span className="font-medium">
//                   {formatMoney(sale.subtotalCents)}
//                 </span>
//               </div>

//               {sale.refundedCents > 0 && (
//                 <div className="flex justify-between gap-4 text-sm">
//                   <span className="text-muted-foreground">
//                     Refunds
//                   </span>
//                   <span className="font-medium text-destructive">
//                     -{formatMoney(sale.refundedCents)}
//                   </span>
//                 </div>
//               )}

//               <div className="flex justify-between gap-4 border-t pt-4">
//                 <span className="font-semibold">
//                   Net amount
//                 </span>
//                 <span className="text-lg font-bold">
//                   {formatMoney(netAmount)}
//                 </span>
//               </div>

//               <div className="flex justify-between gap-4 rounded-lg bg-muted/50 p-3 text-sm">
//                 <span className="text-muted-foreground">
//                   Payment method
//                 </span>
//                 <span className="font-medium">
//                   Cash
//                 </span>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Refund information */}
//           {sale.refundedCents > 0 && (
//             <Card className="shadow-none">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <RotateCcw className="size-5" />
//                   Refund information
//                 </CardTitle>
//               </CardHeader>

//               <CardContent className="space-y-3">
//                 <div className="flex justify-between gap-4 text-sm">
//                   <span className="text-muted-foreground">
//                     Sale amount
//                   </span>
//                   <span>{formatMoney(sale.totalCents)}</span>
//                 </div>

//                 <div className="flex justify-between gap-4 text-sm">
//                   <span className="text-muted-foreground">
//                     Refunded amount
//                   </span>
//                   <span className="font-medium text-destructive">
//                     {formatMoney(sale.refundedCents)}
//                   </span>
//                 </div>

//                 <p className="rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
//                   This is sample refund information. Individual returned
//                   products and refund records will be managed through
//                   the Returns module.
//                 </p>
//               </CardContent>
//             </Card>
//           )}
//         </div>

//         {/* Sidebar */}
//         <div className="space-y-6">
//           {/* Customer information */}
//           <Card className="shadow-none">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <UserRound className="size-5" />
//                 Customer
//               </CardTitle>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               <div>
//                 <p className="font-semibold">
//                   {sale.customerName}
//                 </p>

//                 {!sale.customerId && (
//                   <Badge variant="outline" className="mt-2">
//                     Walk-in customer
//                   </Badge>
//                 )}
//               </div>

//               {sale.customerId ? (
//                 <Button
//                   variant="outline"
//                   className="w-full"
                 
//                 >
//                   <Link href={`/customers/${sale.customerId}`}>
//                     View customer profile
//                   </Link>
//                 </Button>
//               ) : (
//                 <p className="text-xs text-muted-foreground">
//                   This sale was recorded without an associated customer
//                   account.
//                 </p>
//               )}
//             </CardContent>
//           </Card>

//           {/* Sale information */}
//           <Card className="shadow-none">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <ReceiptText className="size-5" />
//                 Sale information
//               </CardTitle>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               <InfoItem
//                 label="Sale number"
//                 value={sale.saleNumber}
//               />

//               <InfoItem
//                 label="Transaction date"
//                 value={formatDate(sale.date)}
//               />

//               <InfoItem
//                 label="Payment method"
//                 value="Cash"
//               />

//               <InfoItem
//                 label="Transaction status"
//                 value={getStatusLabel(sale.status)}
//               />
//             </CardContent>
//           </Card>

//           {/* Future returns action */}
//           <Card className="shadow-none">
//             <CardContent className="space-y-3 p-4">
//               <div className="flex items-center gap-2">
//                 <RotateCcw className="size-4 text-muted-foreground" />
//                 <p className="font-medium text-sm">
//                   Need to return an item?
//                 </p>
//               </div>

//               <p className="text-xs text-muted-foreground">
//                 Return processing will be available when we implement
//                 the Returns module.
//               </p>

//               <Button
//                 variant="outline"
//                 className="w-full"
//                 disabled
//               >
//                 Returns module coming next
//               </Button>
//             </CardContent>
//           </Card>
//         </div>
//       </div>

//       <p className="text-xs text-muted-foreground">
//         Prototype transaction details. Information is currently
//         loaded from local mock data.
//       </p>
//     </div>
//   );
// }

import React from 'react'

const page = () => {
  return (
    <div>Error</div>
  )
}

export default page