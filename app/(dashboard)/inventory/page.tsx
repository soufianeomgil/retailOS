
"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Search,
  Plus,
  Package,
  AlertTriangle,
  Boxes,
  ArrowDownToLine,
  ArrowUpDown,
  History,
} from "lucide-react";

import {
  initialInventory,
  initialStockMovements,
  type InventoryItem,
  type StockMovement,
} from "@/lib/mock-data/inventory";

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
} from "@/components/ui/dialog";

type Operation = "RECEIVE" | "ADJUSTMENT";
type StockFilter = "ALL" | "LOW" | "OUT" | "IN_STOCK";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-MA", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

export default function InventoryPage() {
  const [inventory, setInventory] =
    useState<InventoryItem[]>(initialInventory);

  const [movements, setMovements] =
    useState<StockMovement[]>(initialStockMovements);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [stockFilter, setStockFilter] =
    useState<StockFilter>("ALL");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [operation, setOperation] = useState<Operation>("RECEIVE");

  const [form, setForm] = useState({
    inventoryItemId: "",
    quantity: "",
    reason: "",
    reference: "",
  });

  const totalUnits = inventory.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const lowStockCount = inventory.filter(
    (item) =>
      item.quantity > 0 &&
      item.quantity <= item.lowStockThreshold
  ).length;

  const outOfStockCount = inventory.filter(
    (item) => item.quantity === 0
  ).length;

  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.productName.toLowerCase().includes(query) ||
        item.variantName.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query);

      const matchesCategory =
        category === "ALL" || item.category === category;

      const matchesStock =
        stockFilter === "ALL" ||
        (stockFilter === "LOW" &&
          item.quantity > 0 &&
          item.quantity <= item.lowStockThreshold) ||
        (stockFilter === "OUT" && item.quantity === 0) ||
        (stockFilter === "IN_STOCK" &&
          item.quantity > item.lowStockThreshold);

      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [inventory, search, category, stockFilter]);

  function openOperation(type: Operation) {
    setOperation(type);
    setForm({
      inventoryItemId: inventory[0]?.id ?? "",
      quantity: "",
      reason: "",
      reference: "",
    });
    setDialogOpen(true);
  }

  function handleStockOperation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const quantity = Number(form.quantity);

    if (
      !form.inventoryItemId ||
      !Number.isSafeInteger(quantity) ||
      quantity <= 0 ||
      !form.reason.trim()
    ) {
      return;
    }

    const item = inventory.find(
      (entry) => entry.id === form.inventoryItemId
    );

    if (!item) return;

    const quantityChange =
      operation === "RECEIVE" ? quantity : -quantity;

    const nextQuantity = item.quantity + quantityChange;

    if (nextQuantity < 0) {
      return;
    }

    setInventory((current) =>
      current.map((entry) =>
        entry.id === item.id
          ? { ...entry, quantity: nextQuantity }
          : entry
      )
    );

    const movement: StockMovement = {
      id: crypto.randomUUID(),
      inventoryItemId: item.id,
      productName: item.productName,
      variantName: item.variantName,
      sku: item.sku,
      type: operation,
      quantityChange,
      reason: form.reason.trim(),
      reference: form.reference.trim() || "—",
      date: new Date().toISOString(),
    };

    setMovements((current) => [movement, ...current]);

    setDialogOpen(false);
  }

  const categories = Array.from(
    new Set(inventory.map((item) => item.category))
  );

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Inventory
          </h1>
          <p className="text-sm text-muted-foreground">
            Track stock levels and manage inventory movements.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => openOperation("ADJUSTMENT")}
          >
            <ArrowUpDown className="size-4" />
            Adjust stock
          </Button>

          <Button
            className="gap-2"
            onClick={() => openOperation("RECEIVE")}
          >
            <Plus className="size-4" />
            Receive stock
          </Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total units"
          value={totalUnits.toLocaleString()}
          icon={<Boxes className="size-5" />}
        />
        <SummaryCard
          title="Tracked variants"
          value={inventory.length.toString()}
          icon={<Package className="size-5" />}
        />
        <SummaryCard
          title="Low stock"
          value={lowStockCount.toString()}
          icon={<AlertTriangle className="size-5" />}
          warning
        />
        <SummaryCard
          title="Out of stock"
          value={outOfStockCount.toString()}
          icon={<ArrowDownToLine className="size-5" />}
          warning
        />
      </div>

      {/* Inventory table */}
      <Card className="shadow-none">
        <CardContent className="space-y-4 p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold">Stock levels</h2>
              <p className="text-sm text-muted-foreground">
                {filteredInventory.length} variants found
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search product or SKU..."
                  className="pl-9 sm:w-64"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="ALL">All categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select
                value={stockFilter}
                onChange={(event) =>
                  setStockFilter(event.target.value as StockFilter)
                }
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="ALL">All stock</option>
                <option value="LOW">Low stock</option>
                <option value="OUT">Out of stock</option>
                <option value="IN_STOCK">Healthy stock</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">SKU</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Store</th>
                  <th className="pb-3 font-medium">Quantity</th>
                  <th className="pb-3 font-medium">Alert at</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredInventory.map((item) => {
                  const isOut = item.quantity === 0;
                  const isLow =
                    !isOut &&
                    item.quantity <= item.lowStockThreshold;

                  return (
                    <tr
                      key={item.id}
                      className="border-b last:border-0 hover:bg-muted/30"
                    >
                      <td className="py-4">
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.variantName}
                        </p>
                      </td>

                      <td className="py-4 text-muted-foreground">
                        {item.sku}
                      </td>

                      <td className="py-4">{item.category}</td>
                      <td className="py-4">{item.storeName}</td>

                      <td className="py-4 font-semibold">
                        {item.quantity}
                      </td>

                      <td className="py-4 text-muted-foreground">
                        {item.lowStockThreshold}
                      </td>

                      <td className="py-4">
                        <Badge
                          variant={
                            isOut
                              ? "destructive"
                              : isLow
                                ? "outline"
                                : "secondary"
                          }
                        >
                          {isOut
                            ? "Out of stock"
                            : isLow
                              ? "Low stock"
                              : "In stock"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}

                {filteredInventory.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-muted-foreground"
                    >
                      No inventory items match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Movement history */}
      <Card className="shadow-none">
        <CardContent className="space-y-4 p-5">
          <div className="flex items-center gap-2">
            <History className="size-5" />
            <div>
              <h2 className="font-semibold">Stock movement history</h2>
              <p className="text-sm text-muted-foreground">
                A record of inventory changes.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">Movement</th>
                  <th className="pb-3 font-medium">Quantity</th>
                  <th className="pb-3 font-medium">Reason</th>
                  <th className="pb-3 font-medium">Reference</th>
                </tr>
              </thead>

              <tbody>
                {movements.map((movement) => (
                  <tr
                    key={movement.id}
                    className="border-b last:border-0"
                  >
                    <td className="py-4 text-muted-foreground">
                      {formatDate(movement.date)}
                    </td>

                    <td className="py-4">
                      <p className="font-medium">
                        {movement.productName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {movement.variantName} · {movement.sku}
                      </p>
                    </td>

                    <td className="py-4">
                      <Badge variant="outline">
                        {movement.type}
                      </Badge>
                    </td>

                    <td
                      className={`py-4 font-semibold ${
                        movement.quantityChange > 0
                          ? "text-emerald-600"
                          : "text-destructive"
                      }`}
                    >
                      {movement.quantityChange > 0 ? "+" : ""}
                      {movement.quantityChange}
                    </td>

                    <td className="py-4">{movement.reason}</td>
                    <td className="py-4 text-muted-foreground">
                      {movement.reference}
                    </td>
                  </tr>
                ))}

                {movements.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 text-center text-muted-foreground"
                    >
                      No stock movements recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Stock operation dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {operation === "RECEIVE"
                ? "Receive stock"
                : "Adjust stock"}
            </DialogTitle>

            <DialogDescription>
              {operation === "RECEIVE"
                ? "Record new units received into your store."
                : "Record a stock reduction. The quantity cannot become negative."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleStockOperation} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="inventory-item" className="text-sm font-medium">
                Product variant
              </label>

              <select
                id="inventory-item"
                value={form.inventoryItemId}
                onChange={(event) =>
                  setForm({
                    ...form,
                    inventoryItemId: event.target.value,
                  })
                }
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                required
              >
                {inventory.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.productName} — {item.variantName} ({item.sku})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="quantity" className="text-sm font-medium">
                Quantity
              </label>

              <Input
                id="quantity"
                type="number"
                min="1"
                step="1"
                placeholder="Enter quantity"
                value={form.quantity}
                onChange={(event) =>
                  setForm({ ...form, quantity: event.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="reason" className="text-sm font-medium">
                Reason
              </label>

              <Input
                id="reason"
                placeholder={
                  operation === "RECEIVE"
                    ? "Supplier delivery"
                    : "Damaged item, stock count correction..."
                }
                value={form.reason}
                onChange={(event) =>
                  setForm({ ...form, reason: event.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="reference" className="text-sm font-medium">
                Reference (optional)
              </label>

              <Input
                id="reference"
                placeholder="Purchase order or document number"
                value={form.reference}
                onChange={(event) =>
                  setForm({ ...form, reference: event.target.value })
                }
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>

              <Button type="submit">
                {operation === "RECEIVE"
                  ? "Confirm receipt"
                  : "Confirm adjustment"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
  warning = false,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  warning?: boolean;
}) {
  return (
    <Card className="shadow-none">
      <CardContent className="flex items-center gap-4 p-5">
        <div className="rounded-lg bg-muted p-3">
          <span className={warning ? "text-amber-600" : "text-foreground"}>
            {icon}
          </span>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
