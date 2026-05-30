import { clsx, type ClassValue } from "clsx";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

/** 
 * Root Cause Fix: Removed twMerge.
 * Tailwind v4 classes were being stripped by tailwind-merge v3.
 * Using only clsx is safe and prevents class disappearance.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** Format date as "20 Eylül 2026" */
export function formatWeddingDate(date: Date | string): string {
  return format(new Date(date), "d MMMM yyyy", { locale: tr });
}

/** Turkish-aware slugify: "Ayşegül ve Emre" → "aysegul-ve-emre" */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
