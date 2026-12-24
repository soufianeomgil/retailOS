
"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  getReportsData,
  type ReportPeriod,
} from "@/lib/mock-data/reports";

const periods: { label: string; value: ReportPeriod }[] = [
  { label: "7 days", value: "7D" },
  { label: "30 days", value: "30D" },
  { label: "90 days", value: "90D" },
  { label: "All time", value: "ALL" },
];

const chartColors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

type ReportsClientProps = {
  referenceDate: Date;
};

function formatMAD(amountCents: number) {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(amountCents / 100);
}

function formatShortDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
  }).format(new Date(`${date}T12:00:00`));
}

function MetricCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

export default function ReportsClient({
  referenceDate,
}: ReportsClientProps) {
  const [period, setPeriod] = useState<ReportPeriod>("30D");

  const data = getReportsData(referenceDate, period);
  const { summary } = data;

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Understand your business performance and make better decisions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {periods.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setPeriod(item.value)}
              className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                period === item.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main metrics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Net Revenue"
          value={formatMAD(summary.netRevenueCents)}
          description="Sales after recorded refunds"
        />
        <MetricCard
          label="Orders"
          value={summary.completedOrders.toString()}
          description="Excludes fully refunded sales"
        />
        <MetricCard
          label="Average Order Value"
          value={formatMAD(summary.averageOrderValueCents)}
          description="Net revenue per counted order"
        />
        <MetricCard
          label="Expenses"
          value={formatMAD(summary.totalExpensesCents)}
          description="Recorded expenses in this period"
        />
      </section>

      {/* Inventory metrics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Inventory Value"
          value={formatMAD(summary.inventoryValueCents)}
          description="Current stock at recorded cost"
        />
        <MetricCard
          label="Stock Units"
          value={summary.totalStockUnits.toString()}
          description="Units currently recorded"
        />
        <MetricCard
          label="Low Stock Items"
          value={summary.lowStockCount.toString()}
          description="At or below their stock threshold"
        />
        <MetricCard
          label="Active Products"
          value={summary.activeProducts.toString()}
          description="Products currently marked active"
        />
      </section>

      {/* Revenue chart */}
      <section className="rounded-xl border bg-card p-5">
        <div className="mb-6">
          <h2 className="font-semibold">Revenue Overview</h2>
          <p className="text-sm text-muted-foreground">
            Daily net revenue for the selected period
          </p>
        </div>

        <div className="h-[300px] w-full">
          {data.salesTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data.salesTrend}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="var(--chart-1)"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--chart-1)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="var(--border)"
                />

                <XAxis
                  dataKey="date"
                  tickFormatter={formatShortDate}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                />

                <YAxis
                  tickFormatter={(value) =>
                    `${Math.round(Number(value) / 100)}`
                  }
                  tickLine={false}
                  axisLine={false}
                  width={55}
                  tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                />

                <Tooltip
                  formatter={(value) => [
                    formatMAD(Number(value)),
                    "Net revenue",
                  ]}
                  labelFormatter={(label) =>
                    formatShortDate(String(label))
                  }
                />

                <Area
                  type="monotone"
                  dataKey="revenueCents"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              No sales data for this period.
            </div>
          )}
        </div>

        <p className="mt-2 text-xs text-muted-foreground">
          Chart values are displayed in MAD.
        </p>
      </section>

      {/* Product and expense charts */}
      <section className="grid gap-6 xl:grid-cols-2">
        {/* Top products */}
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-6">
            <h2 className="font-semibold">Top Selling Products</h2>
            <p className="text-sm text-muted-foreground">
              Products ranked by gross units sold
            </p>
          </div>

          <div className="h-[300px] w-full">
            {data.topProducts.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.topProducts.slice(0, 6)}
                  layout="vertical"
                  margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                    stroke="var(--border)"
                  />

                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
                  />

                  <YAxis
                    type="category"
                    dataKey="productName"
                    width={125}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  />

                  <Tooltip
                    formatter={(value) => [Number(value), "Units sold"]}
                  />

                  <Bar
                    dataKey="quantitySold"
                    fill="var(--chart-2)"
                    radius={[0, 5, 5, 0]}
                    barSize={22}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                No product sales for this period.
              </div>
            )}
          </div>

          <p className="mt-2 text-xs text-muted-foreground">
            Returned quantities are not deducted from this chart yet.
          </p>
        </div>

        {/* Expenses */}
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-6">
            <h2 className="font-semibold">Expense Breakdown</h2>
            <p className="text-sm text-muted-foreground">
              Expenses grouped by category
            </p>
          </div>

          <div className="h-[300px] w-full">
            {data.expenseBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.expenseBreakdown}
                    dataKey="amountCents"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={105}
                    paddingAngle={3}
                  >
                    {data.expenseBreakdown.map((entry, index) => (
                      <Cell
                        key={entry.category}
                        fill={chartColors[index % chartColors.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => [
                      formatMAD(Number(value)),
                      "Expense",
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                No expenses for this period.
              </div>
            )}
          </div>

          <div className="space-y-3">
            {data.expenseBreakdown.map((expense, index) => (
              <div
                key={expense.category}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        chartColors[index % chartColors.length],
                    }}
                  />
                  <span className="text-muted-foreground">
                    {expense.category}
                  </span>
                </div>

                <span className="font-medium">
                  {formatMAD(expense.amountCents)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Low stock */}
      <section className="rounded-xl border bg-card p-5">
        <div className="mb-5">
          <h2 className="font-semibold">Low Stock Overview</h2>
          <p className="text-sm text-muted-foreground">
            Inventory items that need your attention
          </p>
        </div>

        {data.lowStockItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 pr-4 font-medium">Product</th>
                  <th className="pb-3 pr-4 font-medium">Variant</th>
                  <th className="pb-3 pr-4 font-medium">SKU</th>
                  <th className="pb-3 pr-4 text-right font-medium">
                    Quantity
                  </th>
                  <th className="pb-3 text-right font-medium">
                    Threshold
                  </th>
                </tr>
              </thead>

              <tbody>
                {data.lowStockItems.map((item) => (
                  <tr key={item.id} className="border-b last:border-0">
                    <td className="py-3 pr-4 font-medium">
                      {item.productName}
                    </td>

                    <td className="py-3 pr-4 text-muted-foreground">
                      {item.variantName}
                    </td>

                    <td className="py-3 pr-4 text-muted-foreground">
                      {item.sku}
                    </td>

                    <td className="py-3 pr-4 text-right">
                      <span
                        className={
                          item.quantity === 0
                            ? "font-medium text-destructive"
                            : "font-medium text-amber-600"
                        }
                      >
                        {item.quantity}
                      </span>
                    </td>

                    <td className="py-3 text-right text-muted-foreground">
                      {item.lowStockThreshold}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-muted-foreground">
            All inventory items are above their low-stock thresholds.
          </p>
        )}
      </section>

      {/* Reporting limitations */}
      <div className="rounded-xl border border-dashed p-4">
        <p className="text-sm font-medium">About these reports</p>
        <p className="mt-1 text-sm text-muted-foreground">
          These reports currently use mock data. Revenue is calculated after
          recorded refunds. Product performance shows gross sales before
          returned quantities are deducted. Profit is not displayed yet because
          we need to store the product cost at the time of each sale to calculate
          historical profit accurately.
        </p>
      </div>
    </div>
  );
}
