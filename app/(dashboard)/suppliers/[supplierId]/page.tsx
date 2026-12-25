
// "use client";

// import { useParams, useRouter } from "next/navigation";
// import { useState } from "react";
// import {
//   ArrowLeft,
//   Building2,
//   Phone,
//   Mail,
//   MapPin,
//   CalendarDays,
//   Pencil,
//   ShoppingBag,
//   Wallet,
//   CreditCard,
//   X,
// } from "lucide-react";

// import {
//   initialSuppliers,
//   type Supplier,
// } from "@/lib/mock-data/suppliers";

// function formatMAD(amountCents: number) {
//   return new Intl.NumberFormat("fr-MA", {
//     style: "currency",
//     currency: "MAD",
//     maximumFractionDigits: 2,
//   }).format(amountCents / 100);
// }

// function formatDate(date?: string) {
//   if (!date) return "No purchases yet";

//   return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// }

// export default function SupplierProfilePage() {
//   const params = useParams();
//   const router = useRouter();

//   const supplierId = params.supplierId as string;

//   const [supplier, setSupplier] = useState<Supplier | null>(
//     initialSuppliers.find((item) => item.id === supplierId) ?? null
//   );

//   const [isEditing, setIsEditing] = useState(false);
//   const [error, setError] = useState("");

//   const [form, setForm] = useState({
//     name: supplier?.name ?? "",
//     contactPerson: supplier?.contactPerson ?? "",
//     phone: supplier?.phone ?? "",
//     email: supplier?.email ?? "",
//     city: supplier?.city ?? "",
//     address: supplier?.address ?? "",
//     notes: supplier?.notes ?? "",
//   });

//   if (!supplier) {
//     return (
//       <div className="space-y-4">
//         <button
//           onClick={() => router.push("/suppliers")}
//           className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to suppliers
//         </button>

//         <div className="rounded-xl border border-border bg-card p-12 text-center">
//           <Building2 className="mx-auto h-9 w-9 text-muted-foreground/50" />
//           <h2 className="mt-3 font-semibold text-foreground">
//             Supplier not found
//           </h2>
//           <p className="mt-1 text-sm text-muted-foreground">
//             This supplier doesn&apos;t exist in the current demo data.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setError("");

//     if (!form.name.trim() || !form.contactPerson.trim() || !form.phone.trim()) {
//       setError("Name, contact person, and phone are required.");
//       return;
//     }

//     const phoneExists = initialSuppliers.some(
//       (item) =>
//         item.id !== supplier.id &&
//         item.phone.trim() === form.phone.trim()
//     );

//     if (phoneExists) {
//       setError("Another supplier already uses this phone number.");
//       return;
//     }

//     setSupplier({
//       ...supplier,
//       name: form.name.trim(),
//       contactPerson: form.contactPerson.trim(),
//       phone: form.phone.trim(),
//       email: form.email.trim() || undefined,
//       city: form.city.trim() || undefined,
//       address: form.address.trim() || undefined,
//       notes: form.notes.trim() || undefined,
//     });

//     setIsEditing(false);
//   };

//   const toggleStatus = () => {
//     setSupplier({
//       ...supplier,
//       status: supplier.status === "ACTIVE" ? "INACTIVE" : "ACTIVE",
//     });
//   };

//   return (
//     <div className="space-y-6">
//       {/* Navigation */}
//       <button
//         onClick={() => router.push("/suppliers")}
//         className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
//       >
//         <ArrowLeft className="h-4 w-4" />
//         Back to suppliers
//       </button>

//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//         <div className="flex items-center gap-4">
//           <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-muted">
//             <Building2 className="h-7 w-7 text-muted-foreground" />
//           </div>

//           <div>
//             <div className="flex flex-wrap items-center gap-2">
//               <h1 className="text-2xl font-semibold tracking-tight text-foreground">
//                 {supplier.name}
//               </h1>

//               <span
//                 className={
//                   supplier.status === "ACTIVE"
//                     ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600"
//                     : "rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
//                 }
//               >
//                 {supplier.status === "ACTIVE" ? "Active" : "Inactive"}
//               </span>
//             </div>

//             <p className="mt-1 text-sm text-muted-foreground">
//               Supplier ID: {supplier.id.toUpperCase()}
//             </p>
//           </div>
//         </div>

//         <div className="flex gap-2">
//           <button
//             onClick={toggleStatus}
//             className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
//           >
//             {supplier.status === "ACTIVE" ? "Deactivate" : "Activate"}
//           </button>

//           <button
//             onClick={() => setIsEditing(true)}
//             className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
//           >
//             <Pencil className="h-4 w-4" />
//             Edit supplier
//           </button>
//         </div>
//       </div>

//       {/* Account summary */}
//       <div className="grid gap-4 sm:grid-cols-3">
//         <SummaryCard
//           title="Total purchases"
//           value={formatMAD(supplier.totalPurchasesCents)}
//           icon={<ShoppingBag className="h-5 w-5" />}
//         />

//         <SummaryCard
//           title="Total paid"
//           value={formatMAD(supplier.totalPaidCents)}
//           icon={<CreditCard className="h-5 w-5" />}
//         />

//         <SummaryCard
//           title="Outstanding balance"
//           value={formatMAD(supplier.outstandingBalanceCents)}
//           icon={<Wallet className="h-5 w-5" />}
//         />
//       </div>

