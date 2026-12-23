"use client";

import { useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Button, FormControlLabel, MenuItem, Stack, Switch, TextField, Typography } from "@mui/material";
import { LOCATIONS } from "@/config/locations";
import { useGetCategoriesQuery } from "../api/productsApi";
import type { ProductFilters } from "../filters";
import { priceRangeSchema, type PriceRangeValues } from "../schemas";

interface FiltersPanelProps {
  filters: ProductFilters;
  onApply: (patch: Partial<ProductFilters>) => void;
  onClear: () => void;
}

const selectSlots = { select: { displayEmpty: true }, inputLabel: { shrink: true } } as const;

export function FiltersPanel({ filters, onApply, onClear }: FiltersPanelProps) {
  const { data: categories } = useGetCategoriesQuery();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PriceRangeValues>({
    resolver: yupResolver(priceRangeSchema),
    defaultValues: { minPrice: filters.minPrice ?? null, maxPrice: filters.maxPrice ?? null },
  });

  // Keep the form in sync when filters change from elsewhere (chips, clear all, back button).
  useEffect(() => {
    reset({ minPrice: filters.minPrice ?? null, maxPrice: filters.maxPrice ?? null });
  }, [filters.minPrice, filters.maxPrice, reset]);

  // MUI needs inputRef instead of ref for RHF's register().
  const field = (name: keyof PriceRangeValues) => {
    const { ref, ...rest } = register(name);
    return { ...rest, inputRef: ref };
  };

  const submitPrice = handleSubmit((values) =>
    onApply({ minPrice: values.minPrice ?? undefined, maxPrice: values.maxPrice ?? undefined }),
  );

  const categoryValue = categories?.some((c) => c.slug === filters.category) ? filters.category : "";

  return (
    <Stack spacing={3} component="section" aria-label="Filters">
      <TextField
        select
        label="Category"
        value={categoryValue}
        onChange={(e) => onApply({ category: e.target.value || undefined })}
        slotProps={selectSlots}
      >
        <MenuItem value="">All categories</MenuItem>
        {categories?.map((c) => (
          <MenuItem key={c.id} value={c.slug}>
            {c.name}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        label="Location"
        value={filters.city ?? ""}
        onChange={(e) => onApply({ city: e.target.value || undefined })}
        slotProps={selectSlots}
      >
        <MenuItem value="">All locations</MenuItem>
        {LOCATIONS.map((name) => (
          <MenuItem key={name} value={name}>
            {name}
          </MenuItem>
        ))}
      </TextField>

      <form onSubmit={submitPrice} noValidate>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Price (₹)
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
          <TextField label="Min" type="number" {...field("minPrice")} error={!!errors.minPrice} helperText={errors.minPrice?.message} slotProps={{ htmlInput: { min: 0 } }} />
          <TextField label="Max" type="number" {...field("maxPrice")} error={!!errors.maxPrice} helperText={errors.maxPrice?.message} slotProps={{ htmlInput: { min: 0 } }} />
        </Stack>
        <Button type="submit" variant="outlined" size="small" sx={{ mt: 1.5 }}>
          Apply price
        </Button>
      </form>

      <FormControlLabel
        control={
          <Switch
            checked={Boolean(filters.availableOnly)}
            onChange={(e) => onApply({ availableOnly: e.target.checked || undefined })}
          />
        }
        label="Available only"
      />

      <Button color="inherit" onClick={onClear} sx={{ alignSelf: "flex-start", color: "text.secondary" }}>
        Clear all filters
      </Button>
    </Stack>
  );
}