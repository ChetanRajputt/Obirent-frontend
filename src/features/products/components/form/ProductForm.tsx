"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControlLabel,
  InputAdornment,
  MenuItem,
  Paper,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { FormTextField } from "@/components/form/FormTextField";
import { LOCATIONS } from "@/config/locations";
import { getErrorMessage } from "@/utils/apiError";
import { useGetMySubscriptionQuery } from "@/features/plans/api/plansApi";
import { useCreateProductMutation, useGetCategoriesQuery, useUpdateProductMutation } from "../../api/productsApi";
import { RENTAL_PERIOD_OPTIONS } from "../../constants";
import { productFormSchema, type ProductFormValues } from "../../schemas";
import type { ProductDetail } from "../../types";
import { ImageUploader } from "./ImageUploader";

const twoColumns = { display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } } as const;

function FormSection({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Paper component="section" variant="outlined" sx={{ p: { xs: 2.5, md: 3.5 } }}>
      <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {description}
        </Typography>
      )}
      <Stack spacing={2.5} sx={{ mt: 2.5 }}>
        {children}
      </Stack>
    </Paper>
  );
}

export function ProductForm({ initialProduct }: { initialProduct?: ProductDetail }) {
  const router = useRouter();
  const { data: categories, isLoading: categoriesLoading } = useGetCategoriesQuery();
  const {
    data: subscription,
    isLoading: subscriptionLoading,
    isError: subscriptionError,
    refetch: refetchSubscription,
  } = useGetMySubscriptionQuery();
  const [createProduct, { isLoading }] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();
  const [formError, setFormError] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | undefined>();
  const [existingImages, setExistingImages] = useState(initialProduct?.images ?? []);
  const isEditing = Boolean(initialProduct);
  const isSubmitting = isLoading || isUpdating;

  const { control, handleSubmit, trigger } = useForm<ProductFormValues, undefined, ProductFormValues>({
    resolver: yupResolver(productFormSchema),
    defaultValues: initialProduct
      ? {
          title: initialProduct.title,
          description: initialProduct.description,
          categoryId: initialProduct.categorySlug,
          price: initialProduct.price,
          pricePeriod: initialProduct.period,
          securityDeposit: initialProduct.securityDeposit,
          city: initialProduct.city,
          isAvailable: initialProduct.isAvailable,
          images: [],
        }
      : { title: "", description: "", pricePeriod: "day", isAvailable: true, images: [] },
  });

  if (!initialProduct && subscriptionLoading) {
    return <Box sx={{ display: "grid", placeItems: "center", py: 6 }}><CircularProgress aria-label="Checking subscription" /></Box>;
  }
  if (!initialProduct && subscriptionError) {
    return <Alert severity="error" action={<Button color="inherit" size="small" onClick={refetchSubscription}>Retry</Button>}>Your subscription status couldn&apos;t be checked.</Alert>;
  }
  if (!initialProduct && !subscription) {
    return (
      <Alert
        severity="warning"
        action={<Button color="inherit" href="/plans">Choose a plan</Button>}
      >
        An active plan is required to publish a listing.
      </Alert>
    );
  }

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    setPhotoError(undefined);
    const images = values.images ?? [];
    if (images.length + existingImages.length < 1) {
      setPhotoError("Add at least one photo");
      setFormError("Add at least one photo before saving.");
      return;
    }

    try {
      const input = {
        ...values,
        images,
        securityDeposit: values.securityDeposit ?? null,
      };
      if (initialProduct) {
        await updateProduct({
          id: initialProduct.id,
          input: { ...input, keepImages: existingImages },
        }).unwrap();
      } else {
        await createProduct(input).unwrap();
      }
      router.push(isEditing ? "/dashboard/listings" : "/dashboard/listings?created=1");
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  });

  return (
    <Stack component="form" spacing={3} onSubmit={onSubmit} noValidate>
      {formError && <Alert severity="error">{formError}</Alert>}
      {initialProduct && !subscriptionLoading && !subscription && (
        <Alert severity="warning">Your plan has expired. This listing is hidden from public results until you choose a new plan.</Alert>
      )}
      {categoriesLoading === false && !categories?.length && (
        <Alert severity="error">Categories could not be loaded. Please try again later.</Alert>
      )}

      <FormSection title="Basic details" description="Help renters understand what they are getting.">
        <FormTextField control={control} name="title" label="Title" placeholder="e.g. Sony A7 III mirrorless camera" />
        <FormTextField control={control} name="description" label="Description" multiline minRows={5} />
        <FormTextField control={control} name="categoryId" label="Category" select disabled={categoriesLoading}>
          {categories?.map((category) => (
            <MenuItem key={category.id} value={category.slug}>
              {category.name}
            </MenuItem>
          ))}
        </FormTextField>
      </FormSection>

      <FormSection title="Pricing">
        <Stack sx={twoColumns}>
          <FormTextField
            control={control}
            name="price"
            label="Rental price"
            type="number"
            slotProps={{
              input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> },
              htmlInput: { min: 0 },
            }}
          />
          <FormTextField control={control} name="pricePeriod" label="Charged" select>
            {RENTAL_PERIOD_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </FormTextField>
        </Stack>
        <FormTextField
          control={control}
          name="securityDeposit"
          label="Security deposit (optional)"
          type="number"
          helperText="Leave empty if no deposit is required."
          slotProps={{
            input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> },
            htmlInput: { min: 0 },
          }}
        />
      </FormSection>

      <FormSection title="Location and availability">
        <FormTextField control={control} name="city" label="City" select>
          {LOCATIONS.map((name) => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </FormTextField>
        <Controller
          name="isAvailable"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={<Switch checked={field.value} onChange={(e) => field.onChange(e.target.checked)} />}
              label="Available to rent right now"
            />
          )}
        />
      </FormSection>

      <FormSection title="Photos" description="Clear, well-lit photos get more enquiries.">
        <Controller
          name="images"
          control={control}
          render={({ field, fieldState }) => (
            <ImageUploader
              value={field.value ?? []}
              onChange={(files) => {
                field.onChange(files);
                setPhotoError(undefined);
                void trigger("images"); // validate type, size and count immediately, not only on submit
              }}
              existingImages={existingImages}
              onRemoveExisting={(image) => {
                setExistingImages((current) => current.filter((item) => item !== image));
                setPhotoError(undefined);
              }}
              error={fieldState.error?.message ?? photoError}
              disabled={isSubmitting}
            />
          )}
        />
      </FormSection>

      <Stack direction="row" sx={{ justifyContent: "flex-end" }} spacing={1.5}>
        <Button href="/dashboard/listings" color="inherit" disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined}
        >
          {isSubmitting ? (isEditing ? "Saving…" : "Publishing…") : isEditing ? "Save changes" : "Publish listing"}
        </Button>
      </Stack>
    </Stack>
  );
}