
// "use client";

// import { useMemo, useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   Plus,
//   Trash2,

//   Save,
// } from "lucide-react";

// import Link from "next/link";
// import { initialSuppliers } from "@/lib/mock-data/suppliers";
// import {
//   initialPurchases,
//   type Purchase,
//   type PurchaseItem,
// } from "@/lib/mock-data/purchases";

// type DraftItem = {
//   id: string;
//   productName: string;
//   variantName: string;
//   sku: string;
//   quantityOrdered: number;
//   unitCostMAD: string;
// };

// const createEmptyItem = (): DraftItem => ({
//   id: crypto.randomUUID(),
//   productName: "",
//   variantName: "",
//   sku: "",
//   quantityOrdered: 1,
//   unitCostMAD: "",
// });

// const formatMAD = (cents: number) =>
//   new Intl.NumberFormat("fr-MA", {
//     style: "currency",
//     currency: "MAD",
//     maximumFractionDigits: 2,
//   }).format(cents / 100);

// export default function CreatePurchasePage() {
//   const router = useRouter();

//   const [supplierId, setSupplierId] = useState("");
//   const [orderDate, setOrderDate] = useState(
//     new Date().toISOString().slice(0, 10)
//   );
//   const [expectedDeliveryDate, setExpectedDeliveryDate] = useState("");
//   const [notes, setNotes] = useState("");
//   const [items, setItems] = useState<DraftItem[]>([createEmptyItem()]);
//   const [saveAsDraft, setSaveAsDraft] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);

//   const selectedSupplier = initialSuppliers.find(
//     (supplier) => supplier.id === supplierId
//   );

//   const subtotalCents = useMemo(
//     () =>
//       items.reduce((total, item) => {
//         const quantity = Math.max(0, item.quantityOrdered);
//         const unitCostCents = Math.round(
//           (Number(item.unitCostMAD) || 0) * 100
//         );

//         return total + quantity * unitCostCents;
//       }, 0),
//     [items]
//   );

//   const updateItem = (
//     id: string,
//     field: keyof DraftItem,
//     value: string | number
//   ) => {
//     setItems((current) =>
//       current.map((item) =>
//         item.id === id ? { ...item, [field]: value } : item
//       )
//     );
//   };

//   const addItem = () => {
//     setItems((current) => [...current, createEmptyItem()]);
//   };

//   const removeItem = (id: string) => {
//     setItems((current) => current.filter((item) => item.id !== id));
//   };

//   const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setError("");
//     setSuccess(false);

//     if (!selectedSupplier) {
//       setError("Please select a supplier.");
//       return;
//     }

//     if (items.length === 0) {
//       setError("Add at least one product to the purchase order.");
//       return;
//     }

//     const invalidItem = items.find(
//       (item) =>
//         !item.productName.trim() ||
//         !item.variantName.trim() ||
//         !item.sku.trim() ||
//         item.quantityOrdered < 1 ||
//         !item.unitCostMAD ||
//         Number(item.unitCostMAD) <= 0
//     );

//     if (invalidItem) {
//       setError(
//         "Complete every product field. Quantity and unit cost must be greater than zero."
//       );
//       return;
//     }

//     if (
//       expectedDeliveryDate &&
//       expectedDeliveryDate < orderDate
//     ) {
//       setError("Expected delivery cannot be before the order date.");
//       return;
//     }

//     const purchaseItems: PurchaseItem[] = items.map((item) => {
//       const unitCostCents = Math.round(
//         Number(item.unitCostMAD) * 100
//       );

//       return {
//         id: crypto.randomUUID(),
//         productId: "",
//         variantId: "",
//         productName: item.productName.trim(),
//         variantName: item.variantName.trim(),
//         sku: item.sku.trim(),
//         quantityOrdered: item.quantityOrdered,
//         quantityReceived: 0,
//         unitCostCents,
//         totalCostCents: unitCostCents * item.quantityOrdered,
//       };
//     });

//     const nextNumber =
//       Math.max(
//         1000,
//         ...initialPurchases.map((purchase) => {
//           const number = Number(
//             purchase.purchaseNumber.replace("PO-", "")
//           );
//           return Number.isFinite(number) ? number : 1000;
//         })
//       ) + 1;

//     const newPurchase: Purchase = {
//       id: crypto.randomUUID(),
//       purchaseNumber: `PO-${nextNumber}`,
//       supplierId: selectedSupplier.id,
//       supplierName: selectedSupplier.name,
//       storeId: "store-1",
//       storeName: "Lunelle Store",
//       status: saveAsDraft ? "DRAFT" : "ORDERED",
//       paymentStatus: "UNPAID",
//       items: purchaseItems,
//       subtotalCents,
//       totalCents: subtotalCents,
//       amountPaidCents: 0,
//       outstandingBalanceCents: subtotalCents,
//       orderDate,
//       expectedDeliveryDate: expectedDeliveryDate || undefined,
//       notes: notes.trim() || undefined,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };

