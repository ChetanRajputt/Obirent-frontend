const AUTH_PAGES = ["/login", "/register"];

/** Only allows same-site relative paths. Anything else (absolute URLs, //host, auth pages) falls back. */
export function safeRedirect(next: string | null | undefined, fallback = "/"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return fallback;
  if (AUTH_PAGES.some((page) => next === page || next.startsWith(`${page}?`) || next.startsWith(`${page}/`))) {
    return fallback;
  }
  return next;
}