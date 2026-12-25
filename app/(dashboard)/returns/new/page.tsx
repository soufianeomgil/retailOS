
// "use client";

// import { useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   Check,
//   CheckCircle2,
//   ChevronRight,
//   Package,
//   Search,
//   ShoppingBag,
//   Wallet,
// } from "lucide-react";

// import {
//   initialSales,
//   type Sale,
// } from "@/lib/mock-data/sales";

// import {
//   initialReturns,
//   type CustomerReturn,
//   type RestockStatus,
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
//     month: "short",
//     year: "numeric",
//   }).format(new Date(date));

// type SelectedItems = Record<string, number>;
// type RestockChoices = Record<string, RestockStatus>;

// function getReturnedQuantity(
//   sale: Sale,
//   sku: string,
//   returns: CustomerReturn[]
// ) {
//   return returns
//     .filter(
//       (record) =>
//         record.saleId === sale.id && record.status !== "REJECTED"
//     )
//     .flatMap((record) => record.items)
//     .filter((item) => item.sku === sku)
//     .reduce((total, item) => total + item.quantity, 0);
// }

// function getReservedRefund(
//   sale: Sale,
//   returns: CustomerReturn[]
// ) {
//   const completedRefunds = returns
//     .filter(
//       (record) =>
//         record.saleId === sale.id && record.status === "COMPLETED"
//     )
//     .reduce((total, record) => total + record.refundAmountCents, 0);

//   const pendingRefunds = returns
//     .filter(
//       (record) =>
//         record.saleId === sale.id && record.status === "PENDING"
//     )
//     .reduce((total, record) => total + record.refundAmountCents, 0);

//   return Math.max(sale.refundedCents, completedRefunds) + pendingRefunds;
// }

// function getNextReturnNumber(returns: CustomerReturn[]) {
//   const highestNumber = returns.reduce((highest, record) => {
//     const number = Number(record.returnNumber.replace("RET-", ""));
//     return Math.max(highest, number || 0);
//   }, 1000);

//   return `RET-${highestNumber + 1}`;
// }

// export default function NewReturnPage() {
//   const [returns, setReturns] = useState(initialReturns);
//   const [search, setSearch] = useState("");
//   const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
//   const [selectedItems, setSelectedItems] = useState<SelectedItems>({});
//   const [restockChoices, setRestockChoices] = useState<RestockChoices>({});
//   const [reason, setReason] = useState("Changed mind");
//   const [customReason, setCustomReason] = useState("");
//   const [completedReturn, setCompletedReturn] =
//     useState<CustomerReturn | null>(null);

//   const availableSales = useMemo(() => {
//     return initialSales.filter((sale) => {
//       const reservedRefund = getReservedRefund(sale, returns);
//       const hasAvailableQuantity = sale.items.some((item) => {
//         const returned = getReturnedQuantity(sale, item.sku, returns);
//         return returned < item.quantity;
//       });

//       return (
//         hasAvailableQuantity &&
//         reservedRefund < sale.totalCents
//       );
//     });
//   }, [returns]);

//   const filteredSales = availableSales.filter((sale) => {
//     const query = search.toLowerCase();

//     return (
//       sale.saleNumber.toLowerCase().includes(query) ||
//       sale.customerName.toLowerCase().includes(query)
//     );
//   });

//   const selectedLines = selectedSale
//     ? selectedSale.items
//         .map((item, index) => {
//           const key = `${item.sku}-${index}`;
//           const returned = getReturnedQuantity(
//             selectedSale,
//             item.sku,
//             returns
//           );

//           return {
//             ...item,
//             key,
//             availableQuantity: Math.max(0, item.quantity - returned),
//             selectedQuantity: selectedItems[key] || 0,
//             restockStatus: restockChoices[key] || "RESTOCKED",
//           };
//         })
//         .filter((item) => item.availableQuantity > 0)
//     : [];

//   const selectedQuantity = Object.values(selectedItems).reduce(
//     (total, quantity) => total + quantity,
//     0
//   );

//   const selectedRefundCents = selectedLines.reduce(
//     (total, item) =>
//       total + item.unitPriceCents * item.selectedQuantity,
//     0
//   );

//   const remainingRefundCents = selectedSale
//     ? Math.max(
//         0,
//         selectedSale.totalCents -
//           getReservedRefund(selectedSale, returns)
//       )
//     : 0;

