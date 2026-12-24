
"use client";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import {
  Plus,
  Search,
  Package,
  MoreHorizontal,
 
} from "lucide-react";

import {
  initialProducts,
  productCategories,
  type Product,
} from "@/lib/mock-data/products";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  Card,
  CardContent,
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

const formatPrice = (priceCents: number) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 0,
  }).format(priceCents / 100);

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [status, setStatus] = useState("All statuses");
  const [dialogOpen, setDialogOpen] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    category: "Handbags",
    price: "",
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.sku.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All categories" ||
        product.category === category;

      const matchesStatus =
        status === "All statuses" ||
        product.status === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, search, category, status]);

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const activeProducts = products.filter(
    (product) => product.status === "Active"
  ).length;

  function handleCreateProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const price = Number(newProduct.price);

    if (
      !newProduct.name.trim() ||
      !newProduct.sku.trim() ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      return;
    }

    const product: Product = {
      id: crypto.randomUUID(),
      name: newProduct.name.trim(),
      sku: newProduct.sku.trim().toUpperCase(),
      category: newProduct.category,
      priceCents: Math.round(price * 100),
      stock: 0,
      variants: 1,
      status: "Active",
    };

    setProducts((current) => [product, ...current]);

    setNewProduct({
      name: "",
      sku: "",
      category: "Handbags",
      price: "",
    });

    setDialogOpen(false);
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Products
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your products, variants and catalog.
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger>
            <Button className="gap-2">
              <Plus className="size-4" />
              Add product
            </Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create a product</DialogTitle>
              <DialogDescription>
                Add a product and its first sellable variant.
                You can configure additional variants later.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="product-name" className="text-sm font-medium">
                  Product name
                </label>
                <Input
                  id="product-name"
                  placeholder="Classic Leather Handbag"
                  value={newProduct.name}
                  onChange={(event) =>
                    setNewProduct({
                      ...newProduct,
                      name: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="product-sku" className="text-sm font-medium">
                  First variant SKU
                </label>
                <Input
                  id="product-sku"
                  placeholder="BAG-001-BLK"
                  value={newProduct.sku}
                  onChange={(event) =>
                    setNewProduct({
                      ...newProduct,
                      sku: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="product-category" className="text-sm font-medium">
                  Category
                </label>
                <select
                  id="product-category"
                  value={newProduct.category}
                  onChange={(event) =>
                    setNewProduct({
                      ...newProduct,
                      category: event.target.value,
                    })
                  }
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  {productCategories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="product-price" className="text-sm font-medium">
                  Selling price (MAD)
                </label>
                <Input
                  id="product-price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="450"
                  value={newProduct.price}
                  onChange={(event) =>
                    setNewProduct({
                      ...newProduct,
                      price: event.target.value,
                    })
                  }
                  required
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
                <Button type="submit">Create product</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-3">
              <Package className="size-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Total products
              </p>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-3">
              <Package className="size-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Active products
              </p>
              <p className="text-2xl font-bold">{activeProducts}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-muted p-3">
              <Package className="size-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">
                Total units in stock
              </p>
              <p className="text-2xl font-bold">
                {totalStock.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Product list */}
      <Card className="shadow-none">
        <CardContent className="space-y-4 p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold">Product catalog</h2>
              <p className="text-sm text-muted-foreground">
                {filteredProducts.length} products found
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full pl-9 sm:w-56"
                />
              </div>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option>All categories</option>
                {productCategories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option>All statuses</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">SKU</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Price</th>
                  <th className="pb-3 font-medium">Variants</th>
                  <th className="pb-3 font-medium">Stock</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 text-right font-medium">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b last:border-0 hover:bg-muted/30"
                  >
                   <td className="py-4 font-medium">
  <Link
    href={`/products/${product.id}`}
    className="hover:underline"
  >
    {product.name}
  </Link>
</td>
                    <td className="py-4 text-muted-foreground">
                      {product.sku}
                    </td>
                    <td className="py-4">{product.category}</td>
                    <td className="py-4 font-medium">
                      {formatPrice(product.priceCents)}
                    </td>
                    <td className="py-4">{product.variants}</td>
                    <td className="py-4">
                      <span
                        className={
                          product.stock <= 5
                            ? "font-medium text-amber-600"
                            : ""
                        }
                      >
                        {product.stock} units
                      </span>
                    </td>
                    <td className="py-4">
                      <Badge
                        variant={
                          product.status === "Active"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {product.status}
                      </Badge>
                    </td>
                    <td className="py-4 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Actions for ${product.name}`}
                        disabled
                      >
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </td>
                  </tr>
                ))}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-12 text-center text-muted-foreground"
                    >
                      No products found. Try changing your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
