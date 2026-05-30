"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { COPY } from "@/lib/copy";

type NavLink = {
  label: string;
  href: string;
  matchers?: string[];
};

const NAV_LINKS: NavLink[] = [
  { label: COPY.nav.designs, href: "/tasarimlar", matchers: ["/demo"] },
  { label: COPY.nav.howItWorks, href: "/nasil-calisir" },
  { label: COPY.nav.pricing, href: "/fiyatlar", matchers: ["/satin-al"] },
  { label: COPY.nav.reviews, href: "/yorumlar" },
];

function isLinkActive(pathname: string, link: NavLink) {
  return [link.href, ...(link.matchers ?? [])].some((prefix) => {
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const hasElevatedSurface = scrolled || mobileOpen;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all"
      style={{ transitionDuration: "var(--primitive-duration-base)" }}
    >
      <div className="w-full">
        <nav
          className={cn(
            "relative border-b transition-all",
            "bg-[#FCFBF9]/80 backdrop-blur-xl",
            hasElevatedSurface
              ? "border-[#D8D0C5] bg-[#FCFBF9]/95 shadow-sm"
              : "border-transparent"
          )}
        >
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />
          <div className="flex items-center justify-between gap-4 px-6 py-4 md:px-12 lg:px-16">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="group flex min-w-0 items-center gap-3 py-1.5 focus-visible:outline-none"
              id="nav-logo"
            >
              <span className="min-w-0">
                <span className="block truncate font-heading text-xl font-light tracking-[0.2em] uppercase text-[#1A1514] sm:text-2xl">
                  {COPY.brand.name}
                </span>
                <span className="hidden font-body text-[9px] uppercase tracking-[0.3em] text-[#8C8276] lg:block mt-0.5">
                  {COPY.brand.tagline}
                </span>
              </span>
            </Link>

            <div className="hidden flex-1 justify-center px-6 md:flex lg:px-10">
              <ul className="flex items-center gap-8 lg:gap-12">
                {NAV_LINKS.map((link) => {
                  const active = isLinkActive(pathname, link);

                  return (
                    <li key={link.href} className="flex items-center gap-8 lg:gap-12">
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group relative inline-flex items-center py-2 font-body text-[10px] font-bold uppercase tracking-[0.15em] transition-all",
                          "focus-visible:outline-none",
                          active
                            ? "text-[#1A1514]"
                            : "text-[#8C8276] hover:text-[#1A1514]"
                        )}
                        style={{
                          transitionDuration: "var(--primitive-duration-fast)",
                        }}
                      >
                        <span>{link.label}</span>
                        <span
                          className={cn(
                            "absolute inset-x-0 -bottom-1 h-[1px] transition-all",
                            active
                              ? "bg-[#1A1514] opacity-100"
                              : "bg-[#1A1514] opacity-0 group-hover:opacity-100"
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="hidden items-center gap-8 md:flex">
              <Link
                href="/girisyap"
                className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1514] hover:text-[#8C8276] transition-colors focus-visible:outline-none"
                id="nav-login"
              >
                {COPY.nav.login}
              </Link>
              <Link
                href="/tasarimlar"
                className="inline-flex items-center justify-center border border-[#1A1514] bg-[#1A1514] px-6 py-2.5 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-transparent hover:text-[#1A1514] focus-visible:outline-none"
                id="nav-cta"
              >
                {COPY.nav.cta}
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen((open) => !open)}
              className={cn(
                "relative flex h-11 w-11 items-center justify-center rounded-full border bg-white/88 md:hidden",
                "border-linen-200 text-stone-800 shadow-sm transition-all hover:border-stone-300 hover:bg-white",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-300"
              )}
              aria-expanded={mobileOpen}
              aria-label={COPY.nav.mobileMenu}
              id="nav-hamburger"
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={cn(
                    "block h-0.5 w-5 bg-current transition-all duration-300",
                    mobileOpen && "translate-y-2 rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-5 bg-current transition-all duration-300",
                    mobileOpen && "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-5 bg-current transition-all duration-300",
                    mobileOpen && "-translate-y-2 -rotate-45"
                  )}
                />
              </div>
            </button>
          </div>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 ease-out md:hidden",
              mobileOpen
                ? "max-h-[32rem] opacity-100"
                : "max-h-0 opacity-0"
            )}
          >
            <div className="bg-[#FCFBF9] border-t border-[#D8D0C5] px-6 py-6 pb-8 flex flex-col gap-6">
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => {
                  const active = isLinkActive(pathname, link);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center py-3 border-b border-[#EAE3D9] transition-all",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-300",
                        active
                          ? "text-[#1A1514] border-[#1A1514]"
                          : "text-[#8C8276] hover:text-[#1A1514]"
                      )}
                    >
                      <span className="font-heading text-xl uppercase tracking-widest font-light">
                        {link.label}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 mt-4">
                <Link
                  href="/girisyap"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center border border-[#1A1514] bg-transparent px-5 py-3.5 font-body text-[11px] font-bold tracking-[0.2em] uppercase text-[#1A1514] transition-all hover:bg-[#1A1514] hover:text-white"
                >
                  {COPY.nav.login}
                </Link>
                <Link
                  href="/tasarimlar"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center border border-[#1A1514] bg-[#1A1514] px-5 py-3.5 font-body text-[11px] font-bold tracking-[0.2em] uppercase text-white transition-all hover:bg-transparent hover:text-[#1A1514]"
                >
                  {COPY.nav.cta}
                </Link>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
