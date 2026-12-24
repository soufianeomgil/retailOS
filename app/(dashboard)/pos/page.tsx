
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
  UserRound,
  Banknote,
  Package,
  CheckCircle2,
} from "lucide-react";

import { initialProducts, initialVariants } from "@/lib/mock-data/products";

import {
  initialInventory,
  type InventoryItem,
} from "@/lib/mock-data/inventory";
import { initialCustomers } from "@/lib/mock-data/customers";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type CatalogItem = {
  inventoryItemId: string;
  productId: string;
  productName: string;
  category: string;
  variantName: string;
  sku: string;
  barcode?: string;
  priceCents: number;
  stock: number;
  storeName: string;
};

type CartItem = CatalogItem & {
  quantity: number;
};

function buildCatalog(): CatalogItem[] {
  return initialInventory.flatMap((inventory: InventoryItem) => {
    const product = initialProducts.find(
      (item) => item.name === inventory.productName
    );

    if (!product || product.status !== "Active") {
      return [];
    }

    const variant = initialVariants.find(
      (item) => item.sku === inventory.sku
    );

    return [
      {
        inventoryItemId: inventory.id,
        productId: product.id,
        productName: product.name,
        category: product.category,
        variantName: inventory.variantName,
        sku: inventory.sku,
        barcode: variant?.barcode,
        priceCents:
          variant?.sellingPriceCents ?? product.priceCents,
        stock: inventory.quantity,
        storeName: inventory.storeName,
      },
    ];
  });
}

const catalog = buildCatalog();

const formatMoney = (cents: number) =>
  new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 2,
  }).format(cents / 100);

function getItemTotal(item: CartItem) {
  return item.priceCents * item.quantity;
}

