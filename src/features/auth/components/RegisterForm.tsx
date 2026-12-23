"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Alert, Button, CircularProgress, InputAdornment, Stack } from "@mui/material";
import { FormTextField } from "@/components/form/FormTextField";
import { PasswordField } from "@/components/form/PasswordField";
import { getErrorMessage, getErrorStatus } from "@/utils/apiError";
import { useRegisterMutation } from "../api/authApi";
import { useRedirectIfAuthenticated } from "../hooks/useRedirectIfAuthenticated";
import { registerSchema, type RegisterFormValues } from "../schemas";

export function RegisterForm({ next }: { next: string }) {
  const router = useRouter();
  const [registerUser, { isLoading }] = useRegisterMutation();
  const [formError, setFormError] = useState<string | null>(null);
  const alreadyLoggedIn = useRedirectIfAuthenticated(next);

  const { control, handleSubmit, setError } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
    defaultValues: { name: "", email: "", phone: "", password: "", confirmPassword: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      // confirmPassword is a frontend-only field and is not sent.
      await registerUser({
        name: values.name,
        email: values.email,
        phone: values.phone,
        password: values.password,
      }).unwrap();
      router.replace(next);
    } catch (error) {
      if (getErrorStatus(error) === 409) {
        setError("email", { message: getErrorMessage(error) }); // a conflict belongs on the field that caused it
      } else {
        setFormError(getErrorMessage(error));
      }
    }
  });

  if (alreadyLoggedIn) return null;

  return (
    <Stack component="form" spacing={2} onSubmit={onSubmit} noValidate>
      {formError && <Alert severity="error">{formError}</Alert>}
      <FormTextField control={control} name="name" label="Full name" autoComplete="name" />
      <FormTextField control={control} name="email" label="Email" type="email" autoComplete="email" />
      <FormTextField
        control={control}
        name="phone"
        label="Mobile number"
        type="tel"
        autoComplete="tel-national"
        helperText="Shown only to logged-in users who contact you about a listing."
        slotProps={{
          input: { startAdornment: <InputAdornment position="start">+91</InputAdornment> },
          htmlInput: { maxLength: 10, inputMode: "numeric" },
        }}
      />
      <PasswordField
        control={control}
        name="password"
        label="Password"
        autoComplete="new-password"
        helperText="At least 8 characters, with a letter and a number."
      />
      <PasswordField control={control} name="confirmPassword" label="Confirm password" autoComplete="new-password" />
      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={isLoading}
        startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : undefined}
      >
        {isLoading ? "Creating account…" : "Create account"}
      </Button>
    </Stack>
  );
}