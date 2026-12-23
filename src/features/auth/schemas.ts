import * as yup from "yup";

const email = yup.string().trim().lowercase().email("Enter a valid email address").required("Email is required");

// Login deliberately doesn't enforce password rules, so it never hints at what a valid password looks like.
export const loginSchema = yup.object({
  email,
  password: yup.string().required("Password is required"),
});

export const registerSchema = yup.object({
  name: yup.string().trim().min(2, "Enter your full name").max(60, "Name is too long").required("Name is required"),
  email,
  phone: yup
    .string()
    .trim()
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")
    .required("Mobile number is required"),
  password: yup
    .string()
    .min(8, "Use at least 8 characters")
    .matches(/[A-Za-z]/, "Include at least one letter")
    .matches(/\d/, "Include at least one number")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Confirm your password"),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;
export type RegisterFormValues = yup.InferType<typeof registerSchema>;