import { z } from "zod";

export const purchaseNamesSchema = z.object({
  brideName: z.string().trim().min(1, "Gelin adı gereklidir."),
  groomName: z.string().trim().min(1, "Damat adı gereklidir."),
});

export const purchaseOrderSchema = z
  .object({
    firstName: z.string().trim().min(1, "İsim gereklidir."),
    lastName: z.string().trim().min(1, "Soyisim gereklidir."),
    email: z.string().trim().email("Geçerli bir e-posta girin."),
    emailConfirm: z.string().trim().email("Geçerli bir e-posta girin."),
    phone: z.string().trim().min(10, "Telefon numarası gereklidir."),
    acceptTerms: z.boolean(),
    acceptPrivacy: z.boolean(),
    acceptDistance: z.boolean(),
    couponCode: z.string().trim().optional(),
  })
  .refine((value) => value.email === value.emailConfirm, {
    message: "E-posta adresleri eşleşmiyor.",
    path: ["emailConfirm"],
  })
  .refine((value) => value.acceptTerms && value.acceptPrivacy && value.acceptDistance, {
    message: "Devam etmek için zorunlu onayları tamamlayın.",
    path: ["acceptTerms"],
  });

export type PurchaseNamesValues = z.infer<typeof purchaseNamesSchema>;
export type PurchaseOrderValues = z.infer<typeof purchaseOrderSchema>;
