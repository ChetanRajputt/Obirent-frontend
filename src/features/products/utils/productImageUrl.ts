import { env } from "@/config/env";

export function getProductImageUrl(imagePath: string): string {
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return new URL(imagePath, env.apiBaseUrl).toString();
}
