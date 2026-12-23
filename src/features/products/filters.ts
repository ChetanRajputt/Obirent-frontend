import { LOCATIONS } from "@/config/locations";

export const SORT_OPTIONS = [
  { value: "latest", label: "Latest listings" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]["value"];
export const DEFAULT_SORT: SortOption = "latest";

export interface ProductFilters {
  q?: string;
  category?: string; // category slug
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  availableOnly?: boolean;
  sort: SortOption;
  page: number;
}

export type RawSearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

const toPrice = (value: string | undefined) => {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
};

const isSort = (value: string | undefined): value is SortOption =>
  SORT_OPTIONS.some((option) => option.value === value);

/** Single entry point that turns untrusted URL input into valid filters. */
export function parseFilters(raw: RawSearchParams): ProductFilters {
  const city = first(raw.city);
  const sort = first(raw.sort);
  const page = Number(first(raw.page));

  return {
    q: first(raw.q)?.trim() || undefined,
    category: first(raw.category) || undefined,
    city: LOCATIONS.some((location) => location === city) ? city : undefined,
    minPrice: toPrice(first(raw.minPrice)),
    maxPrice: toPrice(first(raw.maxPrice)),
    availableOnly: first(raw.available) === "true" ? true : undefined,
    sort: isSort(sort) ? sort : DEFAULT_SORT,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

/** Inverse of parseFilters. Omits defaults so URLs stay clean. */
export function toSearchParams(filters: Partial<ProductFilters>): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.city) params.set("city", filters.city);
  if (filters.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
  if (filters.availableOnly) params.set("available", "true");
  if (filters.sort && filters.sort !== DEFAULT_SORT) params.set("sort", filters.sort);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));
  return params;
}