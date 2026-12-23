"use client";

import { PageSection } from "@/components/ui/PageSection";
import { useGetFeaturedProductsQuery } from "../api/productsApi";
import { ProductGrid } from "./ProductGrid";

export function FeaturedProducts() {
  const { data, isLoading, isError, refetch } = useGetFeaturedProductsQuery();

  return (
    <PageSection title="Featured rentals" subtitle="Hand-picked items people are renting right now" action={{ label: "View all", href: "/products" }}>
      <ProductGrid products={data} isLoading={isLoading} isError={isError} onRetry={refetch} />
    </PageSection>
  );
}