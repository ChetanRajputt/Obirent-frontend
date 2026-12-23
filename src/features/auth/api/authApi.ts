import { baseApi } from "@/store/api/baseApi";
import { getMockSessionUser, mockLogin, mockLogout, mockRegister } from "../mock/session";
import type { AuthUser, LoginRequest, RegisterRequest } from "../types";

const wait = () => new Promise((resolve) => setTimeout(resolve, 300));

/**
 * TEMPORARY: queryFn + mock session. The real endpoints are:
 *   GET /auth/me, POST /auth/login, POST /auth/register, POST /auth/logout
 * Replace each queryFn with `query`; hooks, tags and components stay unchanged.
 */
export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query<AuthUser, void>({
      queryFn: async () => {
        await wait();
        const user = getMockSessionUser();
        return user ? { data: user } : { error: { status: 401, data: { message: "Not authenticated" } } };
      },
      providesTags: [{ type: "Auth", id: "ME" }],
    }),

    login: build.mutation<AuthUser, LoginRequest>({
      queryFn: async ({ email, password }) => {
        await wait();
        const user = mockLogin(email, password);
        return user ? { data: user } : { error: { status: 401, data: { message: "Invalid email or password" } } };
      },
      invalidatesTags: [{ type: "Auth", id: "ME" }],
    }),

    register: build.mutation<AuthUser, RegisterRequest>({
      queryFn: async (body) => {
        await wait();
        const result = mockRegister(body);
        return result === "EMAIL_TAKEN"
          ? { error: { status: 409, data: { message: "An account with this email already exists" } } }
          : { data: result };
      },
      invalidatesTags: [{ type: "Auth", id: "ME" }],
    }),

    logout: build.mutation<null, void>({
      queryFn: async () => {
        await wait();
        mockLogout();
        return { data: null };
      },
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