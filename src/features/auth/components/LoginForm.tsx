"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Alert, Button, CircularProgress, Stack } from "@mui/material";
import { FormTextField } from "@/components/form/FormTextField";
import { PasswordField } from "@/components/form/PasswordField";
import { getErrorMessage } from "@/utils/apiError";
import { useLoginMutation } from "../api/authApi";
import { useRedirectIfAuthenticated } from "../hooks/useRedirectIfAuthenticated";
import { loginSchema, type LoginFormValues } from "../schemas";

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [login, { isLoading }] = useLoginMutation();
  const [formError, setFormError] = useState<string | null>(null);
  const alreadyLoggedIn = useRedirectIfAuthenticated(next);

  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      await login(values).unwrap();
      router.replace(next);
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  });

  if (alreadyLoggedIn) return null;

  return (
    <Stack component="form" spacing={2} onSubmit={onSubmit} noValidate>
      {formError && <Alert severity="error">{formError}</Alert>}
      <FormTextField control={control} name="email" label="Email" type="email" autoComplete="email" />
      <PasswordField control={control} name="password" label="Password" autoComplete="current-password" />
      <Button
        type="submit"
        variant="contained"
        size="large"
        disabled={isLoading}
        startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : undefined}
      >
        {isLoading ? "Logging in…" : "Log in"}
      </Button>
    </Stack>
  );
}