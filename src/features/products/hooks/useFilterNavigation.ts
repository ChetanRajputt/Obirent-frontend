"use client";

import { useCallback, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toSearchParams, type ProductFilters } from "../filters";

export function useFilterNavigation(current: ProductFilters) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const navigate = useCallback(
    (next: Partial<ProductFilters>, scroll: boolean) => {
      const query = toSearchParams(next).toString();
      startTransition(() => router.push(query ? `${pathname}?${query}` : pathname, { scroll }));
    },
    [pathname, router],
  );

  /** Merges a patch into the current filters. Any filter change resets to page 1 unless the patch sets one. */
  const applyFilters = useCallback(
    (patch: Partial<ProductFilters>, scroll = false) => navigate({ ...current, page: 1, ...patch }, scroll),
    [current, navigate],
  );

  /** Clears filters but keeps the search term and sort order. */
  const clearFilters = useCallback(
    () => navigate({ q: current.q, sort: current.sort }, false),
    [current.q, current.sort, navigate],
  );

  return { applyFilters, clearFilters, isPending };
}