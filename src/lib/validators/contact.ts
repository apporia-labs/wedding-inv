import { z } from "zod";
import { COPY } from "@/lib/copy";

export const contactSchema = z
  .object({
    name: z.string().trim().min(2, COPY.contact.errors.nameRequired),
    email: z.string().trim().email(COPY.contact.errors.emailInvalid),
    subject: z.string().trim().min(3, COPY.contact.errors.subjectRequired),
    message: z.string().trim().min(24, COPY.contact.errors.messageRequired),
    consent: z.boolean(),
  })
  .refine((value) => value.consent, {
    message: COPY.contact.errors.consentRequired,
    path: ["consent"],
  });

export type ContactValues = z.infer<typeof contactSchema>;