//   const refundIsValid =
//     selectedRefundCents > 0 &&
//     selectedRefundCents <= remainingRefundCents;

//   const canConfirm =
//     selectedSale !== null &&
//     selectedQuantity > 0 &&
//     refundIsValid &&
//     (reason !== "Other" || customReason.trim().length > 0);

//   function selectSale(sale: Sale) {
//     setSelectedSale(sale);
//     setSelectedItems({});
//     setRestockChoices({});
//     setCompletedReturn(null);
//   }

//   function updateQuantity(key: string, quantity: number, maximum: number) {
//     const safeQuantity = Math.min(
//       maximum,
//       Math.max(0, Math.floor(quantity) || 0)
//     );

//     setSelectedItems((current) => {
//       const next = { ...current };

//       if (safeQuantity === 0) {
//         delete next[key];
//       } else {
//         next[key] = safeQuantity;
//       }

//       return next;
//     });
//   }

//   function confirmReturn() {
//     if (!selectedSale || !canConfirm) return;

//     const returnRecord: CustomerReturn = {
//       id: `ret-${Date.now()}`,
//       returnNumber: getNextReturnNumber(returns),
//       saleId: selectedSale.id,
//       saleNumber: selectedSale.saleNumber,
//       customerId: selectedSale.customerId,
//       customerName: selectedSale.customerName,
//       date: new Date().toISOString(),
//       status: "COMPLETED",
//       refundMethod: "CASH",
//       refundAmountCents: selectedRefundCents,
//       reason: reason === "Other" ? customReason.trim() : reason,
//       items: selectedLines
//         .filter((item) => item.selectedQuantity > 0)
//         .map((item) => ({
//           productName: item.productName,
//           variantName: item.variantName,
//           sku: item.sku,
//           quantity: item.selectedQuantity,
//           unitPriceCents: item.unitPriceCents,
//           restockStatus: item.restockStatus,
//         })),
//     };

//     setReturns((current) => [...current, returnRecord]);
//     setCompletedReturn(returnRecord);
//   }

//   if (completedReturn) {
//     return (
//       <div className="mx-auto max-w-xl py-12">
//         <div className="rounded-xl border bg-card p-8 text-center">
//           <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
//             <CheckCircle2 className="h-8 w-8 text-emerald-600" />
//           </div>

//           <h1 className="mt-5 text-2xl font-semibold">
//             Return created successfully
//           </h1>

//           <p className="mt-2 text-sm text-muted-foreground">
//             Return {completedReturn.returnNumber} has been added to this
//             page&apos;s temporary demo state.
//           </p>

//           <div className="my-6 rounded-lg bg-muted/50 p-5 text-left">
//             <div className="flex justify-between text-sm">
//               <span className="text-muted-foreground">Return number</span>
//               <span className="font-medium">
//                 {completedReturn.returnNumber}
//               </span>
//             </div>
//             <div className="mt-3 flex justify-between text-sm">
//               <span className="text-muted-foreground">Original sale</span>
//               <span className="font-medium">
//                 {completedReturn.saleNumber}
//               </span>
//             </div>
//             <div className="mt-3 flex justify-between text-sm">
//               <span className="text-muted-foreground">Refund</span>
//               <span className="font-semibold">
//                 {formatMAD(completedReturn.refundAmountCents)}
//               </span>
//             </div>
//           </div>

//           <div className="flex flex-col gap-3 sm:flex-row">
//             <button
//               onClick={() => {
//                 setSelectedSale(null);
//                 setSelectedItems({});
//                 setRestockChoices({});
//                 setSearch("");
//                 setReason("Changed mind");
//                 setCustomReason("");
//                 setCompletedReturn(null);
//               }}
//               className="h-10 flex-1 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
//             >
//               Create another return
//             </button>

//             <Link
//               href="/returns"
//               className="inline-flex h-10 flex-1 items-center justify-center rounded-md border px-4 text-sm font-medium hover:bg-muted"
//             >
//               Back to returns
//             </Link>
//           </div>

//           <p className="mt-5 text-xs text-muted-foreground">
//             Demo only. This return is not saved permanently and no actual
//             cash or inventory movement has occurred.
//           </p>
//         </div>
//       </div>
//     );
//   }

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

//         <h1 className="text-2xl font-semibold tracking-tight">
//           Create return
//         </h1>
//         <p className="mt-1 text-sm text-muted-foreground">
//           Select a sale, choose the returned items, and calculate the refund.
//         </p>
//       </div>

