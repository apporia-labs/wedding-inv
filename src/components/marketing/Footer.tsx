import Link from "next/link";
import { COPY } from "@/lib/copy";

const FOOTER_LINKS = [
  { label: COPY.footer.links.designs, href: "/tasarimlar" },
  { label: COPY.footer.links.howItWorks, href: "/nasil-calisir" },
  { label: COPY.footer.links.pricing, href: "/fiyatlar" },
  { label: COPY.footer.links.reviews, href: "/yorumlar" },
  { label: COPY.footer.links.contact, href: "/iletisim" },
];

const SOCIAL_LINKS = [
  {
    label: COPY.footer.social.instagram,
    href: COPY.contact.cards.social.items[0].href,
  },
  {
    label: COPY.footer.social.tiktok,
    href: COPY.contact.cards.social.items[1].href,
  },
];

const LEGAL_LINKS = [
  { label: COPY.footer.legal.terms, href: "/kullanim-sartlari" },
  { label: COPY.footer.legal.privacy, href: "/gizlilik-politikasi" },
  { label: COPY.footer.legal.kvkk, href: "/kvkk-aydinlatma" },
  { label: COPY.footer.legal.cookies, href: "/cerez-politikasi" },
  { label: COPY.footer.legal.distance, href: "/mesafeli-satis-sozlesmesi" },
  { label: COPY.footer.legal.refund, href: "/iade-politikasi" },
];

export function Footer() {
  return (
    <footer className="border-t border-mk-border bg-linen-50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 md:px-16">
        {/* Top section */}
        <div className="grid gap-14 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="font-heading text-xl font-semibold text-stone-900"
            >
              {COPY.brand.name}
            </Link>
            <p className="mt-3 font-body text-sm text-stone-500">
              {COPY.footer.tagline}
            </p>
            {/* Social */}
            <div className="mt-6 flex items-center gap-5">
              {SOCIAL_LINKS.map((link, index) => (
                <div key={link.label} className="flex items-center gap-5">
                  {index > 0 && <span className="text-linen-300">·</span>}
                  <a
                    href={link.href}
                    rel="noreferrer"
                    target="_blank"
                    className="font-body text-xs font-medium uppercase tracking-wider text-stone-400 transition-colors hover:text-sage-500"
                    aria-label={link.label}
                  >
                    {link.label}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-5 font-body text-xs font-semibold uppercase tracking-wider text-stone-400">
              Bağlantılar
            </h3>
            <ul className="space-y-3.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-stone-600 transition-colors hover:text-stone-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 font-body text-xs font-semibold uppercase tracking-wider text-stone-400">
              Yasal
            </h3>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-stone-500 transition-colors hover:text-stone-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-10 font-body text-xs text-stone-400">
              {COPY.footer.contact}{" "}
              <a href={COPY.contact.cards.email.href} className="underline">
                {COPY.contact.cards.email.value}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center gap-3 border-t border-mk-border pt-10 md:flex-row md:justify-between">
          <p className="font-body text-xs text-stone-400">
            {COPY.footer.copyright}
          </p>
          <p className="font-body text-xs text-stone-400">
            {COPY.footer.madeWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
