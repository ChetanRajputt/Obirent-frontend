import { baseApi } from "@/store/api/baseApi";
import type { ApiResponse, SubscriptionPlan, SubscriptionPlanInput, UserSubscription } from "../types";

export const plansApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPlans: build.query<SubscriptionPlan[], void>({
      query: () => "plans",
      transformResponse: (response: ApiResponse<SubscriptionPlan[]>) => response.data,
      providesTags: [{ type: "Plan", id: "PUBLIC" }],
    }),

    getMySubscription: build.query<UserSubscription | null, void>({
      query: () => "subscriptions/me",
      transformResponse: (response: ApiResponse<UserSubscription | null>) => response.data,
      providesTags: [{ type: "Subscription", id: "MINE" }],
    }),

    subscribeToPlan: build.mutation<UserSubscription, string>({
      query: (id) => ({ url: `plans/${id}/subscribe`, method: "POST" }),
      transformResponse: (response: ApiResponse<UserSubscription>) => response.data,
      invalidatesTags: [
        { type: "Subscription", id: "MINE" },
        { type: "Product", id: "LIST" },
        { type: "Product", id: "RECENT" },
        { type: "Product", id: "FEATURED" },
      ],
    }),

    getAdminPlans: build.query<SubscriptionPlan[], void>({
      query: () => "admin/plans",
      transformResponse: (response: ApiResponse<SubscriptionPlan[]>) => response.data,
      providesTags: [{ type: "Plan", id: "ADMIN" }],
    }),

    createPlan: build.mutation<SubscriptionPlan, SubscriptionPlanInput>({
      query: (body) => ({ url: "admin/plans", method: "POST", body }),
      transformResponse: (response: ApiResponse<SubscriptionPlan>) => response.data,
      invalidatesTags: [{ type: "Plan", id: "ADMIN" }, { type: "Plan", id: "PUBLIC" }],
    }),

    updatePlan: build.mutation<SubscriptionPlan, { id: string; input: SubscriptionPlanInput }>({
      query: ({ id, input }) => ({ url: `admin/plans/${id}`, method: "PATCH", body: input }),
      transformResponse: (response: ApiResponse<SubscriptionPlan>) => response.data,
      invalidatesTags: [{ type: "Plan", id: "ADMIN" }, { type: "Plan", id: "PUBLIC" }],
    }),

    deletePlan: build.mutation<null, string>({
      query: (id) => ({ url: `admin/plans/${id}`, method: "DELETE" }),
      transformResponse: (response: ApiResponse<null>) => response.data,
      invalidatesTags: [{ type: "Plan", id: "ADMIN" }, { type: "Plan", id: "PUBLIC" }],
    }),
  }),
});

export const {
  useGetPlansQuery,
  useGetMySubscriptionQuery,
  useSubscribeToPlanMutation,
  useGetAdminPlansQuery,
  useCreatePlanMutation,
  useUpdatePlanMutation,
  useDeletePlanMutation,
} = plansApi;
