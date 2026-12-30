import { env } from "@/config/env";

const apiOrigin = new URL(env.apiBaseUrl).origin;

export function getProductImageUrl(imagePath: string): string {
  if (/^https?:\/\//i.test(imagePath)) return imagePath;
  return new URL(imagePath, env.apiBaseUrl).toString();
}

export function shouldBypassProductImageOptimization(imagePath: string): boolean {
  return imagePath.startsWith("/uploads/") || imagePath.startsWith(`${apiOrigin}/uploads/`);
}
