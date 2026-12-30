import { baseApi } from "@/store/api/baseApi";
import type { AdminUser, ApiResponse } from "../types";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminUsers: build.query<AdminUser[], void>({
      query: () => "admin/users",
      transformResponse: (response: ApiResponse<AdminUser[]>) => response.data,
      providesTags: [{ type: "Admin", id: "USERS" }],
    }),

    setUserBlocked: build.mutation<AdminUser, { id: string; isBlocked: boolean }>({
      query: ({ id, isBlocked }) => ({ url: `admin/users/${id}/block`, method: "PATCH", body: { isBlocked } }),
      transformResponse: (response: ApiResponse<AdminUser>) => response.data,
      invalidatesTags: [{ type: "Admin", id: "USERS" }, { type: "Product", id: "LIST" }],
    }),
  }),
});

export const { useGetAdminUsersQuery, useSetUserBlockedMutation } = adminApi;
