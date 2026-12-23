// Frontend working types. Align with the backend contract once it exists.
export type RentalPeriod = "hour" | "day" | "week" | "month";

export type CategoryIconKey =
  | "electronics" | "vehicles" | "furniture" | "cameras"
  | "tools" | "fashion" | "sports" | "events";

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: CategoryIconKey;
  listingCount: number;
  isPopular: boolean;
}

export interface ProductSummary {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  period: RentalPeriod;
  city: string;
  categoryName: string;
  isFeatured: boolean;
  isAvailable: boolean;
  createdAt: string; // ISO date
}


// TEMPORARY response shape. Replace with the backend's pagination contract.
export interface ProductListResponse {
  items: ProductSummary[];
  total: number;
  page: number;
  pageSize: number;
}

// TEMPORARY detail shape. Align with the backend contract.
export interface ProductOwner {
  id: string;
  name: string;
  memberSince: string; // ISO date
}

// Only returned by the authenticated contact endpoint, never by the public detail endpoint.
export interface OwnerContact {
  phone: string;
}

export interface ProductDetail extends ProductSummary {
  categorySlug: string;
  description: string;
  images: string[];
  securityDeposit: number | null;
  owner: ProductOwner;
}

// "hidden" is set by the backend (for example when a subscription expires). The UI only reflects it.
export type ListingStatus = "published" | "hidden";

export interface MyListing extends ProductSummary {
  status: ListingStatus;
}

export interface CreateProductRequest {
  title: string;
  description: string;
  categoryId: string;
  price: number;
  pricePeriod: RentalPeriod;
  securityDeposit: number | null;
  city: string;
  isAvailable: boolean;
  images: File[];
}