//     // Frontend prototype: this object is not persisted yet.
//     // A backend service will save it in MongoDB later.
//     console.log("New purchase order:", newPurchase);

//     setSuccess(true);
//   };

//   if (success) {
//     return (
//       <div className="mx-auto max-w-xl space-y-5 py-12 text-center">
//         <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700">
//           <Save className="h-7 w-7" />
//         </div>

//         <div>
//           <h1 className="text-xl font-semibold">
//             Purchase order prepared
//           </h1>
//           <p className="mt-2 text-sm text-muted-foreground">
//             Your purchase order was prepared in this demo. It has not
//             been saved permanently yet.
//           </p>
//         </div>

//         <div className="flex justify-center gap-3">
//           <Link
//             href="/purchases"
//             className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted"
//           >
//             Back to purchases
//           </Link>

//           <button
//             type="button"
//             onClick={() => {
//               setSuccess(false);
//               setSupplierId("");
//               setItems([createEmptyItem()]);
//               setNotes("");
//               setExpectedDeliveryDate("");
//             }}
//             className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
//           >
//             Create another
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-5xl space-y-6">
//       <div className="flex items-center gap-3">
//         <Link
//           href="/purchases"
//           className="rounded-md border p-2 transition hover:bg-muted"
//         >
//           <ArrowLeft className="h-4 w-4" />
//         </Link>

//         <div>
//           <h1 className="text-2xl font-semibold tracking-tight">
//             Create purchase order
//           </h1>
//           <p className="mt-1 text-sm text-muted-foreground">
//             Create an order for products from a supplier.
//           </p>
//         </div>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Supplier and dates */}
//         <section className="rounded-xl border bg-card p-5">
//           <h2 className="font-semibold">Order information</h2>
//           <p className="mt-1 text-sm text-muted-foreground">
//             Select the supplier and set your order dates.
//           </p>

//           <div className="mt-5 grid gap-4 sm:grid-cols-2">
//             <div className="space-y-2 sm:col-span-2">
//               <label className="text-sm font-medium">
//                 Supplier <span className="text-red-500">*</span>
//               </label>

//               <select
//                 value={supplierId}
//                 onChange={(event) => setSupplierId(event.target.value)}
//                 className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
//               >
//                 <option value="">Select a supplier</option>
//                 {initialSuppliers
//                   .filter((supplier) => supplier.status === "ACTIVE")
//                   .map((supplier) => (
//                     <option key={supplier.id} value={supplier.id}>
//                       {supplier.name}
//                     </option>
//                   ))}
//               </select>

//               {selectedSupplier && (
//                 <p className="text-xs text-muted-foreground">
//                   Contact: {selectedSupplier.contactPerson} ·{" "}
//                   {selectedSupplier.phone}
//                 </p>
//               )}
//             </div>

//             <div className="space-y-2">
//               <label className="text-sm font-medium">
//                 Order date <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="date"
//                 required
//                 value={orderDate}
//                 onChange={(event) => setOrderDate(event.target.value)}
//                 className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
//               />
//             </div>

//             <div className="space-y-2">
//               <label className="text-sm font-medium">
//                 Expected delivery
//               </label>
//               <input
//                 type="date"
//                 min={orderDate}
//                 value={expectedDeliveryDate}
//                 onChange={(event) =>
//                   setExpectedDeliveryDate(event.target.value)
//                 }
//                 className="h-10 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-primary"
//               />
//             </div>
//           </div>
//         </section>

//         {/* Products */}
//         <section className="rounded-xl border bg-card">
//           <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <h2 className="font-semibold">Products</h2>
//               <p className="mt-1 text-sm text-muted-foreground">
//                 Add each sellable product variant separately.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={addItem}
//               className="inline-flex h-9 items-center justify-center gap-2 rounded-md border px-3 text-sm font-medium hover:bg-muted"
//             >
//               <Plus className="h-4 w-4" />
//               Add product
//             </button>
//           </div>

//           <div className="space-y-5 p-5">
//             {items.map((item, index) => (
//               <div
//                 key={item.id}
//                 className="rounded-lg border bg-muted/10 p-4"
//               >
//                 <div className="mb-4 flex items-center justify-between">
//                   <p className="text-sm font-semibold">
//                     Product {index + 1}
//                   </p>

