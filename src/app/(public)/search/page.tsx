import type { Metadata } from "next";
import { ProductExplorer } from "@/features/products/components/ProductExplorer";
import { parseFilters, type RawSearchParams } from "@/features/products/filters";

type PageProps = { searchParams: Promise<RawSearchParams> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { q } = parseFilters(await searchParams);
  return { title: q ? `Results for “${q}”` : "Search rentals", robots: { index: false } };
}

export default async function SearchPage({ searchParams }: PageProps) {
  const filters = parseFilters(await searchParams);
  const heading = filters.q ? `Results for “${filters.q}”` : "Search rentals";
  return <ProductExplorer filters={filters} heading={heading} />;
}