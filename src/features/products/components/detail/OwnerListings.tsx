"use client";

import { PageSection } from "@/components/ui/PageSection";
import { useGetOwnerProductsQuery } from "../../api/productsApi";
import { ProductGrid } from "../ProductGrid";

interface OwnerListingsProps {
  ownerId: string;
  ownerName: string;
  excludeId: string;
}

export function OwnerListings({ ownerId, ownerName, excludeId }: OwnerListingsProps) {
  const { data, isLoading, isError, refetch } = useGetOwnerProductsQuery({ ownerId, excludeId });

  // An owner with no other listings gets no empty section.
  if (!isLoading && !isError && !data?.length) return null;

  return (
    <PageSection title={`More from ${ownerName}`}>
      <ProductGrid products={data} isLoading={isLoading} isError={isError} onRetry={refetch} />
    </PageSection>
  );
}