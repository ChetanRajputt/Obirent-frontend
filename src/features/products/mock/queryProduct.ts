import type { OwnerContact, ProductDetail, ProductOwner, ProductSummary } from "../types";
import { mockCategories, mockProducts } from "./data";

export const mockOwners: ProductOwner[] = [
  { id: "u1", name: "Rohit Sharma", memberSince: "2026-03-14" },
  { id: "u2", name: "Ayesha Khan", memberSince: "2026-05-02" },
  { id: "u3", name: "Vikram Patel", memberSince: "2026-07-21" },
];

// Server-only in spirit: the real backend returns these only from the authenticated contact endpoint.
const ownerPhones: Record<string, string> = {
  u1: "+91 90000 00001",
  u2: "+91 90000 00002",
  u3: "+91 90000 00003",
};

// Spreads products across owners so "More from this owner" has data.
export const ownerFor = (productId: string): ProductOwner =>
  mockOwners[(parseInt(productId.slice(1), 10) - 1) % mockOwners.length];

export function getMockOwnerContact(productId: string): OwnerContact | undefined {
  if (!mockProducts.some((product) => product.id === productId)) return undefined;
  const phone = ownerPhones[ownerFor(productId).id];
  return phone ? { phone } : undefined;
}

export function getMockProductDetail(id: string): ProductDetail | undefined {
  const base = mockProducts.find((product) => product.id === id);
  if (!base) return undefined;

  const category = mockCategories.find((item) => item.name === base.categoryName);

  return {
    ...base,
    categorySlug: category?.slug ?? "",
    description: `${base.title} available for rent in ${base.city}. Well maintained and ready to use.\n\nPickup and return are arranged directly with the owner. Contact them to confirm dates, price and any extras.`,
    images: [
      base.imageUrl.replace("/640/480", "/1200/900"),
      ...[2, 3, 4].map((number) => `https://picsum.photos/seed/${base.id}-${number}/1200/900`),
    ],
    securityDeposit: base.categoryName === "Furniture" ? null : base.price * 2,
    owner: ownerFor(base.id),
  };
}

export function getMockOwnerProducts(ownerId: string, excludeId: string): ProductSummary[] {
  return mockProducts
    .filter((product) => ownerFor(product.id).id === ownerId && product.id !== excludeId)
    .slice(0, 4);
}
