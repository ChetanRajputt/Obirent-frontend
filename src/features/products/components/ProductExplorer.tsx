"use client";

import { useEffect, useState } from "react";
import { Box, Button, Container, Drawer, Pagination, Stack, Typography } from "@mui/material";
import TuneIcon from "@mui/icons-material/Tune";
import { setCity } from "@/features/location/locationSlice";
import { useAppDispatch } from "@/store/hooks";
import { useGetProductsQuery } from "../api/productsApi";
import { PAGE_SIZE } from "../constants";
import type { ProductFilters } from "../filters";
import { useFilterNavigation } from "../hooks/useFilterNavigation";
import { ActiveFilters } from "./ActiveFilters";
import { FiltersPanel } from "./FiltersPanel";
import { ProductGrid } from "./ProductGrid";
import { SortSelect } from "./SortSelect";

interface ProductExplorerProps {
  filters: ProductFilters;
  heading: string;
}

export function ProductExplorer({ filters, heading }: ProductExplorerProps) {
  const dispatch = useAppDispatch();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { data, isLoading, isFetching, isError, refetch } = useGetProductsQuery(filters);
  const { applyFilters, clearFilters, isPending } = useFilterNavigation(filters);

  // URL → Redux: keep the navbar location label truthful on shared or refreshed URLs.
  useEffect(() => {
    dispatch(setCity(filters.city ?? null));
  }, [dispatch, filters.city]);

  const pageCount = data ? Math.ceil(data.total / data.pageSize) : 0;
  const isUpdating = isFetching || isPending;

  const panel = <FiltersPanel filters={filters} onApply={applyFilters} onClear={clearFilters} />;

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
        {heading}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }} aria-live="polite">
        {data ? `${data.total} ${data.total === 1 ? "rental" : "rentals"} found` : "\u00A0"}
      </Typography>

      <Box sx={{ display: "grid", gap: 4, gridTemplateColumns: { xs: "1fr", md: "260px 1fr" }, alignItems: "start" }}>
        <Box component="aside" sx={{ display: { xs: "none", md: "block" }, position: "sticky", top: 92 }}>
          {panel}
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Stack direction="row" sx={{ mb: 2, gap: 2, justifyContent: "space-between", alignItems: "center" }}>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<TuneIcon />}
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { md: "none" } }}
            >
              Filters
            </Button>
            <Box sx={{ ml: "auto" }}>
              <SortSelect value={filters.sort} onChange={(sort) => applyFilters({ sort })} />
            </Box>
          </Stack>

          <Box sx={{ mb: 2 }}>
            <ActiveFilters filters={filters} onApply={applyFilters} />
          </Box>

          <Box sx={{ opacity: isUpdating && !isLoading ? 0.5 : 1, transition: "opacity 150ms" }}>
            <ProductGrid
              compact
              products={data?.items}
              isLoading={isLoading}
              isError={isError}
              onRetry={refetch}
              skeletonCount={PAGE_SIZE}
              empty={
                <Stack spacing={1.5} sx={{ py: 8, textAlign: "center", alignItems: "center" }}>
                  <Typography variant="h6">No rentals match your filters</Typography>
                  <Typography color="text.secondary">Try a different keyword or remove some filters.</Typography>
                  <Button variant="outlined" onClick={clearFilters}>
                    Clear filters
                  </Button>
                </Stack>
              }
            />
          </Box>

          {pageCount > 1 && (
            <Stack sx={{ mt: 4, alignItems: "center" }}>
              <Pagination
                count={pageCount}
                page={filters.page}
                color="primary"
                onChange={(_, page) => applyFilters({ page }, true)}
              />
            </Stack>
          )}
        </Box>
      </Box>

      <Drawer anchor="bottom" open={drawerOpen} onClose={() => setDrawerOpen(false)} slotProps={{ paper: { sx: { p: 3, maxHeight: "85dvh", borderTopLeftRadius: 16, borderTopRightRadius: 16 } } }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Filters
        </Typography>
        {panel}
        <Button variant="contained" fullWidth sx={{ mt: 3 }} onClick={() => setDrawerOpen(false)}>
          Show results
        </Button>
      </Drawer>
    </Container>
  );
}