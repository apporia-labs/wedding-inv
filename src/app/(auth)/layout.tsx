import Link from "next/link";
import { COPY } from "@/lib/copy";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[radial-gradient(circle_at_15%_15%,rgba(226,235,226,0.95),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.82),transparent_24%),linear-gradient(180deg,#fffdf9_0%,#f8f1e8_100%)]">
      <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(181,168,152,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(181,168,152,0.08)_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="pointer-events-none absolute left-[-8rem] top-28 h-72 w-72 rounded-full bg-sage-100/80 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-6rem] right-[-2rem] h-80 w-80 rounded-full bg-linen-200/80 blur-3xl" />

      <header className="relative z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6 sm:px-8 md:px-10 lg:px-12">
          <Link
            className="inline-flex items-center gap-3 rounded-full border border-white/80 bg-white/76 px-4 py-2 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            href="/"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-linen-100 text-stone-700">
              <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
                <path
                  d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                />
                <path
                  d="m6 8 4.84 4.03a1.8 1.8 0 0 0 2.32 0L18 8"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                />
              </svg>
            </span>
            <span>
              <span className="block font-heading text-xl font-light text-stone-900">
                {COPY.brand.name}
              </span>
              <span className="block font-body text-[11px] uppercase tracking-[0.18em] text-stone-400">
                {COPY.brand.tagline}
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              className="inline-flex items-center justify-center rounded-full border border-linen-300 bg-white/65 px-4 py-2.5 font-body text-sm font-medium text-stone-700 transition-all hover:-translate-y-0.5 hover:border-stone-400 hover:text-stone-900"
              href="/tasarimlar"
            >
              {COPY.auth.layout.browseThemes}
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-full bg-stone-900 px-4 py-2.5 font-body text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-stone-700"
              href="/"
            >
              {COPY.auth.layout.backHome}
            </Link>
          </div>
        </div>
      </header>

      {children}
    </div>
  );
}
