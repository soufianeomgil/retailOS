
"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Phone,
  Mail,
  ShoppingBag,
  Wallet,
  CalendarDays,
  FileText,
  MessageCircle,
  Pencil,
} from "lucide-react";

import {
  initialCustomers,
  type Customer,
} from "@/lib/mock-data/customers";
import {
  initialCustomerOrders,
  type CustomerOrder,
} from "@/lib/mock-data/customer-orders";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const formatMoney = (cents: number) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(cents / 100);

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-MA", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

const formatShortDate = (value: string) =>
  new Intl.DateTimeFormat("en-MA", {
    dateStyle: "medium",
  }).format(new Date(value));

function getStatusLabel(status: CustomerOrder["status"]) {
  switch (status) {
    case "COMPLETED":
      return "Completed";
    case "PARTIALLY_REFUNDED":
      return "Partially refunded";
    case "REFUNDED":
      return "Refunded";
  }
}

function normalizePhone(phone: string) {
  return phone.replace(/\D/g, "");
}

export default function CustomerProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="h-40 animate-pulse rounded bg-muted" />
        </div>
      }
    >
      <CustomerProfileContent />
    </Suspense>
  );
}

function CustomerProfileContent() {
  const params = useParams<{ customerId: string }>();
  const customerId = params.customerId;

  const [customer, setCustomer] = useState<Customer | undefined>(
    () => initialCustomers.find((item) => item.id === customerId)
  );

  const [notes, setNotes] = useState(customer?.notes ?? "");
  const [notesSaved, setNotesSaved] = useState(false);
  const [search, setSearch] = useState("");

  // Edit customer dialog state
  const [editOpen, setEditOpen] = useState(false);
  const [editError, setEditError] = useState("");

  const [editForm, setEditForm] = useState({
    name: customer?.name ?? "",
    phone: customer?.phone ?? "",
    email: customer?.email ?? "",
    notes: customer?.notes ?? "",
  });

  const orders = useMemo(
    () =>
      initialCustomerOrders
        .filter((order) => order.customerId === customerId)
        .sort(
          (a, b) =>
            new Date(b.date).getTime() -
            new Date(a.date).getTime()
        ),
    [customerId]
  );

  if (!customer) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-bold">
          Customer not found
        </h1>

        <p className="text-sm text-muted-foreground">
          This customer may have been removed or the link is incorrect.
        </p>

        <Link href="/customers">
          <Button variant="outline">
            Back to customers
          </Button>
        </Link>
      </div>
    );
  }

  const netSpent =
    customer.totalSpentCents - customer.totalRefundedCents;

  const averageOrderValue =
    customer.totalOrders > 0
      ? Math.round(netSpent / customer.totalOrders)
      : 0;

  const totalItems = orders.reduce(
    (sum, order) =>
      sum +
      order.items.reduce(
        (itemSum, item) => itemSum + item.quantity,
        0
      ),
    0
  );

  const filteredOrders = orders.filter((order) => {
    const query = search.trim().toLowerCase();

    return (
      order.orderNumber.toLowerCase().includes(query) ||
      order.items.some(
        (item) =>
          item.productName.toLowerCase().includes(query) ||
          item.sku.toLowerCase().includes(query)
      )
    );
  });

  const refundedOrders = orders.filter(
    (order) =>
      order.status === "REFUNDED" ||
      order.status === "PARTIALLY_REFUNDED"
  );

  function saveNotes() {
    // Local prototype only. Database persistence comes later.
    setCustomer((current) =>
      current ? { ...current, notes } : current
    );

    setNotesSaved(true);
  }

  function openEditDialog() {
    setEditForm({
      name: customer?.name ?? "",
      phone: customer?.phone ?? "",
      email: customer?.email ?? "",
      notes: customer?.notes ?? "",
    });

    setEditError("");
    setEditOpen(true);
  }

  function handleUpdateCustomer() {
    const name = editForm.name.trim();
    const phone = editForm.phone.trim();
    const email = editForm.email.trim();
    const normalizedPhone = normalizePhone(phone);

    if (!name || !phone) {
      setEditError(
        "Name and phone number are required."
      );
      return;
    }

    if (normalizedPhone.length < 8) {
      setEditError(
        "Please enter a valid phone number."
      );
      return;
    }

    const duplicatePhone = initialCustomers.some(
      (item) =>
        item.id !== customer?.id &&
        normalizePhone(item.phone) === normalizedPhone
    );

    if (duplicatePhone) {
      setEditError(
        "This phone number already belongs to another customer."
      );
      return;
    }
   // eslint-disable-next-line @typescript-eslint/ban-ts-comment
   // @ts-expect-error
    const updatedCustomer: Customer = {
      ...customer,
      name,
      phone,
      email: email || undefined,
      notes: editForm.notes.trim() || undefined,
    };

    setCustomer(updatedCustomer);
    setNotes(updatedCustomer.notes ?? "");
    setNotesSaved(true);

    setEditOpen(false);
    setEditError("");
  }

  return (
    <div className="space-y-6">
      {/* Back navigation */}
      <Link
        href="/customers"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to customers
      </Link>

      {/* Customer identity */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-muted text-xl font-semibold">
            {customer.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">
                {customer.name}
              </h1>

              <Badge
                variant={
                  customer.totalOrders > 1
                    ? "secondary"
                    : "outline"
                }
              >
                {customer.totalOrders > 1
                  ? "Returning customer"
                  : "New customer"}
              </Badge>
            </div>

            <div className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:gap-4">
              <span className="flex items-center gap-2">
                <Phone className="size-3.5" />
                {customer.phone}
              </span>

              {customer.email && (
                <span className="flex items-center gap-2">
                  <Mail className="size-3.5" />
                  {customer.email}
                </span>
              )}
            </div>

            <p className="mt-2 text-xs text-muted-foreground">
              Customer since {formatShortDate(customer.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={openEditDialog}
          >
            <Pencil className="mr-2 size-4" />
            Edit customer
          </Button>

          <Button variant="outline" >
            <a href={`tel:${customer.phone}`}>
              <Phone className="mr-2 size-4" />
              Call
            </a>
          </Button>

          <Button variant="outline" >
            <a
              href={`https://wa.me/${customer.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="mr-2 size-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      </div>

      {/* Customer KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Lifetime net spending"
          value={formatMoney(netSpent)}
          description="After recorded refunds"
          icon={<Wallet className="size-5" />}
        />

        <MetricCard
          title="Total purchases"
          value={customer.totalOrders.toString()}
          description="Completed sale count"
          icon={<ShoppingBag className="size-5" />}
        />

        <MetricCard
          title="Average order value"
          value={formatMoney(averageOrderValue)}
          description="Net spending ÷ purchases"
          icon={<FileText className="size-5" />}
        />

        <MetricCard
          title="Last purchase"
          value={
            customer.lastPurchaseAt
              ? formatShortDate(customer.lastPurchaseAt)
              : "—"
          }
          description="Most recent recorded sale"
          icon={<CalendarDays className="size-5" />}
        />
      </div>

      {/* Main content */}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          {/* Purchase history */}
          <Card className="shadow-none">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Purchase history</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">
                  {orders.length} sample transactions shown
                </p>
              </div>

              <div className="w-full sm:max-w-xs">
                <Input
                  placeholder="Search order or product..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-lg border p-4"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <p className="font-semibold">
                          {order.orderNumber}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {formatDate(order.date)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={
                            order.status === "COMPLETED"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {getStatusLabel(order.status)}
                        </Badge>

                        <span className="font-semibold">
                          {formatMoney(order.totalCents)}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3">
                      {order.items.map((item, index) => (
                        <div
                          key={`${order.id}-${index}`}
                          className="flex justify-between gap-3 text-sm"
                        >
                          <div>
                            <p className="font-medium">
                              {item.productName}
                            </p>

                            <p className="text-xs text-muted-foreground">
                              {item.variantName} · {item.sku} · Qty{" "}
                              {item.quantity}
                            </p>
                          </div>

                          <span className="shrink-0 text-muted-foreground">
                            {formatMoney(
                              item.unitPriceCents * item.quantity
                            )}
                          </span>
                        </div>
                      ))}
                    </div>

                    {order.refundedCents > 0 && (
                      <div className="mt-3 flex justify-between border-t pt-3 text-sm">
                        <span className="text-muted-foreground">
                          Refunded
                        </span>

                        <span className="font-medium text-destructive">
                          -{formatMoney(order.refundedCents)}
                        </span>
                      </div>
                    )}

                    <div className="mt-3 flex justify-between border-t pt-3 text-xs text-muted-foreground">
                      <span>Payment: Cash</span>

                      <span>
                        {order.items.reduce(
                          (sum, item) => sum + item.quantity,
                          0
                        )}{" "}
                        item(s)
                      </span>
                    </div>
                  </div>
                ))}

                {filteredOrders.length === 0 && (
                  <p className="py-10 text-center text-sm text-muted-foreground">
                    No matching purchase history found.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Returns */}
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle>Returns & refunds</CardTitle>
              <p className="text-sm text-muted-foreground">
                Transactions with recorded refunds.
              </p>
            </CardHeader>

            <CardContent>
              {refundedOrders.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">
                  No recorded returns or refunds.
                </p>
              ) : (
                <div className="space-y-3">
                  {refundedOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-col justify-between gap-2 rounded-lg border p-3 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-medium">
                          {order.orderNumber}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {formatShortDate(order.date)}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="font-semibold text-destructive">
                          {formatMoney(order.refundedCents)}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          Refunded
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle>Customer information</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">
                  Full name
                </p>
                <p className="mt-1 font-medium">
                  {customer.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Phone
                </p>
                <p className="mt-1 font-medium">
                  {customer.phone}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Email
                </p>
                <p className="mt-1 font-medium">
                  {customer.email || "Not provided"}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Total items in displayed history
                </p>
                <p className="mt-1 font-medium">
                  {totalItems}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Total refunds (customer record)
                </p>
                <p className="mt-1 font-medium">
                  {formatMoney(customer.totalRefundedCents)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="size-4" />
                Customer notes
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <textarea
                value={notes}
                onChange={(event) => {
                  setNotes(event.target.value);
                  setNotesSaved(false);
                }}
                rows={6}
                placeholder="Add useful information about this customer..."
                className="w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />

              <Button
                className="w-full"
                onClick={saveNotes}
                disabled={notesSaved}
              >
                <Pencil className="mr-2 size-4" />
                {notesSaved ? "Saved locally" : "Save notes"}
              </Button>

              <p className="text-xs text-muted-foreground">
                Notes are stored locally in this prototype and will not
                survive a page refresh yet.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Customer Dialog */}
      <Dialog
        open={editOpen}
        onOpenChange={setEditOpen}
      >
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit customer</DialogTitle>
            <DialogDescription>
              Update this customer&apos;s contact information and notes.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="edit-customer-name">
                Full name *
              </Label>

              <Input
                id="edit-customer-name"
                value={editForm.name}
                onChange={(event) =>
                  setEditForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                placeholder="Customer name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-customer-phone">
                Phone number *
              </Label>

              <Input
                id="edit-customer-phone"
                type="tel"
                value={editForm.phone}
                onChange={(event) =>
                  setEditForm((current) => ({
                    ...current,
                    phone: event.target.value,
                  }))
                }
                placeholder="+212 600 000 000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-customer-email">
                Email address
              </Label>

              <Input
                id="edit-customer-email"
                type="email"
                value={editForm.email}
                onChange={(event) =>
                  setEditForm((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                placeholder="customer@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-customer-notes">
                Customer notes
              </Label>

              <Textarea
                id="edit-customer-notes"
                value={editForm.notes}
                onChange={(event) =>
                  setEditForm((current) => ({
                    ...current,
                    notes: event.target.value,
                  }))
                }
                placeholder="Add useful information about this customer..."
                rows={4}
              />
            </div>

            {editError && (
              <p
                className="text-sm text-destructive"
                role="alert"
              >
                {editError}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditOpen(false)}
            >
              Cancel
            </Button>

            <Button
              type="button"
              onClick={handleUpdateCustomer}
            >
              Save changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function MetricCard({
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
    <Card className="shadow-none">
      <CardContent className="p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <div className="rounded-lg bg-muted p-2">
            {icon}
          </div>
        </div>

        <p className="mt-3 text-xl font-bold">
          {value}
        </p>

        <p className="mt-1 text-xs text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
