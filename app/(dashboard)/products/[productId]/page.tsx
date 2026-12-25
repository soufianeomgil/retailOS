
import { Suspense } from "react";
import { notFound } from "next/navigation";

import {
  initialProducts,
  initialVariants,
} from "@/lib/mock-data/products";

import ProductDetailsClient from "@/components/layout/product-details-client";

type ProductDetailsPageProps = {
  params: Promise<{ productId: string }>;
};

export default function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  return (
    <Suspense fallback={<ProductDetailsFallback />}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}

async function ProductDetailsContent({
  params,
}: ProductDetailsPageProps) {
  const { productId } = await params;

  const product = initialProducts.find(
    (item) => item.id === productId
  );

  if (!product) {
    notFound();
  }

  const variants = initialVariants.filter(
    (variant) => variant.productId === productId
  );

  return (
    <ProductDetailsClient
      product={{
        id: product.id,
        name: product.name,
        sku: product.sku,
        category: product.category,
        status: product.status,
      }}
      initialVariants={variants}
    />
  );
}

function ProductDetailsFallback() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-8 w-64 rounded-md bg-muted" />
      <div className="h-4 w-40 rounded-md bg-muted" />
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="h-28 rounded-xl bg-muted" />
        <div className="h-28 rounded-xl bg-muted" />
        <div className="h-28 rounded-xl bg-muted" />
      </div>
      <div className="h-64 rounded-xl bg-muted" />
    </div>
  );
}