//                   <button
//                     type="button"
//                     disabled={items.length === 1}
//                     onClick={() => removeItem(item.id)}
//                     className="rounded-md p-2 text-muted-foreground transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
//                     aria-label={`Remove product ${index + 1}`}
//                   >
//                     <Trash2 className="h-4 w-4" />
//                   </button>
//                 </div>

//                 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//                   <Field label="Product name">
//                     <input
//                       value={item.productName}
//                       onChange={(event) =>
//                         updateItem(item.id, "productName", event.target.value)
//                       }
//                       placeholder="Classic Leather Handbag"
//                       className="field-input"
//                     />
//                   </Field>

//                   <Field label="Variant">
//                     <input
//                       value={item.variantName}
//                       onChange={(event) =>
//                         updateItem(item.id, "variantName", event.target.value)
//                       }
//                       placeholder="Black"
//                       className="field-input"
//                     />
//                   </Field>

//                   <Field label="SKU">
//                     <input
//                       value={item.sku}
//                       onChange={(event) =>
//                         updateItem(item.id, "sku", event.target.value)
//                       }
//                       placeholder="BAG-001-BLK"
//                       className="field-input"
//                     />
//                   </Field>

//                   <Field label="Quantity">
//                     <input
//                       type="number"
//                       min="1"
//                       step="1"
//                       value={item.quantityOrdered}
//                       onChange={(event) =>
//                         updateItem(
//                           item.id,
//                           "quantityOrdered",
//                           Math.max(1, Number(event.target.value) || 1)
//                         )
//                       }
//                       className="field-input"
//                     />
//                   </Field>

//                   <Field label="Unit cost (MAD)">
//                     <input
//                       type="number"
//                       min="0.01"
//                       step="0.01"
//                       value={item.unitCostMAD}
//                       onChange={(event) =>
//                         updateItem(item.id, "unitCostMAD", event.target.value)
//                       }
//                       placeholder="220.00"
//                       className="field-input"
//                     />
//                   </Field>

//                   <Field label="Line total">
//                     <div className="flex h-10 items-center rounded-md border bg-muted/40 px-3 text-sm font-semibold">
//                       {formatMAD(
//                         item.quantityOrdered *
//                           Math.round(
//                             (Number(item.unitCostMAD) || 0) * 100
//                           )
//                       )}
//                     </div>
//                   </Field>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Notes */}
//         <section className="rounded-xl border bg-card p-5">
//           <h2 className="font-semibold">Additional information</h2>

//           <div className="mt-4 space-y-2">
//             <label className="text-sm font-medium">Notes</label>
//             <textarea
//               value={notes}
//               onChange={(event) => setNotes(event.target.value)}
//               rows={3}
//               placeholder="Optional notes about this purchase order..."
//               className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
//             />
//           </div>
//         </section>

//         {/* Summary */}
//         <section className="rounded-xl border bg-card p-5">
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground">
//                 Purchase order total
//               </p>
//               <p className="mt-1 text-2xl font-semibold">
//                 {formatMAD(subtotalCents)}
//               </p>
//               <p className="mt-1 text-xs text-muted-foreground">
//                 {items.length} product lines ·{" "}
//                 {items.reduce(
//                   (total, item) => total + item.quantityOrdered,
//                   0
//                 )}{" "}
//                 units
//               </p>
//             </div>

//             <div className="space-y-3 sm:text-right">
//               <label className="flex items-center gap-2 text-sm">
//                 <input
//                   type="checkbox"
//                   checked={saveAsDraft}
//                   onChange={(event) =>
//                     setSaveAsDraft(event.target.checked)
//                   }
//                   className="h-4 w-4 rounded border"
//                 />
//                 Save as draft
//               </label>

//               <p className="text-xs text-muted-foreground">
//                 {saveAsDraft
//                   ? "The order will remain a draft."
//                   : "The order will be marked as ordered."}
//               </p>
//             </div>
//           </div>
//         </section>

//         {error && (
//           <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
//             {error}
//           </div>
//         )}

//         <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//           <button
//             type="button"
//             onClick={() => router.push("/purchases")}
//             className="h-10 rounded-md border px-5 text-sm font-medium hover:bg-muted"
//           >
//             Cancel
//           </button>

//           <button
//             type="submit"
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
//           >
//             <Save className="h-4 w-4" />
//             {saveAsDraft ? "Save draft" : "Create purchase order"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }

// function Field({
//   label,
//   children,
// }: {
//   label: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="space-y-2">
//       <label className="text-sm font-medium">{label}</label>
//       {children}
//     </div>
//   );
// }
import React from 'react'

const page = () => {
  return (
    <div>Return and fix it</div>
  )
}

export default page