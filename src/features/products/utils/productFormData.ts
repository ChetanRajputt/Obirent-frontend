import type { CreateProductRequest, UpdateProductRequest } from "../types";

export function toProductFormData({ images, securityDeposit, ...fields }: CreateProductRequest | UpdateProductRequest): FormData {
  const form = new FormData();
  const keepImages = "keepImages" in fields ? fields.keepImages : undefined;
  Object.entries(fields)
    .filter(([key]) => key !== "keepImages")
    .forEach(([key, value]) => form.append(key, String(value)));
  if (securityDeposit !== null) form.append("securityDeposit", String(securityDeposit));
  images.forEach((file) => form.append("images", file));
  if (keepImages) form.append("keepImages", JSON.stringify(keepImages));
  return form;
}