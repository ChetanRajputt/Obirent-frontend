import { baseApi } from "@/store/api/baseApi";
import { getMockSessionUser } from "@/features/auth/mock/session";
import { mockCategories, mockProducts } from "../mock/data";
import { PAGE_SIZE } from "../constants";
import type { ProductFilters } from "../filters";
import { queryMockProducts } from "../mock/queryProducts";
import { getMockOwnerContact, getMockOwnerProducts } from "../mock/queryProduct";
import { createMockListing, getMockMyListings } from "../mock/myListings";
import type { Category, CreateProductRequest, MyListing, OwnerContact, ProductListResponse, ProductSummary } from "../types";

const MOCK_LATENCY_MS = 400;
const wait = () => new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));

/**
 * TEMPORARY: every endpoint below uses `queryFn` with mock data.
 * When the backend contract is ready, replace `queryFn` with
 * `query: () => "/..."`. Hooks, tags, and components stay unchanged.
 */
export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCategories: build.query<Category[], void>({
      queryFn: async () => {
        await wait();
        return { data: mockCategories };
      },
      providesTags: [{ type: "Category", id: "LIST" }],
    }),

    getFeaturedProducts: build.query<ProductSummary[], void>({
      queryFn: async () => {
        await wait();
        return { data: mockProducts.filter((p) => p.isFeatured).slice(0, 4) };
      },
      providesTags: [{ type: "Product", id: "FEATURED" }],
    }),

    getRecentProducts: build.query<ProductSummary[], void>({
      queryFn: async () => {
        await wait();
        const sorted = [...mockProducts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        return { data: sorted.slice(0, 4) };
      },
      providesTags: [{ type: "Product", id: "RECENT" }],
    }),
        getProducts: build.query<ProductListResponse, ProductFilters>({
      queryFn: async (filters) => {
        await wait();
        return { data: queryMockProducts(filters, PAGE_SIZE) };
      },
      providesTags: (result) => [
        ...(result?.items.map(({ id }) => ({ type: "Product" as const, id })) ?? []),
        { type: "Product" as const, id: "LIST" },
      ],
    }),
        getOwnerProducts: build.query<ProductSummary[], { ownerId: string; excludeId: string }>({
      queryFn: async ({ ownerId, excludeId }) => {
        await wait();
        return { data: getMockOwnerProducts(ownerId, excludeId) };
      },
      providesTags: [{ type: "Product", id: "LIST" }],
    }),
    getProductContact: build.query<OwnerContact, string>({
      queryFn: async (productId) => {
        await wait();
        // The real endpoint enforces this with the session cookie.
              if (!getMockSessionUser()) return { error: { status: 401, data: { message: "Login required" } } };
        const contact = getMockOwnerContact(productId);
        return contact ? { data: contact } : { error: { status: 404, data: { message: "Not found" } } };
      },
    }),
        getMyProducts: build.query<MyListing[], void>({
      queryFn: async () => {
        await wait();
        const user = getMockSessionUser();
        if (!user) return { error: { status: 401, data: { message: "Login required" } } };
        return { data: getMockMyListings(user.id) };
      },
      providesTags: [{ type: "Product", id: "MINE" }],
    }),

    createProduct: build.mutation<MyListing, CreateProductRequest>({
      queryFn: async (input) => {
        await wait();
        const user = getMockSessionUser();
        if (!user) return { error: { status: 401, data: { message: "Login required" } } };
        return { data: createMockListing(input, user.id) };
      },
      // A new listing changes the user's own list, the public lists, and the recent section on the home page.
      invalidatesTags: [
        { type: "Product", id: "MINE" },
        { type: "Product", id: "LIST" },
        { type: "Product", id: "RECENT" },
      ],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetFeaturedProductsQuery,
  useGetRecentProductsQuery,
  useGetProductsQuery,
  useGetOwnerProductsQuery,
  useGetProductContactQuery,
  useGetMyProductsQuery,
  useCreateProductMutation,
} = productsApi;

