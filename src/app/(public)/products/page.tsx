import type { Metadata } from "next";
import { ProductExplorer } from "@/features/products/components/ProductExplorer";
import { parseFilters, type RawSearchParams } from "@/features/products/filters";

export const metadata: Metadata = {
  title: "Browse rentals",
  description: "Browse items for rent by category, location and price.",
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  const filters = parseFilters(await searchParams);
  return <ProductExplorer filters={filters} heading="Browse rentals" />;
}