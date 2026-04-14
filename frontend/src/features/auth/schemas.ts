import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup.string().email("Enter a valid email.").required("Email is required."),
  password: yup.string().required("Password is required.")
});

export const registerSchema = yup.object({
  first_name: yup.string().optional(),
  last_name: yup.string().optional(),
  email: yup.string().email("Enter a valid email.").required("Email is required."),
  password: yup.string().min(8, "Use at least 8 characters.").required("Password is required.")
});