export default function POSPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerId, setCustomerId] = useState("walk-in");
  const [discountInput, setDiscountInput] = useState("0");
  const [cashReceivedInput, setCashReceivedInput] = useState("");
  const [completed, setCompleted] = useState(false);

  const categories = [
    "All",
    ...Array.from(new Set(catalog.map((item) => item.category))),
  ];

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return catalog.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const matchesSearch =
        !query ||
        item.productName.toLowerCase().includes(query) ||
        item.variantName.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.barcode?.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  const subtotalCents = cart.reduce(
    (sum, item) => sum + getItemTotal(item),
    0
  );

  const requestedDiscountCents = Math.max(
    0,
    Math.round((Number(discountInput) || 0) * 100)
  );

  const discountCents = Math.min(
    requestedDiscountCents,
    subtotalCents
  );

  const totalCents = subtotalCents - discountCents;

  const cashReceivedCents = Math.max(
    0,
    Math.round((Number(cashReceivedInput) || 0) * 100)
  );

  const changeCents = Math.max(
    0,
    cashReceivedCents - totalCents
  );

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const selectedCustomer = initialCustomers.find(
    (customer) => customer.id === customerId
  );

  function addToCart(product: CatalogItem) {
    if (product.stock <= 0) return;

    setCompleted(false);

    setCart((current) => {
      const existing = current.find(
        (item) => item.inventoryItemId === product.inventoryItemId
      );

      if (existing) {
        if (existing.quantity >= product.stock) {
          return current;
        }

        return current.map((item) =>
          item.inventoryItemId === product.inventoryItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(
    inventoryItemId: string,
    nextQuantity: number
  ) {
    setCompleted(false);

    setCart((current) =>
      current
        .map((item) => {
          if (item.inventoryItemId !== inventoryItemId) {
            return item;
          }

          return {
            ...item,
            quantity: Math.min(item.stock, nextQuantity),
          };
        })
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(inventoryItemId: string) {
    setCompleted(false);

    setCart((current) =>
      current.filter(
        (item) => item.inventoryItemId !== inventoryItemId
      )
    );
  }

  function clearCart() {
    setCart([]);
    setDiscountInput("0");
    setCashReceivedInput("");
    setCompleted(false);
  }

  const canCompleteSale =
    cart.length > 0 &&
    cashReceivedCents >= totalCents &&
    totalCents > 0;

  function completeDemoSale() {
    if (!canCompleteSale) return;

    setCompleted(true);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <Link
            href="/sales"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to sales
          </Link>

          <h1 className="text-2xl font-bold tracking-tight">
            Point of Sale
          </h1>

          <p className="text-sm text-muted-foreground">
            Select products, build a cart and prepare a cash transaction.
          </p>
        </div>

        <Badge variant="outline">
          <Banknote className="mr-1 size-3" />
          Cash payment
        </Badge>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        {/* Product catalogue */}
        <div className="space-y-4">
          <Card className="shadow-none">
            <CardContent className="space-y-4 p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search product, variant, SKU or barcode..."
                  className="pl-9"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((item) => (
                  <Button
                    key={item}
                    size="sm"
                    variant={category === item ? "default" : "outline"}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Product catalogue</h2>
              <p className="text-xs text-muted-foreground">
                {filteredProducts.length} available variants
              </p>
            </div>

            <Badge variant="secondary">
              Lunelle Store
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const inCart = cart.find(
                (item) =>
                  item.inventoryItemId === product.inventoryItemId
              );

              const isOutOfStock = product.stock <= 0;

              return (
                <Card
                  key={product.inventoryItemId}
                  className="shadow-none"
                >
                  <CardContent className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="rounded-lg bg-muted p-2">
                        <Package className="size-5" />
                      </div>

                      {isOutOfStock ? (
                        <Badge variant="destructive">
                          Out of stock
                        </Badge>
                      ) : product.stock <= 5 ? (
                        <Badge variant="outline">
                          Low stock: {product.stock}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          {product.stock} in stock
                        </Badge>
                      )}
                    </div>

                    <div>
                      <p className="font-semibold leading-snug">
                        {product.productName}
                      </p>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {product.variantName}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        SKU: {product.sku}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t pt-3">
                      <span className="font-bold">
                        {formatMoney(product.priceCents)}
                      </span>

                      <Button
                        size="sm"
                        disabled={
                          isOutOfStock ||
                          (inCart?.quantity ?? 0) >= product.stock
                        }
                        onClick={() => addToCart(product)}
                      >
                        <Plus className="mr-1 size-4" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <Card className="shadow-none">
              <CardContent className="py-12 text-center">
                <Package className="mx-auto size-8 text-muted-foreground" />
                <p className="mt-3 font-medium">
                  No products found
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try another search or category.
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Cart and checkout */}
        <div className="space-y-4 xl:sticky xl:top-4">
          <Card className="shadow-none">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="size-5" />
                Current sale
              </CardTitle>

              <Badge variant="secondary">
                {totalQuantity} items
              </Badge>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Customer selection */}
              <div className="space-y-2">
                <label
                  htmlFor="customer"
                  className="text-sm font-medium"
                >
                  Customer
                </label>

                <select
                  id="customer"
                  value={customerId}
                  onChange={(event) => {
                    setCustomerId(event.target.value);
                    setCompleted(false);
                  }}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="walk-in">
                    Walk-in customer
                  </option>

                  {initialCustomers.map((customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} — {customer.phone}
                    </option>
                  ))}
                </select>

                {selectedCustomer && (
                  <Link
                    href={`/customers/${selectedCustomer.id}`}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground hover:underline"
                  >
                    <UserRound className="size-3" />
                    View customer profile
                  </Link>
                )}
              </div>

              <div className="border-t" />

              {/* Cart items */}
              <div className="space-y-3">
                {cart.length === 0 ? (
                  <div className="py-8 text-center">
                    <ShoppingCart className="mx-auto size-8 text-muted-foreground" />

                    <p className="mt-3 text-sm font-medium">
                      Your cart is empty
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Add products from the catalogue.
                    </p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.inventoryItemId}
                      className="space-y-2 border-b pb-3 last:border-0"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-medium">
                            {item.productName}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {item.variantName} · {item.sku}
                          </p>

                          <p className="mt-1 text-sm font-semibold">
                            {formatMoney(item.priceCents)}
                          </p>
                        </div>

                        <Button
                          size="icon"
                          variant="ghost"
                          className="size-8 shrink-0 text-muted-foreground"
                          onClick={() =>
                            removeFromCart(item.inventoryItemId)
                          }
                          aria-label={`Remove ${item.productName}`}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            className="size-7"
                            onClick={() =>
                              updateQuantity(
                                item.inventoryItemId,
                                item.quantity - 1
                              )
                            }
                          >
                            <Minus className="size-3" />
                          </Button>

                          <span className="w-5 text-center text-sm font-medium">
                            {item.quantity}
                          </span>

                          <Button
                            size="icon"
                            variant="outline"
                            className="size-7"
                            disabled={item.quantity >= item.stock}
                            onClick={() =>
                              updateQuantity(
                                item.inventoryItemId,
                                item.quantity + 1
                              )
                            }
                          >
                            <Plus className="size-3" />
                          </Button>
                        </div>

                        <span className="text-sm font-semibold">
                          {formatMoney(getItemTotal(item))}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <>
                  <div className="border-t" />

                  {/* Discount */}
                  <div className="space-y-2">
                    <label
                      htmlFor="discount"
                      className="text-sm font-medium"
                    >
                      Order discount (MAD)
                    </label>

                    <Input
                      id="discount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={discountInput}
                      onChange={(event) => {
                        setDiscountInput(event.target.value);
                        setCompleted(false);
                      }}
                    />

                    {requestedDiscountCents > subtotalCents && (
                      <p className="text-xs text-destructive">
                        Discount cannot exceed the subtotal.
                      </p>
                    )}
                  </div>

                  {/* Totals */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Subtotal
                      </span>
                      <span>{formatMoney(subtotalCents)}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Discount
                      </span>
                      <span>
                        -{formatMoney(discountCents)}
                      </span>
                    </div>

                    <div className="flex justify-between border-t pt-3 text-base font-bold">
                      <span>Total due</span>
                      <span>{formatMoney(totalCents)}</span>
                    </div>
                  </div>

                  {/* Cash received */}
                  <div className="space-y-2">
                    <label
                      htmlFor="cashReceived"
                      className="text-sm font-medium"
                    >
                      Cash received (MAD)
                    </label>

                    <Input
                      id="cashReceived"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="Enter amount received"
                      value={cashReceivedInput}
                      onChange={(event) => {
                        setCashReceivedInput(event.target.value);
                        setCompleted(false);
                      }}
                    />
                  </div>

                  <div className="flex justify-between rounded-lg bg-muted p-3 text-sm">
                    <span className="text-muted-foreground">
                      Change due
                    </span>

                    <span className="font-bold">
                      {formatMoney(changeCents)}
                    </span>
                  </div>

                  <Button
                    className="w-full"
                    disabled={!canCompleteSale}
                    onClick={completeDemoSale}
                  >
                    <Banknote className="mr-2 size-4" />
                    Complete demo sale
                  </Button>

                  {!canCompleteSale && (
                    <p className="text-center text-xs text-muted-foreground">
                      Add items and enter enough cash to continue.
                    </p>
                  )}

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={clearCart}
                  >
                    Clear cart
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          {completed && (
            <Card className="border-green-600/30 shadow-none">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle2 className="size-5" />
                  <p className="font-semibold">
                    Demo checkout completed
                  </p>
                </div>

                <p className="text-sm text-muted-foreground">
                  This is a local checkout preview. No sale has been
                  saved and inventory has not been changed.
                </p>

                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Customer</span>
                    <span className="font-medium">
                      {selectedCustomer?.name ?? "Walk-in customer"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Total</span>
                    <span className="font-medium">
                      {formatMoney(totalCents)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Cash received</span>
                    <span className="font-medium">
                      {formatMoney(cashReceivedCents)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Change</span>
                    <span className="font-medium">
                      {formatMoney(changeCents)}
                    </span>
                  </div>
                </div>

                <Button
                  className="w-full"
                  variant="outline"
                  onClick={clearCart}
                >
                  Start another demo sale
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        POS prototype. Checkout is simulated; sales and inventory are
        not persisted or modified.
      </p>
    </div>
  );
}
