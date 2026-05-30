import { z } from "zod";
import { COPY } from "@/lib/copy";

const emptyStringToUndefined = (value: unknown) =>
  value === "" ? undefined : value;

export function createRSVPSchema(maxGuests: 1 | 2 | null) {
  let guestCountSchema = z.coerce
    .number()
    .int()
    .min(1, COPY.rsvp.errors.guestCountMin);

  if (maxGuests) {
    guestCountSchema = guestCountSchema.max(maxGuests);
  }

  return z.object({
    fullName: z.string().trim().min(1, COPY.rsvp.errors.nameRequired),
    status: z.enum(["attending", "not_attending"], {
      error: COPY.rsvp.errors.attendanceRequired,
    }),
    guestCount: guestCountSchema,
    phone: z.preprocess(
      emptyStringToUndefined,
      z.string().min(7, COPY.rsvp.errors.invalidPhone).optional()
    ),
    email: z.preprocess(
      emptyStringToUndefined,
      z.string().email(COPY.rsvp.errors.invalidEmail).optional()
    ),
    note: z.string().optional(),
    allergies: z.array(z.string()).optional(),
  });
}

export type RSVPFormValues = z.infer<ReturnType<typeof createRSVPSchema>>;