//       {/* Supplier details */}
//       <div className="grid gap-6 lg:grid-cols-3">
//         <div className="rounded-xl border border-border bg-card p-5 lg:col-span-1">
//           <h2 className="font-semibold text-foreground">
//             Contact information
//           </h2>

//           <div className="mt-5 space-y-5">
//             <DetailRow
//               icon={<Building2 className="h-4 w-4" />}
//               label="Contact person"
//               value={supplier.contactPerson}
//             />

//             <DetailRow
//               icon={<Phone className="h-4 w-4" />}
//               label="Phone"
//               value={supplier.phone}
//             />

//             <DetailRow
//               icon={<Mail className="h-4 w-4" />}
//               label="Email"
//               value={supplier.email || "Not provided"}
//             />

//             <DetailRow
//               icon={<MapPin className="h-4 w-4" />}
//               label="Location"
//               value={[supplier.address, supplier.city, supplier.country]
//                 .filter(Boolean)
//                 .join(", ")}
//             />

//             <DetailRow
//               icon={<CalendarDays className="h-4 w-4" />}
//               label="Last purchase"
//               value={formatDate(supplier.lastPurchaseAt)}
//             />
//           </div>

//           {supplier.notes && (
//             <div className="mt-6 border-t border-border pt-5">
//               <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
//                 Notes
//               </p>
//               <p className="mt-2 text-sm leading-6 text-foreground">
//                 {supplier.notes}
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Purchase history placeholder */}
//         <div className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="font-semibold text-foreground">
//                 Purchase history
//               </h2>
//               <p className="mt-1 text-sm text-muted-foreground">
//                 Orders and transactions from this supplier.
//               </p>
//             </div>
//           </div>

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="rounded-full bg-muted p-4">
//               <ShoppingBag className="h-7 w-7 text-muted-foreground" />
//             </div>

//             <h3 className="mt-4 font-medium text-foreground">
//               No purchase records yet
//             </h3>

//             <p className="mt-1 max-w-sm text-sm text-muted-foreground">
//               Once you create purchase orders and receive goods, their history
//               will appear here.
//             </p>

//             <button
//               onClick={() => router.push("/purchases")}
//               className="mt-4 text-sm font-medium text-primary hover:underline"
//             >
//               Go to purchases
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Edit dialog */}
//       {isEditing && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//           <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-border bg-card shadow-xl">
//             <div className="flex items-center justify-between border-b border-border p-5">
//               <div>
//                 <h2 className="font-semibold text-foreground">
//                   Edit supplier
//                 </h2>
//                 <p className="mt-1 text-sm text-muted-foreground">
//                   Update supplier contact information.
//                 </p>
//               </div>

//               <button
//                 onClick={() => {
//                   setIsEditing(false);
//                   setError("");
//                 }}
//                 className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
//                 aria-label="Close dialog"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="space-y-4 p-5">
//               {(
//                 [
//                   ["name", "Supplier name"],
//                   ["contactPerson", "Contact person"],
//                   ["phone", "Phone"],
//                   ["email", "Email"],
//                   ["city", "City"],
//                   ["address", "Address"],
//                 ] as const
//               ).map(([key, label]) => (
//                 <div key={key} className="space-y-1.5">
//                   <label className="text-sm font-medium text-foreground">
//                     {label}
//                     {["name", "contactPerson", "phone"].includes(key) && " *"}
//                   </label>

//                   <input
//                     required={["name", "contactPerson", "phone"].includes(key)}
//                     type={key === "email" ? "email" : "text"}
//                     value={form[key]}
//                     onChange={(event) =>
//                       setForm({ ...form, [key]: event.target.value })
//                     }
//                     className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
//                   />
//                 </div>
//               ))}

//               <div className="space-y-1.5">
//                 <label className="text-sm font-medium text-foreground">
//                   Notes
//                 </label>
//                 <textarea
//                   rows={3}
//                   value={form.notes}
//                   onChange={(event) =>
//                     setForm({ ...form, notes: event.target.value })
//                   }
//                   className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
//                 />
//               </div>

//               {error && (
//                 <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
//                   {error}
//                 </p>
//               )}

//               <div className="flex justify-end gap-3 border-t border-border pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setIsEditing(false);
//                     setError("");
//                   }}
//                   className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"
//                 >
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
//                 >
//                   Save changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function SummaryCard({
//   title,
//   value,
//   icon,
// }: {
//   title: string;
//   value: string;
//   icon: React.ReactNode;
// }) {
//   return (
//     <div className="rounded-xl border border-border bg-card p-5">
//       <div className="flex items-center justify-between">
//         <p className="text-sm font-medium text-muted-foreground">{title}</p>
//         <div className="rounded-lg bg-muted p-2 text-muted-foreground">
//           {icon}
//         </div>
//       </div>

//       <p className="mt-4 text-2xl font-semibold text-foreground">{value}</p>
//     </div>
//   );
// }

// function DetailRow({
//   icon,
//   label,
//   value,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   value: string;
// }) {
//   return (
//     <div className="flex gap-3">
//       <div className="mt-0.5 text-muted-foreground">{icon}</div>
//       <div className="min-w-0">
//         <p className="text-xs text-muted-foreground">{label}</p>
//         <p className="mt-1 break-words text-sm font-medium text-foreground">
//           {value}
//         </p>
//       </div>
//     </div>
//   );
// }

import React from 'react'

const page = () => {
  return (
    <div>error params</div>
  )
}

export default page