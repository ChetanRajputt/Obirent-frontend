"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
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
import { useCreateProductMutation, useGetCategoriesQuery } from "../../api/productsApi";
import { RENTAL_PERIOD_OPTIONS } from "../../constants";
import { productFormSchema, type ProductFormValues } from "../../schemas";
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

export function ProductForm() {
  const router = useRouter();
  const { data: categories, isLoading: categoriesLoading } = useGetCategoriesQuery();
  const [createProduct, { isLoading }] = useCreateProductMutation();
  const [formError, setFormError] = useState<string | null>(null);

  const { control, handleSubmit, trigger } = useForm<ProductFormValues>({
    resolver: yupResolver(productFormSchema),
    defaultValues: { title: "", description: "", pricePeriod: "day", isAvailable: true, images: [] },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await createProduct({ ...values, securityDeposit: values.securityDeposit ?? null }).unwrap();
      router.push("/dashboard/listings?created=1");
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  });

  return (
    <Stack component="form" spacing={3} onSubmit={onSubmit} noValidate>
      {formError && <Alert severity="error">{formError}</Alert>}

      <FormSection title="Basic details" description="Help renters understand what they are getting.">
        <FormTextField control={control} name="title" label="Title" placeholder="e.g. Sony A7 III mirrorless camera" />
        <FormTextField control={control} name="description" label="Description" multiline minRows={5} />
        <FormTextField control={control} name="categoryId" label="Category" select disabled={categoriesLoading}>
          {categories?.map((category) => (
            <MenuItem key={category.id} value={category.id}>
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
                void trigger("images"); // validate type, size and count immediately, not only on submit
              }}
              error={fieldState.error?.message}
              disabled={isLoading}
            />
          )}
        />
      </FormSection>

      <Stack direction="row" sx={{ justifyContent: "flex-end" }} spacing={1.5}>
        <Button href="/dashboard/listings" color="inherit" disabled={isLoading}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : undefined}
        >
          {isLoading ? "Publishing…" : "Publish listing"}
        </Button>
      </Stack>
    </Stack>
  );
}