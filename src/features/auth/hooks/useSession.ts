"use client";

import { useGetMeQuery } from "../api/authApi";

/** Single place that answers "who is logged in?". A 401 simply means no session, so it is not treated as an error. */
export function useSession() {
  const { data, isLoading } = useGetMeQuery();
  return { user: data ?? null, isAuthenticated: Boolean(data), isLoading };
}
