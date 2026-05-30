import type { AllergyOption } from "@/types/rsvp";

export const ALLERGY_OPTIONS: Array<{ id: AllergyOption; label: string }> = [
  { id: "gluten_free", label: "Glutensiz" },
  { id: "lactose_free", label: "Laktozsuz" },
  { id: "vegetarian", label: "Vejetaryen" },
  { id: "vegan", label: "Vegan" },
  { id: "nut_allergy", label: "Fındık alerjisi" },
  { id: "seafood_allergy", label: "Deniz ürünleri alerjisi" },
  { id: "other", label: "Diğer" },
];
