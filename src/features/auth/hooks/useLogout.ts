"use client";

import { useRouter } from "next/navigation";
import { useLogoutMutation } from "../api/authApi";

export function useLogout() {
  const router = useRouter();
  const [logoutRequest, { isLoading }] = useLogoutMutation();

  const logout = async () => {
    try {
      await logoutRequest().unwrap();
      router.replace("/");
    } catch {
      /* still logged in; the menu stays available for another try */
    }
  };

  return { logout, isLoading };
}