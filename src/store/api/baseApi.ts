import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { env } from "@/config/env";

export const baseApi = createApi({
  reducerPath: "api",
  // Cookie-based session: the browser attaches the httpOnly cookie, so no header logic is needed.
  baseQuery: fetchBaseQuery({ baseUrl: env.apiBaseUrl, credentials: "include" }),
  tagTypes: ["Auth", "User", "Product", "Category", "Plan", "Subscription", "Payment", "Enquiry", "Wishlist", "Admin"],
  endpoints: () => ({}),
});