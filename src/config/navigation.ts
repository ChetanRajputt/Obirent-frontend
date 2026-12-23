export const mainNav = [
  { label: "Browse", href: "/products" },
  { label: "Plans", href: "/plans" },
] as const;

export const footerNav = {
  Marketplace: [
    { label: "Browse products", href: "/products" },
    { label: "Subscription plans", href: "/plans" },
    { label: "List an item", href: "/dashboard/listings/new" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Terms of service", href: "/terms" },
    { label: "Privacy policy", href: "/privacy" },
  ],
} as const;