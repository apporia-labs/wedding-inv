"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { COPY } from "@/lib/copy";

export function HeroSection() {
  return (
    <section
      className="relative flex min-h-[90dvh] flex-col items-center justify-center overflow-hidden px-8 pt-32 pb-12 text-center md:px-24 md:pt-40 md:pb-16 lg:px-32"
      id="hero"
      style={{ backgroundImage: "url('/images/hero.png')", backgroundSize: 'cover', backgroundPosition: 'center 20%' }}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(26,21,20,0.1),rgba(26,21,20,0.9))]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl pt-20">
        {/* Badge with Flourish */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3"
        >
          <span className="h-px w-6 bg-white/40" />
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.25em] text-white/80">
            {COPY.home.hero.badge}
          </span>
          <span className="h-px w-6 bg-white/40" />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="mx-auto mt-10 max-w-3xl font-heading text-[2.75rem] leading-[1.05] font-light tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {COPY.home.hero.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mx-auto mt-8 max-w-xl font-body text-base leading-[1.8] text-white/80 sm:text-lg md:text-xl md:leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {COPY.home.hero.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-14 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-6"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link
            href="/tasarimlar"
            className={cn(
              "inline-flex w-full items-center justify-center rounded-none px-12 py-5 font-body text-[10px] uppercase tracking-[0.2em] font-bold sm:w-auto",
              "bg-white text-[#1A1514] border border-white",
              "transition-all hover:bg-transparent hover:text-white"
            )}
            id="hero-cta-primary"
          >
            {COPY.home.hero.ctaPrimary}
          </Link>
          <Link
            href="/tasarimlar"
            className={cn(
              "inline-flex w-full items-center justify-center rounded-none border border-white/40 px-12 py-5 font-body text-[10px] uppercase tracking-[0.2em] font-bold sm:w-auto",
              "text-white bg-transparent",
              "transition-all hover:border-white hover:bg-white/10"
            )}
            id="hero-cta-secondary"
          >
            {COPY.home.hero.ctaSecondary}
          </Link>
        </motion.div>

        {/* CTA note */}
        <motion.div
          className="mt-8 flex items-center justify-center gap-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3 text-sage-400">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor" />
          </svg>
          <p className="font-body text-xs text-stone-400">
            {COPY.home.hero.ctaNote}
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="text-stone-300"
          >
            <path
              d="M12 5v14M5 12l7 7 7-7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
