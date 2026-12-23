"use client";

import { PageSection } from "@/components/ui/PageSection";
import { useGetRecentProductsQuery } from "../api/productsApi";
import { ProductGrid } from "./ProductGrid";

export function RecentProducts() {
  const { data, isLoading, isError, refetch } = useGetRecentProductsQuery();

  return (
    <PageSection title="Recently listed" subtitle="Fresh arrivals from owners near you" action={{ label: "See more", href: "/products?sort=latest" }}>
      <ProductGrid products={data} isLoading={isLoading} isError={isError} onRetry={refetch} />
    </PageSection>
  );
}