//       {/* Step indicators */}
//       <div className="flex flex-wrap items-center gap-3 text-sm">
//         <span className="flex items-center gap-2 font-medium text-primary">
//           <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
//             1
//           </span>
//           Select sale
//         </span>
//         <ChevronRight className="h-4 w-4 text-muted-foreground" />
//         <span
//           className={`flex items-center gap-2 ${
//             selectedSale ? "font-medium text-primary" : "text-muted-foreground"
//           }`}
//         >
//           <span className="flex h-7 w-7 items-center justify-center rounded-full border">
//             2
//           </span>
//           Select items
//         </span>
//         <ChevronRight className="h-4 w-4 text-muted-foreground" />
//         <span
//           className={`flex items-center gap-2 ${
//             canConfirm ? "font-medium text-primary" : "text-muted-foreground"
//           }`}
//         >
//           <span className="flex h-7 w-7 items-center justify-center rounded-full border">
//             3
//           </span>
//           Review
//         </span>
//       </div>

//       {/* Sale selection */}
//       <section className="rounded-xl border bg-card">
//         <div className="border-b p-5">
//           <div className="flex items-center gap-2">
//             <ShoppingBag className="h-5 w-5 text-muted-foreground" />
//             <h2 className="font-semibold">1. Select original sale</h2>
//           </div>
//           <p className="mt-1 text-sm text-muted-foreground">
//             Only sales with remaining returnable items are shown.
//           </p>

//           <div className="relative mt-4">
//             <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//             <input
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               placeholder="Search sale number or customer..."
//               className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
//             />
//           </div>
//         </div>

//         <div className="divide-y">
//           {filteredSales.length === 0 ? (
//             <div className="p-8 text-center">
//               <Package className="mx-auto h-8 w-8 text-muted-foreground" />
//               <p className="mt-3 text-sm font-medium">
//                 No eligible sales found
//               </p>
//               <p className="mt-1 text-xs text-muted-foreground">
//                 Try another search or check whether the sale has already been
//                 returned.
//               </p>
//             </div>
//           ) : (
//             filteredSales.map((sale) => (
//               <button
//                 key={sale.id}
//                 onClick={() => selectSale(sale)}
//                 className={`flex w-full flex-col gap-2 p-4 text-left transition hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between ${
//                   selectedSale?.id === sale.id ? "bg-primary/5" : ""
//                 }`}
//               >
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <span className="font-medium">{sale.saleNumber}</span>
//                     {selectedSale?.id === sale.id && (
//                       <CheckCircle2 className="h-4 w-4 text-primary" />
//                     )}
//                   </div>
//                   <p className="mt-1 text-sm text-muted-foreground">
//                     {sale.customerName} · {formatDate(sale.date)}
//                   </p>
//                 </div>

//                 <div className="flex items-center justify-between gap-4 sm:justify-end">
//                   <div className="text-left sm:text-right">
//                     <p className="text-sm font-medium">
//                       {formatMAD(sale.totalCents)}
//                     </p>
//                     <p className="text-xs text-muted-foreground">
//                       {sale.items.length} product line(s)
//                     </p>
//                   </div>
//                   <ChevronRight className="h-4 w-4 text-muted-foreground" />
//                 </div>
//               </button>
//             ))
//           )}
//         </div>
//       </section>

//       {/* Selected sale items */}
//       {selectedSale && (
//         <>
//           <section className="rounded-xl border bg-card">
//             <div className="border-b p-5">
//               <h2 className="font-semibold">2. Select returned items</h2>
//               <p className="mt-1 text-sm text-muted-foreground">
//                 Sale {selectedSale.saleNumber} · {selectedSale.customerName}
//               </p>
//             </div>

//             <div className="divide-y">
//               {selectedLines.map((item) => (
//                 <div key={item.key} className="space-y-4 p-5">
//                   <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//                     <div>
//                       <p className="font-medium">{item.productName}</p>
//                       <p className="mt-1 text-sm text-muted-foreground">
//                         {item.variantName} · {item.sku}
//                       </p>
//                       <p className="mt-1 text-xs text-muted-foreground">
//                         {formatMAD(item.unitPriceCents)} per item ·{" "}
//                         {item.availableQuantity} available to return
//                       </p>
//                     </div>

