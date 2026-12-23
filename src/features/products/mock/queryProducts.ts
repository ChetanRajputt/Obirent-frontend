// TEMPORARY: delete with mock/data.ts when the real API is connected.
import type { ProductFilters } from "../filters";
import type { ProductListResponse } from "../types";
import { mockCategories, mockProducts } from "./data";

export function queryMockProducts(filters: ProductFilters, pageSize: number): ProductListResponse {
  const category = mockCategories.find((item) => item.slug === filters.category);
  const query = filters.q?.toLowerCase();

  let items = mockProducts.filter((product) => {
    if (category && product.categoryName !== category.name) return false;
    if (filters.city && product.city !== filters.city) return false;
    if (filters.availableOnly && !product.isAvailable) return false;
    if (filters.minPrice !== undefined && product.price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false;
    if (query) {
      const searchable = `${product.title} ${product.categoryName} ${product.city}`.toLowerCase();
      if (!searchable.includes(query)) return false;
    }
    return true;
  });

  items = [...items].sort((a, b) => {
    if (filters.sort === "price_asc") return a.price - b.price;
    if (filters.sort === "price_desc") return b.price - a.price;
    return b.createdAt.localeCompare(a.createdAt);
  });

  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(filters.page, pageCount);
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    total,
    page,
    pageSize,
  };
}