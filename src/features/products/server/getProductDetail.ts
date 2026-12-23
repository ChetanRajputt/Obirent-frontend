import { cache } from "react";
import { getMockProductDetail } from "../mock/queryProduct";
import type { ProductDetail } from "../types";

/**
 * TEMPORARY: reads mock data. When the backend is ready, replace the body with
 *   fetch(`${env.apiBaseUrl}/products/${id}`, { next: { revalidate: 60 } })
 * returning null on a 404. `cache()` dedupes the call between generateMetadata and the page.
 */
export const getProductDetail = cache(async (id: string): Promise<ProductDetail | null> => {
  return getMockProductDetail(id) ?? null;
});