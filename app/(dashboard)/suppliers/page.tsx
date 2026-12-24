
"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Building2,
  Users,
  Wallet,
  AlertCircle,
  X,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import {
  initialSuppliers,
  type Supplier,
  type SupplierStatus,
} from "@/lib/mock-data/suppliers";

type SupplierFormData = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  notes: string;
};

const emptyForm: SupplierFormData = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  notes: "",
};

function formatMAD(amountCents: number) {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(amountCents / 100);
}

function getNextSupplierId(suppliers: Supplier[]) {
  const highestNumber = suppliers.reduce((highest, supplier) => {
    const number = Number(supplier.id.replace("sup-", ""));
    return Number.isNaN(number) ? highest : Math.max(highest, number);
  }, 0);

  return `sup-${highestNumber + 1}`;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [form, setForm] = useState<SupplierFormData>(emptyForm);
  const [error, setError] = useState("");

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        supplier.name.toLowerCase().includes(searchValue) ||
        supplier.contactPerson.toLowerCase().includes(searchValue) ||
        supplier.phone.toLowerCase().includes(searchValue) ||
        supplier.city?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "ALL" || supplier.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [suppliers, search, statusFilter]);

  const totalPurchases = suppliers.reduce(
    (total, supplier) => total + supplier.totalPurchasesCents,
    0
  );

  const totalOutstanding = suppliers.reduce(
    (total, supplier) => total + supplier.outstandingBalanceCents,
    0
  );

  const activeSuppliers = suppliers.filter(
    (supplier) => supplier.status === "ACTIVE"
  ).length;

  const handleAddSupplier = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Supplier name is required.");
      return;
    }

    if (!form.contactPerson.trim()) {
      setError("Contact person is required.");
      return;
    }

    if (!form.phone.trim()) {
      setError("Phone number is required.");
      return;
    }

    const phoneExists = suppliers.some(
      (supplier) => supplier.phone.trim() === form.phone.trim()
    );

    if (phoneExists) {
      setError("A supplier with this phone number already exists.");
      return;
    }

    const newSupplier: Supplier = {
      id: getNextSupplierId(suppliers),
      name: form.name.trim(),
      contactPerson: form.contactPerson.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      address: form.address.trim() || undefined,
      city: form.city.trim() || undefined,
      country: "Morocco",
      notes: form.notes.trim() || undefined,
      status: "ACTIVE",
      totalPurchasesCents: 0,
      totalPaidCents: 0,
      outstandingBalanceCents: 0,
      createdAt: new Date().toISOString(),
    };

    setSuppliers((current) => [newSupplier, ...current]);
    setForm(emptyForm);
    setIsDialogOpen(false);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setForm(emptyForm);
    setError("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Suppliers
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your suppliers and track your purchasing relationships.
          </p>
        </div>

        <button
          onClick={() => setIsDialogOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add supplier
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total suppliers"
          value={suppliers.length.toString()}
          description="Registered suppliers"
          icon={<Building2 className="h-5 w-5" />}
        />

        <SummaryCard
          title="Active suppliers"
          value={activeSuppliers.toString()}
          description="Currently active"
          icon={<Users className="h-5 w-5" />}
        />

        <SummaryCard
          title="Total purchases"
          value={formatMAD(totalPurchases)}
          description="Across all suppliers"
          icon={<ArrowUpRight className="h-5 w-5" />}
        />

        <SummaryCard
          title="Outstanding balance"
          value={formatMAD(totalOutstanding)}
          description="Amount owed to suppliers"
          icon={<Wallet className="h-5 w-5" />}
        />
      </div>

      {/* Supplier directory */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex flex-col gap-4 border-b border-border p-4">
          <div>
            <h2 className="font-semibold text-foreground">
              Supplier directory
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your registered suppliers and their account balances.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search suppliers..."
                className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring sm:w-44"
            >
              <option value="ALL">All statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Supplier</th>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Location</th>
                <th className="px-5 py-3 font-medium">Purchases</th>
                <th className="px-5 py-3 font-medium">Outstanding</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {filteredSuppliers.map((supplier) => (
                <tr
                  key={supplier.id}
                  className="transition hover:bg-muted/30"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                        {getInitials(supplier.name)}
                      </div>

                      <div>
                       <Link
  href={`/suppliers/${supplier.id}`}
  className="font-medium text-foreground hover:text-primary"
>
  {supplier.name}
</Link>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {supplier.id.toUpperCase()}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-foreground">
                      {supplier.contactPerson}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      {supplier.phone}
                    </p>
                    {supplier.email && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        {supplier.email}
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4 text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {supplier.city || "—"}, {supplier.country}
                    </span>
                  </td>

                  <td className="px-5 py-4 font-medium tabular-nums text-foreground">
                    {formatMAD(supplier.totalPurchasesCents)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={
                        supplier.outstandingBalanceCents > 0
                          ? "font-semibold tabular-nums text-amber-600"
                          : "font-medium tabular-nums text-muted-foreground"
                      }
                    >
                      {formatMAD(supplier.outstandingBalanceCents)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={
                        supplier.status === "ACTIVE"
                          ? "inline-flex rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600"
                          : "inline-flex rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      }
                    >
                      {supplier.status === "ACTIVE" ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredSuppliers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-14 text-center">
                    <Building2 className="mx-auto h-8 w-8 text-muted-foreground/50" />
                    <p className="mt-3 font-medium text-foreground">
                      No suppliers found
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Try another search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
          Showing {filteredSuppliers.length} of {suppliers.length} suppliers
        </div>
      </div>

      {/* Add supplier dialog */}
      {isDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-border bg-card shadow-xl">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Add supplier
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Enter the supplier&apos;s contact information.
                </p>
              </div>

              <button
                type="button"
                onClick={closeDialog}
                className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddSupplier} className="space-y-4 p-5">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">
                  Supplier name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Company or supplier name"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">
                  Contact person *
                </label>
                <input
                  required
                  value={form.contactPerson}
                  onChange={(event) =>
                    setForm({ ...form, contactPerson: event.target.value })
                  }
                  placeholder="Full name"
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">
                    Phone *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(event) =>
                      setForm({ ...form, phone: event.target.value })
                    }
                    placeholder="+212..."
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm({ ...form, email: event.target.value })
                    }
                    placeholder="supplier@example.com"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">
                    City
                  </label>
                  <input
                    value={form.city}
                    onChange={(event) =>
                      setForm({ ...form, city: event.target.value })
                    }
                    placeholder="e.g. Casablanca"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">
                    Address
                  </label>
                  <input
                    value={form.address}
                    onChange={(event) =>
                      setForm({ ...form, address: event.target.value })
                    }
                    placeholder="Street and area"
                    className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">
                  Notes
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(event) =>
                    setForm({ ...form, notes: event.target.value })
                  }
                  placeholder="Additional information..."
                  className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={closeDialog}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  Save supplier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <div className="rounded-lg bg-muted p-2 text-muted-foreground">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
        {value}
      </p>

      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
