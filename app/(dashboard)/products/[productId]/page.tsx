
import { notFound } from "next/navigation";

import {
  initialProducts,
  initialVariants,
} from "@/lib/mock-data/products";

import ProductDetailsClient from "@/components/layout/product-details-client";

type ProductDetailsPageProps = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function ProductDetailsPage({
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
