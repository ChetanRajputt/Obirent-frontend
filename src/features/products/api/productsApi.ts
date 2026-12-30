import { baseApi } from "@/store/api/baseApi";
import { PAGE_SIZE } from "../constants";
import type { ProductFilters } from "../filters";
import { toProductFormData } from "../utils/productFormData";
import type {
  Category,
  CreateProductRequest,
  MyListing,
  OwnerContact,
  ProductDetail,
  ProductListResponse,
  ProductSummary,
  UpdateProductRequest,
} from "../types";

interface ApiResponse<T> {
  success: true;
  data: T;
}

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCategories: build.query<Category[], void>({
      query: () => "categories",
      transformResponse: (response: ApiResponse<Category[]>) => response.data,
      providesTags: [{ type: "Category", id: "LIST" }],
    }),

    getFeaturedProducts: build.query<ProductSummary[], void>({
      query: () => "products/featured",
      transformResponse: (response: ApiResponse<ProductSummary[]>) => response.data,
      providesTags: [{ type: "Product", id: "FEATURED" }],
    }),

    getRecentProducts: build.query<ProductSummary[], void>({
      query: () => "products/recent",
      transformResponse: (response: ApiResponse<ProductSummary[]>) => response.data,
      providesTags: [{ type: "Product", id: "RECENT" }],
    }),

    getProducts: build.query<ProductListResponse, ProductFilters>({
      query: (params) => ({ url: "products", params: { ...params, limit: PAGE_SIZE } }),
      transformResponse: (response: ApiResponse<ProductListResponse>) => response.data,
      providesTags: (result) => [
        ...(result?.items.map(({ id }) => ({ type: "Product" as const, id })) ?? []),
        { type: "Product" as const, id: "LIST" },
      ],
    }),

    getOwnerProducts: build.query<ProductSummary[], { ownerId: string; excludeId: string }>({
      query: ({ ownerId, excludeId }) => ({ url: `products/owner/${ownerId}`, params: { excludeId } }),
      transformResponse: (response: ApiResponse<ProductSummary[]>) => response.data,
      providesTags: [{ type: "Product", id: "LIST" }],
    }),

    getProduct: build.query<ProductDetail, string>({
      query: (id) => `products/${id}`,
      transformResponse: (response: ApiResponse<ProductDetail>) => response.data,
      providesTags: (_result, _error, id) => [{ type: "Product", id }],
    }),

    getProductContact: build.query<OwnerContact, string>({
      query: (id) => `products/${id}/contact`,
      transformResponse: (response: ApiResponse<OwnerContact>) => response.data,
    }),

    getMyProducts: build.query<MyListing[], void>({
      query: () => "products/mine",
      transformResponse: (response: ApiResponse<MyListing[]>) => response.data,
      providesTags: (result) => [
        ...(result?.map(({ id }) => ({ type: "Product" as const, id })) ?? []),
        { type: "Product" as const, id: "MINE" },
      ],
    }),

    getManagedProduct: build.query<ProductDetail, string>({
      query: (id) => `products/${id}/manage`,
      transformResponse: (response: ApiResponse<ProductDetail>) => response.data,
      providesTags: (_result, _error, id) => [{ type: "Product", id }],
    }),

    createProduct: build.mutation<MyListing, CreateProductRequest>({
      query: (input) => ({ url: "products", method: "POST", body: toProductFormData(input) }),
      transformResponse: (response: ApiResponse<MyListing>) => response.data,
      invalidatesTags: [
        { type: "Product", id: "MINE" },
        { type: "Product", id: "LIST" },
        { type: "Product", id: "RECENT" },
        { type: "Category", id: "LIST" },
      ],
    }),

    updateProduct: build.mutation<MyListing, { id: string; input: UpdateProductRequest }>({
      query: ({ id, input }) => ({ url: `products/${id}`, method: "PATCH", body: toProductFormData(input) }),
      transformResponse: (response: ApiResponse<MyListing>) => response.data,
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Product", id },
        { type: "Product", id: "MINE" },
        { type: "Product", id: "LIST" },
        { type: "Product", id: "RECENT" },
        { type: "Category", id: "LIST" },
      ],
    }),

    deleteProduct: build.mutation<null, string>({
      query: (id) => ({ url: `products/${id}`, method: "DELETE" }),
      transformResponse: (response: ApiResponse<null>) => response.data,
      invalidatesTags: (_result, _error, id) => [
        { type: "Product", id },
        { type: "Product", id: "MINE" },
        { type: "Product", id: "LIST" },
        { type: "Product", id: "RECENT" },
        { type: "Category", id: "LIST" },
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
  useGetProductQuery,
  useGetProductContactQuery,
  useGetMyProductsQuery,
  useGetManagedProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
