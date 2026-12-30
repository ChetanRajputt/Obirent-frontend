import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/features/products/components/detail/ProductDetails";
import { getProductDetail } from "@/features/products/server/getProductDetail";
import { getProductImageUrl } from "@/features/products/utils/productImageUrl";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductDetail(id);
  if (!product) return { title: "Product not found" };

  return {
    title: product.title,
    description: product.description.slice(0, 155),
    openGraph: { title: product.title, images: product.images.slice(0, 1).map(getProductImageUrl) },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getProductDetail(id);
  if (!product) notFound();

  return <ProductDetails product={product} />;
}