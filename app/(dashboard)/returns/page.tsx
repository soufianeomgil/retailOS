
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  RotateCcw,
  Wallet,
  PackageCheck,
  ReceiptText,
  ArrowUpRight,
} from "lucide-react";

import {
  initialReturns,
  type CustomerReturn,
  type ReturnStatus,
} from "@/lib/mock-data/returns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type StatusFilter = "ALL" | ReturnStatus;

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

function getStatusLabel(status: ReturnStatus) {
  switch (status) {
    case "COMPLETED":
      return "Completed";
    case "PENDING":
      return "Pending";
    case "REJECTED":
      return "Rejected";
  }
}

function getStatusVariant(
  status: ReturnStatus
): "secondary" | "outline" | "destructive" {
  switch (status) {
    case "COMPLETED":
      return "secondary";
    case "PENDING":
      return "outline";
    case "REJECTED":
      return "destructive";
  }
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
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="rounded-lg bg-muted p-2">{icon}</div>
        </div>

        <p className="mt-3 text-xl font-bold">{value}</p>

        <p className="mt-1 text-xs text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

function getReturnedQuantity(returnRecord: CustomerReturn) {
  return returnRecord.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
}

export default function ReturnsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("ALL");

  const completedReturns = initialReturns.filter(
    (item) => item.status === "COMPLETED"
  );

  const totalRefunded = completedReturns.reduce(
    (sum, item) => sum + item.refundAmountCents,
    0
  );

  const restockedQuantity = completedReturns.reduce(
    (sum, record) =>
      sum +
      record.items
        .filter((item) => item.restockStatus === "RESTOCKED")
        .reduce((itemSum, item) => itemSum + item.quantity, 0),
    0
  );

 const filteredReturns = useMemo(() => {
  const query = search.trim().toLowerCase();

  return initialReturns
    .filter((record) => {
      const matchesSearch =
        !query ||
        record.returnNumber.toLowerCase().includes(query) ||
        record.saleNumber.toLowerCase().includes(query) ||
        record.customerName.toLowerCase().includes(query) ||
        record.items.some(
          (item) =>
            item.productName.toLowerCase().includes(query) ||
            item.sku.toLowerCase().includes(query)
        );

      const matchesStatus =
        statusFilter === "ALL" ||
        record.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort(
      (a, b) =>
        new Date(b.date).getTime() -
        new Date(a.date).getTime()
    );
}, [initialReturns, search, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Returns
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Track returned products, refunds and restocking.
          </p>
        </div>

        <Button >
          <Link href="/sales">
            <RotateCcw className="mr-2 size-4" />
            Find a sale
          </Link>
        </Button>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total returns"
          value={initialReturns.length.toString()}
          description="Recorded return requests"
          icon={<RotateCcw className="size-5" />}
        />

        <MetricCard
          title="Refunded amount"
          value={formatMoney(totalRefunded)}
          description="Completed refunds only"
          icon={<Wallet className="size-5" />}
        />

        <MetricCard
          title="Restocked items"
          value={restockedQuantity.toString()}
          description="Units marked sellable again"
          icon={<PackageCheck className="size-5" />}
        />

        <MetricCard
          title="Pending returns"
          value={initialReturns
            .filter((item) => item.status === "PENDING")
            .length.toString()}
          description="Awaiting a decision"
          icon={<ReceiptText className="size-5" />}
        />
      </div>

      {/* Returns table */}
      <Card className="shadow-none">
        <CardHeader className="space-y-4">
          <div>
            <CardTitle>All returns</CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              {filteredReturns.length} of {initialReturns.length} sample returns
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                placeholder="Search return, sale, customer, product or SKU..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="pl-9"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
              aria-label="Filter returns by status"
              className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="ALL">All statuses</option>
              <option value="COMPLETED">Completed</option>
              <option value="PENDING">Pending</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="px-3 py-3 font-medium">
                    Return
                  </th>
                  <th className="px-3 py-3 font-medium">
                    Original sale
                  </th>
                  <th className="px-3 py-3 font-medium">
                    Customer
                  </th>
                  <th className="px-3 py-3 font-medium">
                    Date
                  </th>
                  <th className="px-3 py-3 font-medium">
                    Items
                  </th>
                  <th className="px-3 py-3 font-medium">
                    Status
                  </th>
                  <th className="px-3 py-3 text-right font-medium">
                    Refund
                  </th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>

              <tbody>
                {filteredReturns.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b last:border-0 hover:bg-muted/40"
                  >
                    <td className="px-3 py-4 font-medium">
                      {record.returnNumber}
                    </td>

                    <td className="px-3 py-4">
                      <Link
                        href={`/sales/${record.saleId}`}
                        className="hover:underline"
                      >
                        {record.saleNumber}
                      </Link>
                    </td>

                    <td className="px-3 py-4">
                      {record.customerId ? (
                        <Link
                          href={`/customers/${record.customerId}`}
                          className="hover:underline"
                        >
                          {record.customerName}
                        </Link>
                      ) : (
                        <span className="text-muted-foreground">
                          {record.customerName}
                        </span>
                      )}
                    </td>

                    <td className="px-3 py-4 text-muted-foreground">
                      {formatDate(record.date)}
                    </td>

                    <td className="px-3 py-4">
                      {getReturnedQuantity(record)}
                    </td>

                    <td className="px-3 py-4">
                      <Badge variant={getStatusVariant(record.status)}>
                        {getStatusLabel(record.status)}
                      </Badge>
                    </td>

                    <td className="px-3 py-4 text-right font-semibold">
                      {formatMoney(record.refundAmountCents)}
                    </td>

                    <td className="px-3 py-4 text-right">
                      <Button
                        size="icon"
                        variant="ghost"
                       
                      >
                        <Link
                          href={`/returns/${record.id}`}
                          aria-label={`View ${record.returnNumber}`}
                        >
                          <ArrowUpRight className="size-4" />
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredReturns.length === 0 && (
            <div className="py-12 text-center">
              <RotateCcw className="mx-auto size-8 text-muted-foreground" />

              <p className="mt-3 font-medium">
                No returns found
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Try changing your search or status filter.
              </p>

              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("ALL");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        Prototype data only. Refund and restock figures are calculated
        from the sample return records.
      </p>
    </div>
  );
}
