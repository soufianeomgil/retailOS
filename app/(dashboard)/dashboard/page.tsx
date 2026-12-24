
"use client"

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ShoppingBag,
  Banknote,
  Users,
  TrendingUp,
  Package,
  AlertTriangle,
  ArrowRight,
  Clock,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
  dashboardStats,
  revenueData,
  recentSales,
  lowStockProducts,
  topProducts,
} from "@/lib/mock-data/dashboard";

const statIcons = [
  Banknote,
  ShoppingBag,
  TrendingUp,
  Users,
];

function RevenueChart() {
  const weeklyTotal = revenueData.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  return (
    <div className="space-y-5">
      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={revenueData}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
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
              vertical={false}
              stroke="var(--border)"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 12,
                fill: "var(--muted-foreground)",
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              width={65}
              tick={{
                fontSize: 12,
                fill: "var(--muted-foreground)",
              }}
              tickFormatter={(value) =>
                Number(value).toLocaleString()
              }
            />

            <Tooltip
              formatter={(value) => [
                `${Number(value).toLocaleString("fr-MA")} MAD`,
                "Revenue",
              ]}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid var(--border)",
                backgroundColor: "var(--card)",
                color: "var(--card-foreground)",
              }}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="var(--chart-1)"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between border-t pt-4">
        <div>
          <p className="text-sm text-muted-foreground">
            Total this week
          </p>

          <p className="text-xl font-bold">
            {weeklyTotal.toLocaleString("fr-MA")} MAD
          </p>
        </div>

        <Badge variant="secondary" className="gap-1">
          <ArrowUpRight className="size-3" />
          12.5%
        </Badge>
      </div>
    </div>
  );
}

function TopProductsChart() {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={topProducts}
          layout="vertical"
          margin={{
            top: 0,
            right: 15,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid
            horizontal={false}
            stroke="var(--border)"
            strokeDasharray="3 3"
          />

          <XAxis
            type="number"
            axisLine={false}
            tickLine={false}
            tick={{
              fontSize: 11,
              fill: "var(--muted-foreground)",
            }}
            allowDecimals={false}
          />

          <YAxis
            type="category"
            dataKey="name"
            width={115}
            axisLine={false}
            tickLine={false}
            tick={{
              fontSize: 11,
              fill: "var(--muted-foreground)",
            }}
          />

          <Tooltip
            formatter={(value) => [
              `${Number(value).toLocaleString("fr-MA")} units`,
              "Units sold",
            ]}
            contentStyle={{
              borderRadius: "10px",
              border: "1px solid var(--border)",
              backgroundColor: "var(--card)",
              color: "var(--card-foreground)",
            }}
          />

          <Bar
            dataKey="units"
            name="units"
            fill="var(--chart-2)"
            radius={[0, 5, 5, 0]}
            barSize={22}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function DashboardPage() {

 const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const updateDate = () => {
      const formattedDate = new Intl.DateTimeFormat("en", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Africa/Casablanca",
      }).format(new Date());

      setCurrentDate(formattedDate);
    };

    updateDate();
  }, []);
  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Dashboard
          </h1>

          <p className="text-sm text-muted-foreground">
            Here&apos;s what&apos;s happening with your store today.
          </p>
        </div>

        <div className="text-sm text-muted-foreground">
          {currentDate}
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat, index) => {
          const Icon = statIcons[index];

          return (
            <Card key={stat.title} className="shadow-none">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>

                  <div className="rounded-lg bg-muted p-2">
                    <Icon className="size-4 text-muted-foreground" />
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-2xl font-bold tracking-tight">
                    {stat.value}
                  </p>
                </div>

                <div className="mt-2 flex items-center gap-1 text-xs">
                  <span className="flex items-center font-medium text-emerald-600">
                    <ArrowUpRight className="size-3" />
                    {stat.change}
                  </span>

                  <span className="text-muted-foreground">
                    {stat.description}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Revenue and top products */}
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Revenue overview</CardTitle>
              <CardDescription>
                Your store&apos;s revenue over the last 7 days.
              </CardDescription>
            </div>

            <Badge variant="outline">This week</Badge>
          </CardHeader>

          <CardContent>
            <RevenueChart />
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Best-selling products</CardTitle>
            <CardDescription>
              Your top performers this month.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <TopProductsChart />
          </CardContent>
        </Card>
      </div>

      {/* Recent sales and low stock */}
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent sales</CardTitle>
              <CardDescription>
                The latest transactions in your store.
              </CardDescription>
            </div>

            <Link
              href="/sales"
              className="flex items-center gap-1 text-sm font-medium hover:underline"
            >
              View all
              <ArrowRight className="size-4" />
            </Link>
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="pb-3 font-medium">Sale</th>
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 text-right font-medium">
                      Amount
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {recentSales.map((sale) => (
                    <tr
                      key={sale.id}
                      className="border-b last:border-0"
                    >
                      <td className="py-4 font-medium">
                        {sale.id}
                      </td>

                      <td className="py-4">
                        {sale.customer}
                      </td>

                      <td className="py-4 text-muted-foreground">
                        {sale.date}
                      </td>

                      <td className="py-4 text-right font-semibold">
                        {sale.amount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Low stock alerts</CardTitle>
              <CardDescription>
                Products that need restocking.
              </CardDescription>
            </div>

            <AlertTriangle className="size-5 text-amber-500" />
          </CardHeader>

          <CardContent className="space-y-5">
            {lowStockProducts.map((product) => (
              <div
                key={product.sku}
                className="flex items-center gap-3"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <Package className="size-4 text-muted-foreground" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {product.name}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {product.sku}
                  </p>
                </div>

                <Badge variant="destructive">
                  {product.stock} left
                </Badge>
              </div>
            ))}

            <Link
              href="/inventory"
              className="flex items-center gap-1 pt-2 text-sm font-medium hover:underline"
            >
              Manage inventory
              <ArrowRight className="size-4" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Footer information */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="size-3" />
        Dashboard data is currently illustrative mock data.
      </div>
    </div>
  );
}
