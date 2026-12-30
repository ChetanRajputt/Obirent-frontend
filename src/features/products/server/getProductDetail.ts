import { cache } from "react";
import { env } from "@/config/env";
import type { ProductDetail } from "../types";

export const getProductDetail = cache(async (id: string): Promise<ProductDetail | null> => {
  const response = await fetch(`${env.apiBaseUrl}/products/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Failed to load product details (${response.status})`);
  }
  const result = (await response.json()) as { success: true; data: ProductDetail };
  return result.data;
});