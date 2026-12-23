import type { RentalPeriod } from "./types";

export const PAGE_SIZE = 8;

export const MAX_IMAGES = 5;
export const MAX_IMAGE_SIZE_MB = 5;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export const RENTAL_PERIOD_OPTIONS: ReadonlyArray<{ value: RentalPeriod; label: string }> = [
  { value: "hour", label: "Per hour" },
  { value: "day", label: "Per day" },
  { value: "week", label: "Per week" },
  { value: "month", label: "Per month" },
];