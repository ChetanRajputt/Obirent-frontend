"use client";

import { Chip, Stack } from "@mui/material";
import { formatPrice } from "@/utils/format";
import { useGetCategoriesQuery } from "../api/productsApi";
import type { ProductFilters } from "../filters";

interface ActiveFiltersProps {
  filters: ProductFilters;
  onApply: (patch: Partial<ProductFilters>) => void;
}

function priceLabel(min?: number, max?: number) {
  if (min !== undefined && max !== undefined) return `${formatPrice(min)} – ${formatPrice(max)}`;
  if (min !== undefined) return `From ${formatPrice(min)}`;
  return `Up to ${formatPrice(max ?? 0)}`;
}

export function ActiveFilters({ filters, onApply }: ActiveFiltersProps) {
  const { data: categories } = useGetCategoriesQuery();
  const categoryName = categories?.find((c) => c.slug === filters.category)?.name;
  const hasPrice = filters.minPrice !== undefined || filters.maxPrice !== undefined;

  type FilterChip = { key: string; label: string; clear: Partial<ProductFilters> };

  const chips: FilterChip[] = [];
  if (categoryName) chips.push({ key: "category", label: categoryName, clear: { category: undefined } });
  if (filters.city) chips.push({ key: "city", label: filters.city, clear: { city: undefined } });
  if (hasPrice) chips.push({
    key: "price",
    label: priceLabel(filters.minPrice, filters.maxPrice),
    clear: { minPrice: undefined, maxPrice: undefined },
  });
  if (filters.availableOnly) chips.push({
    key: "available",
    label: "Available only",
    clear: { availableOnly: undefined },
  });

  if (!chips.length) return null;

  return (
    <Stack direction="row" aria-label="Active filters" sx={{ flexWrap: "wrap", gap: 1 }}>
      {chips.map((chip) => (
        <Chip key={chip.key} label={chip.label} onDelete={() => onApply(chip.clear)} size="small" />
      ))}
    </Stack>
  );
}