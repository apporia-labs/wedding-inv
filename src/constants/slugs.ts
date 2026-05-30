export const RESERVED_SLUGS = new Set([
  "demo",
  "panel",
  "girisyap",
  "kayitol",
  "fiyatlar",
  "tasarimlar",
  "nasil-calisir",
  "yorumlar",
  "iletisim",
  "satin-al",
  "api",
  "og",
  "kullanim-sartlari",
  "gizlilik-politikasi",
  "kvkk-aydinlatma",
  "cerez-politikasi",
  "mesafeli-satis-sozlesmesi",
  "iade-politikasi",
]);

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug);
}
