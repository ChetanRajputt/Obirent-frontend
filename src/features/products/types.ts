import type { LocationName } from "@/config/locations";

export type RentalPeriod = "hour" | "day" | "week" | "month";

export type CategoryIconKey =
  | "electronics" | "vehicles" | "furniture" | "cameras"
  | "tools" | "fashion" | "sports" | "events";

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: CategoryIconKey;
  isPopular: boolean;
  children: Array<{
    id: string;
    slug: string;
    name: string;
  }>;
}

export interface ProductSummary {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  period: RentalPeriod;
  city: LocationName;
  categoryName: string;
  isFeatured: boolean;
  isAvailable: boolean;
  createdAt: string; // ISO date
}


export interface ProductListResponse {
  items: ProductSummary[];
  total: number;
  page: number;
  pageSize: number;
}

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
  city: LocationName;
  isAvailable: boolean;
  images: File[];
}

export interface UpdateProductRequest extends CreateProductRequest {
  keepImages: string[];
}
