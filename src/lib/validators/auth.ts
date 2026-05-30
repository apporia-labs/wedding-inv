import { z } from "zod";
import { COPY } from "@/lib/copy";

export const loginSchema = z.object({
  email: z.string().trim().email(COPY.auth.errors.invalidEmail),
  password: z.string().trim().min(8, COPY.auth.errors.passwordMin),
});

export const signupSchema = z.object({
  firstName: z.string().trim().min(1, COPY.auth.errors.firstNameRequired),
  lastName: z.string().trim().min(1, COPY.auth.errors.lastNameRequired),
  brideName: z.string().trim().min(1, COPY.auth.errors.brideNameRequired),
  groomName: z.string().trim().min(1, COPY.auth.errors.groomNameRequired),
  email: z.string().trim().email(COPY.auth.errors.invalidEmail),
});

export const recoverySchema = z.object({
  email: z.string().trim().email(COPY.auth.errors.invalidEmail),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
export type RecoveryValues = z.infer<typeof recoverySchema>;
