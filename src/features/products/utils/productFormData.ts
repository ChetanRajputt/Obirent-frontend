import type { CreateProductRequest } from "../types";

/**
 * For the real endpoint:
 *   createProduct: build.mutation<MyListing, CreateProductRequest>({
 *     query: (input) => ({ url: "/products", method: "POST", body: toProductFormData(input) }),
 *   })
 * fetchBaseQuery sets the multipart boundary itself when the body is FormData. Never set Content-Type manually.
 */
export function toProductFormData({ images, securityDeposit, ...fields }: CreateProductRequest): FormData {
  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => form.append(key, String(value)));
  if (securityDeposit !== null) form.append("securityDeposit", String(securityDeposit));
  images.forEach((file) => form.append("images", file));
  return form;
}