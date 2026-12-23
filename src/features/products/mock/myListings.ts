// TEMPORARY: persists new listings in localStorage so the add → list flow works without a backend.
import type { CreateProductRequest, MyListing } from "../types";
import { mockCategories } from "./data";

const KEY = "obirent.mock.listings";

interface StoredListing {
  ownerId: string;
  listing: MyListing;
}

function readAll(): StoredListing[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StoredListing[]) : [];
  } catch {
    return [];
  }
}

function writeAll(items: StoredListing[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable: the mock simply won't persist */
  }
}

export function getMockMyListings(ownerId: string): MyListing[] {
  return readAll()
    .filter((item) => item.ownerId === ownerId)
    .map((item) => item.listing)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Image bytes are ignored on purpose: the real backend stores the uploaded files.
export function createMockListing(input: CreateProductRequest, ownerId: string): MyListing {
  const id = `m${Date.now()}`;
  const listing: MyListing = {
    id,
    title: input.title,
    imageUrl: `https://picsum.photos/seed/${id}/640/480`,
    price: input.price,
    period: input.pricePeriod,
    city: input.city,
    categoryName: mockCategories.find((c) => c.id === input.categoryId)?.name ?? "Other",
    isFeatured: false,
    isAvailable: input.isAvailable,
    createdAt: new Date().toISOString(),
    status: "published",
  };
  writeAll([...readAll(), { ownerId, listing }]);
  return listing;
}