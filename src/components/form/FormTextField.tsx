"use client";

import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";
import { TextField, type TextFieldProps } from "@mui/material";

export type FormTextFieldProps<T extends FieldValues> = Omit<
  TextFieldProps,
  "name" | "defaultValue" | "value" | "onChange" | "onBlur"
> & {
  name: FieldPath<T>;
  control: Control<T>;
};

/** MUI TextField wired to React Hook Form: error state and message come from the field's validation result. */
export function FormTextField<T extends FieldValues>({ name, control, helperText, ...props }: FormTextFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { ref, value, ...field }, fieldState }) => (
        <TextField
          {...props}
          {...field}
          value={value ?? ""}
          inputRef={ref}
          error={Boolean(fieldState.error)}
          helperText={fieldState.error?.message ?? helperText}
        />
      )}
    />
  );
}