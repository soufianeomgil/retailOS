
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Package,
  Barcode,
  Layers,
} from "lucide-react";

import type { ProductVariant } from "@/lib/mock-data/products";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type ProductDetailsClientProps = {
  product: {
    id: string;
    name: string;
    sku: string;
    category: string;
    status: string;
  };
  initialVariants: ProductVariant[];
};

const formatPrice = (cents: number) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(cents / 100);

export default function ProductDetailsClient({
  product,
  initialVariants,
}: ProductDetailsClientProps) {
  const productId = product.id;

  const [variants, setVariants] = useState<ProductVariant[]>(
    initialVariants
  );

  const [dialogOpen, setDialogOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    sku: "",
    barcode: "",
    costPrice: "",
    sellingPrice: "",
  });

  const totalStock = variants.reduce(
    (total, variant) => total + variant.stock,
    0
  );

  function handleCreateVariant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cost = Number(form.costPrice);
    const selling = Number(form.sellingPrice);

    if (
      !form.name.trim() ||
      !form.sku.trim() ||
      !Number.isFinite(cost) ||
      !Number.isFinite(selling) ||
      cost < 0 ||
      selling <= 0
    ) {
      return;
    }

    const normalizedSku = form.sku.trim().toUpperCase();

    const skuExists = variants.some(
      (variant) => variant.sku.toUpperCase() === normalizedSku
    );

    if (skuExists) {
      return;
    }

    const newVariant: ProductVariant = {
      id: crypto.randomUUID(),
      productId,
      name: form.name.trim(),
      sku: normalizedSku,
      barcode: form.barcode.trim() || undefined,
      costPriceCents: Math.round(cost * 100),
      sellingPriceCents: Math.round(selling * 100),
      stock: 0,
      status: "Active",
    };

    setVariants((current) => [...current, newVariant]);

    setForm({
      name: "",
      sku: "",
      barcode: "",
      costPrice: "",
      sellingPrice: "",
    });

    setDialogOpen(false);
  }

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div>
        <Link
          href="/products"
          className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to products
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight">
                {product.name}
              </h1>
              <Badge variant="secondary">{product.status}</Badge>
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              {product.sku} · {product.category}
            </p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger
              render={
                <Button className="gap-2">
                  <Plus className="size-4" />
                  Add variant
                </Button>
              }
            />

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add product variant</DialogTitle>
                <DialogDescription>
                  Create another sellable version of this product.
                  Initial stock will be zero.
                </DialogDescription>
              </DialogHeader>

              <form
                onSubmit={handleCreateVariant}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label
                    htmlFor="variant-name"
                    className="text-sm font-medium"
                  >
                    Variant name
                  </label>
                  <Input
                    id="variant-name"
                    placeholder="Black / Brown / Beige"
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="variant-sku"
                    className="text-sm font-medium"
                  >
                    SKU
                  </label>
                  <Input
                    id="variant-sku"
                    placeholder="BAG-001-BLK"
                    value={form.sku}
                    onChange={(event) =>
                      setForm({ ...form, sku: event.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="variant-barcode"
                    className="text-sm font-medium"
                  >
                    Barcode (optional)
                  </label>
                  <Input
                    id="variant-barcode"
                    placeholder="Barcode"
                    value={form.barcode}
                    onChange={(event) =>
                      setForm({ ...form, barcode: event.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label
                      htmlFor="variant-cost"
                      className="text-sm font-medium"
                    >
                      Cost price (MAD)
                    </label>
                    <Input
                      id="variant-cost"
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.costPrice}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          costPrice: event.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="variant-selling"
                      className="text-sm font-medium"
                    >
                      Selling price (MAD)
                    </label>
                    <Input
                      id="variant-selling"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={form.sellingPrice}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          sellingPrice: event.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">Create variant</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-3">
              <Layers className="size-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Variants</p>
              <p className="text-2xl font-bold">{variants.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-3">
              <Package className="size-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total stock</p>
              <p className="text-2xl font-bold">{totalStock}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-3">
              <Barcode className="size-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Category</p>
              <p className="text-lg font-semibold">{product.category}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Variants table */}
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>Product variants</CardTitle>
          <CardDescription>
            Each variant has its own SKU, prices and inventory level.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Variant</th>
                  <th className="pb-3 font-medium">SKU</th>
                  <th className="pb-3 font-medium">Barcode</th>
                  <th className="pb-3 font-medium">Cost</th>
                  <th className="pb-3 font-medium">Selling price</th>
                  <th className="pb-3 font-medium">Stock</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {variants.map((variant) => (
                  <tr
                    key={variant.id}
                    className="border-b last:border-0"
                  >
                    <td className="py-4 font-medium">
                      {variant.name}
                    </td>
                    <td className="py-4 text-muted-foreground">
                      {variant.sku}
                    </td>
                    <td className="py-4 text-muted-foreground">
                      {variant.barcode || "—"}
                    </td>
                    <td className="py-4">
                      {formatPrice(variant.costPriceCents)}
                    </td>
                    <td className="py-4 font-medium">
                      {formatPrice(variant.sellingPriceCents)}
                    </td>
                    <td className="py-4">
                      {variant.stock} units
                    </td>
                    <td className="py-4">
                      <Badge variant="secondary">
                        {variant.status}
                      </Badge>
                    </td>
                  </tr>
                ))}

                {variants.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-10 text-center text-muted-foreground"
                    >
                      No variants yet. Add your first variant to this
                      product.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        Stock quantities are read-only here. Use Inventory to record
        stock receipts, adjustments and transfers.
      </p>
    </div>
  );
}
