
"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Users,
  UserPlus,
  ShoppingBag,
  Wallet,
  ArrowUpRight,
  Phone,
  Mail,
} from "lucide-react";

import {
  initialCustomers,
  type Customer,
} from "@/lib/mock-data/customers";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type CustomerFilter = "ALL" | "RETURNING" | "NEW";

const formatMoney = (cents: number) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(cents / 100);

const formatDate = (date?: string) => {
  if (!date) return "No purchases yet";

  return new Intl.DateTimeFormat("en-MA", {
    dateStyle: "medium",
  }).format(new Date(date));
};

export default function CustomersPage() {
  const [customers, setCustomers] =
    useState<Customer[]>(initialCustomers);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<CustomerFilter>("ALL");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });

  const totalCustomers = customers.length;

  const totalNetSpent = customers.reduce(
    (sum, customer) =>
      sum +
      customer.totalSpentCents -
      customer.totalRefundedCents,
    0
  );

  const returningCustomers = customers.filter(
    (customer) => customer.totalOrders > 1
  ).length;

  const newCustomers = customers.filter(
    (customer) => customer.totalOrders <= 1
  ).length;

  const filteredCustomers = useMemo(() => {
    return customers
      .filter((customer) => {
        const query = search.trim().toLowerCase();

        const matchesSearch =
          customer.name.toLowerCase().includes(query) ||
          customer.phone.toLowerCase().includes(query) ||
          (customer.email?.toLowerCase().includes(query) ?? false);

        const matchesFilter =
          filter === "ALL" ||
          (filter === "RETURNING" && customer.totalOrders > 1) ||
          (filter === "NEW" && customer.totalOrders <= 1);

        return matchesSearch && matchesFilter;
      })
      .sort(
        (a, b) =>
          new Date(b.lastPurchaseAt ?? b.createdAt).getTime() -
          new Date(a.lastPurchaseAt ?? a.createdAt).getTime()
      );
  }, [customers, search, filter]);

  function handleCreateCustomer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const normalizedPhone = form.phone.trim().replace(/\s+/g, "");

    if (!form.name.trim() || !normalizedPhone) {
      setError("Customer name and phone number are required.");
      return;
    }

    const phoneExists = customers.some(
      (customer) =>
        customer.phone.replace(/\s+/g, "") === normalizedPhone
    );

    if (phoneExists) {
      setError("A customer with this phone number already exists.");
      return;
    }

    const newCustomer: Customer = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      phone: normalizedPhone,
      email: form.email.trim() || undefined,
      notes: form.notes.trim() || undefined,
      createdAt: new Date().toISOString(),
      totalOrders: 0,
      totalSpentCents: 0,
      totalRefundedCents: 0,
    };

    setCustomers((current) => [newCustomer, ...current]);

    setForm({
      name: "",
      phone: "",
      email: "",
      notes: "",
    });

    setDialogOpen(false);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Customers
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage customer relationships and purchase history.
          </p>
        </div>

        <Dialog
          open={dialogOpen}
          onOpenChange={(open) => {
            setDialogOpen(open);
            if (open) setError("");
          }}
        >
          <DialogTrigger
  render={
    <Button className="gap-2">
      <Plus className="size-4" />
      Add customer
    </Button>
  }
/>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add a new customer</DialogTitle>
              <DialogDescription>
                Register a customer so you can track their purchases.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleCreateCustomer} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="customer-name" className="text-sm font-medium">
                  Full name *
                </label>
                <Input
                  id="customer-name"
                  placeholder="Customer name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="customer-phone" className="text-sm font-medium">
                  Phone number *
                </label>
                <Input
                  id="customer-phone"
                  type="tel"
                  placeholder="+212 6XX XXX XXX"
                  value={form.phone}
                  onChange={(event) =>
                    setForm({ ...form, phone: event.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="customer-email" className="text-sm font-medium">
                  Email (optional)
                </label>
                <Input
                  id="customer-email"
                  type="email"
                  placeholder="customer@example.com"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="customer-notes" className="text-sm font-medium">
                  Notes (optional)
                </label>
                <textarea
                  id="customer-notes"
                  placeholder="Useful customer information..."
                  value={form.notes}
                  onChange={(event) =>
                    setForm({ ...form, notes: event.target.value })
                  }
                  rows={3}
                  className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Create customer</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total customers"
          value={totalCustomers.toString()}
          icon={<Users className="size-5" />}
        />

        <SummaryCard
          title="New customers"
          value={newCustomers.toString()}
          icon={<UserPlus className="size-5" />}
        />

        <SummaryCard
          title="Returning customers"
          value={returningCustomers.toString()}
          icon={<ShoppingBag className="size-5" />}
        />

        <SummaryCard
          title="Net customer spending"
          value={formatMoney(totalNetSpent)}
          icon={<Wallet className="size-5" />}
        />
      </div>

      {/* Customer directory */}
      <Card className="shadow-none">
        <CardContent className="space-y-5 p-5">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-semibold">Customer directory</h2>
              <p className="text-sm text-muted-foreground">
                Search and manage your customers.
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search name, phone or email..."
                className="pl-9"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={filter === "ALL" ? "default" : "outline"}
              onClick={() => setFilter("ALL")}
            >
              All customers
            </Button>

            <Button
              size="sm"
              variant={filter === "RETURNING" ? "default" : "outline"}
              onClick={() => setFilter("RETURNING")}
            >
              Returning
            </Button>

            <Button
              size="sm"
              variant={filter === "NEW" ? "default" : "outline"}
              onClick={() => setFilter("NEW")}
            >
              New customers
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Contact</th>
                  <th className="pb-3 font-medium">Purchases</th>
                  <th className="pb-3 font-medium">Net spent</th>
                  <th className="pb-3 font-medium">Last purchase</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => {
                  const returning = customer.totalOrders > 1;
                  const netSpent =
                    customer.totalSpentCents -
                    customer.totalRefundedCents;

                  return (
                    <tr
                      key={customer.id}
                      className="border-b last:border-0 hover:bg-muted/30"
                    >
                      <td className="py-4">
                        <Link
                          href={`/customers/${customer.id}`}
                          className="font-medium hover:underline"
                        >
                          {customer.name}
                        </Link>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Customer since{" "}
                          {formatDate(customer.createdAt)}
                        </p>
                      </td>

                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <Phone className="size-3.5 text-muted-foreground" />
                          {customer.phone}
                        </div>

                        {customer.email && (
                          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                            <Mail className="size-3.5" />
                            {customer.email}
                          </div>
                        )}
                      </td>

                      <td className="py-4">{customer.totalOrders}</td>

                      <td className="py-4 font-semibold">
                        {formatMoney(netSpent)}
                      </td>

                      <td className="py-4 text-muted-foreground">
                        {formatDate(customer.lastPurchaseAt)}
                      </td>

                      <td className="py-4">
                        <Badge variant={returning ? "secondary" : "outline"}>
                          {returning ? "Returning" : "New"}
                        </Badge>
                      </td>

                      <td className="py-4 text-right">
                        <Link
                          href={`/customers/${customer.id}`}
                          aria-label={`View ${customer.name}`}
                          className="inline-flex size-8 items-center justify-center rounded-md hover:bg-muted"
                        >
                          <ArrowUpRight className="size-4" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}

                {filteredCustomers.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-muted-foreground"
                    >
                      No customers found. Try another search or add a customer.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-muted-foreground">
            Showing {filteredCustomers.length} of {customers.length} customers.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="shadow-none">
      <CardContent className="flex items-center gap-4 p-5">
        <div className="rounded-lg bg-muted p-3">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="truncate text-xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
