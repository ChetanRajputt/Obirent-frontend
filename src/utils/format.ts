import type { RentalPeriod } from "@/features/products/types";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatPrice = (amount: number) => currency.format(amount);

export const formatPriceWithPeriod = (amount: number, period: RentalPeriod) =>
  `${formatPrice(amount)} / ${period}`;

// timeZone: "UTC" stops date-only ISO strings from shifting a day depending on the server's timezone.
const dateFormatter = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" });

export const formatDate = (iso: string) => dateFormatter.format(new Date(iso));