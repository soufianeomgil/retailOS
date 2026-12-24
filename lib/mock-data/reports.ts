
import { initialSales } from "@/lib/mock-data/sales";
import { initialProducts } from "@/lib/mock-data/products";
import { initialInventory } from "@/lib/mock-data/inventory";
import {
  initialExpenses,
  expenseCategories,
} from "@/lib/mock-data/expenses";

export type ReportPeriod = "7D" | "30D" | "90D" | "ALL";

export type SalesTrendItem = {
  date: string;
  revenueCents: number;
  orders: number;
};

export type ProductPerformance = {
  productName: string;
  quantitySold: number;
  revenueCents: number;
};

export type ExpenseBreakdown = {
  category: string;
  amountCents: number;
};

function getDateRange(period: ReportPeriod, referenceDate: Date) {
  // Clone the supplied date to avoid mutating the original.
  const end = new Date(referenceDate.getTime());
  end.setHours(23, 59, 59, 999);

  const start = new Date(end);

  if (period === "7D") {
    start.setDate(start.getDate() - 6);
  } else if (period === "30D") {
    start.setDate(start.getDate() - 29);
  } else if (period === "90D") {
    start.setDate(start.getDate() - 89);
  } else {
    return { start: null, end };
  }

  start.setHours(0, 0, 0, 0);

  return { start, end };
}

function isWithinRange(date: string, start: Date | null, end: Date) {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return false;

  return (!start || value >= start) && value <= end;
}

export function getReportsData(
  referenceDate: Date,
  period: ReportPeriod = "30D"
) {
  const { start, end } = getDateRange(period, referenceDate);

  const sales = initialSales.filter((sale) =>
    isWithinRange(sale.date, start, end)
  );

  const expenses = initialExpenses.filter((expense) =>
    isWithinRange(expense.date, start, end)
  );

  // Refunds are deducted from revenue.
  const grossSalesCents = sales.reduce(
    (total, sale) => total + sale.totalCents,
    0
  );

  const refundsCents = sales.reduce(
    (total, sale) => total + sale.refundedCents,
    0
  );

  const netRevenueCents = grossSalesCents - refundsCents;

  const completedOrders = sales.filter(
    (sale) => sale.status !== "REFUNDED"
  ).length;

  const averageOrderValueCents =
    completedOrders > 0
      ? Math.round(netRevenueCents / completedOrders)
      : 0;

  const totalExpensesCents = expenses.reduce(
    (total, expense) => total + expense.amountCents,
    0
  );

  // Revenue trend grouped by calendar day.
  const trendMap = new Map<string, SalesTrendItem>();

  sales.forEach((sale) => {
    const date = sale.date.slice(0, 10);

    const existing = trendMap.get(date) ?? {
      date,
      revenueCents: 0,
      orders: 0,
    };

    existing.revenueCents += sale.totalCents - sale.refundedCents;
    existing.orders += sale.status !== "REFUNDED" ? 1 : 0;

    trendMap.set(date, existing);
  });

  const salesTrend = Array.from(trendMap.values()).sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  // Product performance based on sold quantities and gross item sales.
  // Product-level returns are not allocated here yet.
  const productMap = new Map<string, ProductPerformance>();

  sales.forEach((sale) => {
    sale.items.forEach((item) => {
      const existing = productMap.get(item.productName) ?? {
        productName: item.productName,
        quantitySold: 0,
        revenueCents: 0,
      };

      existing.quantitySold += item.quantity;
      existing.revenueCents += item.quantity * item.unitPriceCents;

      productMap.set(item.productName, existing);
    });
  });

  const topProducts = Array.from(productMap.values()).sort(
    (a, b) => b.quantitySold - a.quantitySold
  );

  // Expense totals grouped by category.
  const expenseMap = new Map<string, number>();

  expenses.forEach((expense) => {
    expenseMap.set(
      expense.category,
      (expenseMap.get(expense.category) ?? 0) + expense.amountCents
    );
  });

  const expenseBreakdown: ExpenseBreakdown[] = expenseCategories
    .map((category) => ({
      category: category.label,
      amountCents: expenseMap.get(category.value) ?? 0,
    }))
    .filter((category) => category.amountCents > 0)
    .sort((a, b) => b.amountCents - a.amountCents);

  // Inventory valuation uses variant-level inventory records.
  const inventoryValueCents = initialInventory.reduce(
    (total, item) => total + item.quantity * item.costPriceCents,
    0
  );

  const totalStockUnits = initialInventory.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const lowStockItems = initialInventory.filter(
    (item) => item.quantity <= item.lowStockThreshold
  );

  const activeProducts = initialProducts.filter(
    (product) => product.status === "Active"
  ).length;

  return {
    summary: {
      grossSalesCents,
      refundsCents,
      netRevenueCents,
      completedOrders,
      averageOrderValueCents,
      totalExpensesCents,
      inventoryValueCents,
      totalStockUnits,
      lowStockCount: lowStockItems.length,
      activeProducts,
    },
    salesTrend,
    topProducts,
    expenseBreakdown,
    lowStockItems,
  };
}