//                     <div className="flex items-center gap-3">
//                       <label
//                         htmlFor={`quantity-${item.key}`}
//                         className="text-sm text-muted-foreground"
//                       >
//                         Quantity
//                       </label>
//                       <input
//                         id={`quantity-${item.key}`}
//                         type="number"
//                         min={0}
//                         max={item.availableQuantity}
//                         value={item.selectedQuantity}
//                         onChange={(event) =>
//                           updateQuantity(
//                             item.key,
//                             Number(event.target.value),
//                             item.availableQuantity
//                           )
//                         }
//                         className="h-10 w-20 rounded-md border bg-background px-3 text-center text-sm"
//                       />
//                     </div>
//                   </div>

//                   {item.selectedQuantity > 0 && (
//                     <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
//                       <label
//                         htmlFor={`restock-${item.key}`}
//                         className="text-sm text-muted-foreground"
//                       >
//                         Inventory disposition
//                       </label>
//                       <select
//                         id={`restock-${item.key}`}
//                         value={item.restockStatus}
//                         onChange={(event) =>
//                           setRestockChoices((current) => ({
//                             ...current,
//                             [item.key]: event.target.value as RestockStatus,
//                           }))
//                         }
//                         className="h-10 rounded-md border bg-background px-3 text-sm"
//                       >
//                         <option value="RESTOCKED">Restock item</option>
//                         <option value="DAMAGED">Mark as damaged</option>
//                         <option value="NOT_RESTOCKED">Do not restock</option>
//                       </select>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </section>

//           {/* Reason */}
//           <section className="rounded-xl border bg-card p-5">
//             <h2 className="font-semibold">Return reason</h2>
//             <p className="mt-1 text-sm text-muted-foreground">
//               Select why the customer is returning these items.
//             </p>

//             <select
//               value={reason}
//               onChange={(event) => setReason(event.target.value)}
//               className="mt-4 h-10 w-full rounded-md border bg-background px-3 text-sm sm:max-w-sm"
//             >
//               <option>Changed mind</option>
//               <option>Product quality issue</option>
//               <option>Wrong product</option>
//               <option>Damaged product</option>
//               <option>Other</option>
//             </select>

//             {reason === "Other" && (
//               <input
//                 value={customReason}
//                 onChange={(event) => setCustomReason(event.target.value)}
//                 placeholder="Describe the reason..."
//                 className="mt-3 h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
//               />
//             )}
//           </section>

//           {/* Refund summary */}
//           <section className="rounded-xl border bg-card p-5">
//             <div className="flex items-center gap-2">
//               <Wallet className="h-5 w-5 text-muted-foreground" />
//               <h2 className="font-semibold">3. Refund summary</h2>
//             </div>

//             <div className="mt-4 space-y-3">
//               <div className="flex justify-between text-sm">
//                 <span className="text-muted-foreground">
//                   Selected items
//                 </span>
//                 <span>{selectedQuantity}</span>
//               </div>

//               <div className="flex justify-between text-sm">
//                 <span className="text-muted-foreground">
//                   Selected refund
//                 </span>
//                 <span>{formatMAD(selectedRefundCents)}</span>
//               </div>

//               <div className="flex justify-between text-sm">
//                 <span className="text-muted-foreground">
//                   Remaining refundable amount
//                 </span>
//                 <span>{formatMAD(remainingRefundCents)}</span>
//               </div>

//               <div className="border-t pt-3">
//                 <div className="flex items-center justify-between">
//                   <span className="font-medium">Cash refund</span>
//                   <span className="text-xl font-semibold">
//                     {formatMAD(selectedRefundCents)}
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {!refundIsValid && selectedQuantity > 0 && (
//               <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
//                 The selected refund exceeds the remaining refundable amount.
//                 Adjust the selected items before continuing.
//               </p>
//             )}

//             <button
//               onClick={confirmReturn}
//               disabled={!canConfirm}
//               className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               <Check className="h-4 w-4" />
//               Confirm return
//             </button>

//             <p className="mt-3 text-center text-xs text-muted-foreground">
//               Payment method: Cash
//             </p>
//           </section>
//         </>
//       )}

//       <p className="text-center text-xs text-muted-foreground">
//         Frontend prototype · Changes are temporary and are not saved to the
//         database or inventory.
//       </p>
//     </div>
//   );
// }

import React from 'react'

const page = () => {
  return (
    <div>error here</div>
  )
}

export default page