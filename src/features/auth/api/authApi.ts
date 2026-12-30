import { baseApi } from "@/store/api/baseApi";
import type { AuthUser, LoginRequest, RegisterRequest } from "../types";

interface AuthApiResponse<T> {
  success: true;
  data: T;
}

/**
 * Cookie-backed session endpoints. The API envelope is unwrapped so auth hooks
 * continue to receive AuthUser directly.
 */
export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query<AuthUser, void>({
      query: () => "auth/me",
      transformResponse: (response: AuthApiResponse<AuthUser>) => response.data,
      providesTags: [{ type: "Auth", id: "ME" }],
    }),

    login: build.mutation<AuthUser, LoginRequest>({
      query: (body) => ({ url: "auth/login", method: "POST", body }),
      transformResponse: (response: AuthApiResponse<AuthUser>) => response.data,
      invalidatesTags: [{ type: "Auth", id: "ME" }],
    }),

    register: build.mutation<AuthUser, RegisterRequest>({
      query: (body) => ({ url: "auth/register", method: "POST", body }),
      transformResponse: (response: AuthApiResponse<AuthUser>) => response.data,
      invalidatesTags: [{ type: "Auth", id: "ME" }],
    }),

    logout: build.mutation<null, void>({
      query: () => ({ url: "auth/logout", method: "POST" }),
      transformResponse: (response: AuthApiResponse<null>) => response.data,
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          // Drop every cached response so nothing from this session (e.g. contact numbers) survives.
          dispatch(baseApi.util.resetApiState());
        } catch {
          /* logout failed: the session is still valid, so keep the cache */
        }
      },
    }),
  }),
});

export const { useGetMeQuery, useLoginMutation, useRegisterMutation, useLogoutMutation } = authApi;