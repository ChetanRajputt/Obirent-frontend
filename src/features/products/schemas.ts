import * as yup from "yup";
import { LOCATIONS, type LocationName } from "@/config/locations";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE_MB, MAX_IMAGES, RENTAL_PERIOD_OPTIONS } from "./constants";
import type { RentalPeriod } from "./types";

// "" from an empty input becomes null, so "no value" is explicit rather than NaN.
const optionalPrice = () =>
  yup
    .number()
    .typeError("Enter a valid number")
    .min(0, "Must be 0 or more")
    .nullable()
    .transform((value, original) => (original === "" ? null : value));

const MAX_IMAGE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;

export const productFormSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title is too long")
    .required("Title is required"),
  description: yup
    .string()
    .trim()
    .min(20, "Describe the item in at least 20 characters")
    .max(2000, "Description is too long")
    .required("Description is required"),
  categoryId: yup.string().required("Select a category"),
  price: yup
    .number()
    .transform((value, original) => (original === "" ? undefined : value))
    .typeError("Enter a valid price")
    .positive("Price must be greater than 0")
    .required("Price is required"),
  pricePeriod: yup
    .mixed<RentalPeriod>()
    .oneOf(
      RENTAL_PERIOD_OPTIONS.map((option) => option.value),
      "Select a rental period",
    )
    .required("Select a rental period"),
  securityDeposit: optionalPrice(),
  city: yup.mixed<LocationName>().oneOf(LOCATIONS, "Select a city").required("Select a city"),
  isAvailable: yup.boolean().required(),
  images: yup
    .array(yup.mixed<File>().required())
    .required()
    .min(1, "Add at least one photo")
    .max(MAX_IMAGES, `You can add up to ${MAX_IMAGES} photos`)
    .test("file-type", "Only JPG, PNG or WebP images are allowed", (files) =>
      (files ?? []).every((file) => (ACCEPTED_IMAGE_TYPES as readonly string[]).includes(file.type)),
    )
    .test("file-size", `Each photo must be under ${MAX_IMAGE_SIZE_MB} MB`, (files) =>
      (files ?? []).every((file) => file.size <= MAX_IMAGE_BYTES),
    ),
});

export type ProductFormValues = yup.InferType<typeof productFormSchema>;

export const priceRangeSchema = yup.object({
  minPrice: optionalPrice(),
  maxPrice: optionalPrice().test("max-gte-min", "Max must be at least min", function (value) {
    const { minPrice } = this.parent as { minPrice?: number | null };
    return value == null || minPrice == null || value >= minPrice;
  }),
});

export type PriceRangeValues = yup.InferType<typeof priceRangeSchema>;