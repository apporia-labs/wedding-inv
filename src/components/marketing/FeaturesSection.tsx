"use client";

import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import { LeafDecoration } from "./Decorations";

const ICONS = [
  <svg key="music" viewBox="0 0 48 48" fill="none" className="h-10 w-10">
    <path d="M20 38V12l18-6v26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="14" cy="38" r="6" stroke="currentColor" strokeWidth="2" />
    <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="2" />
  </svg>,
  <svg key="palette" viewBox="0 0 48 48" fill="none" className="h-10 w-10">
    <path d="M24 4C12.96 4 4 12.96 4 24s8.96 20 20 20c1.1 0 2-.9 2-2v-3.17c0-.53.21-1.04.59-1.41.72-.74.72-1.94-.02-2.67A9.96 9.96 0 0124 28c-5.52 0-10-4.48-10-10S18.48 8 24 8c5.52 0 10 4.48 10 10 0 2.76-2.24 5-5 5h-2c-1.1 0-2 .9-2 2 0 .47.16.9.44 1.24" stroke="currentColor" strokeWidth="2" />
    <circle cx="17" cy="18" r="2.5" fill="currentColor" />
    <circle cx="24" cy="14" r="2.5" fill="currentColor" />
    <circle cx="31" cy="18" r="2.5" fill="currentColor" />
    <circle cx="33" cy="25" r="2.5" fill="currentColor" />
  </svg>,
  <svg key="seal" viewBox="0 0 48 48" fill="none" className="h-10 w-10">
    <path d="M24 4l4 8 8-2-2 8 8 4-8 4 2 8-8-2-4 8-4-8-8 2 2-8-8-4 8-4-2-8 8 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="2" />
  </svg>,
  <svg key="envelope" viewBox="0 0 48 48" fill="none" className="h-10 w-10">
    <rect x="4" y="10" width="40" height="28" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M4 13l20 14 20-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

export function FeaturesSection() {
  return (
    <section className="relative bg-linen-50 py-16 md:py-24" id="features">
      {/* Botanical Background */}
      <LeafDecoration className="absolute left-[5%] top-1/4 h-48 w-48 opacity-10" />
      <LeafDecoration className="absolute right-[5%] bottom-1/4 h-48 w-48 rotate-180 opacity-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-8 sm:px-12 md:px-24">
        {COPY.home.features.map((feature, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={feature.title}
              className="mb-20 last:mb-0 grid items-center gap-12 md:grid-cols-2 md:gap-20 lg:gap-32"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              {/* Visual */}
              <div
                className={`flex items-center justify-center ${
                  isEven ? "md:order-1" : "md:order-2"
                }`}
              >
                <div className="relative">
                   {/* Decoration ring around visual */}
                  <div className="absolute -inset-6 border border-sage-100 rounded-full opacity-50" />
                  <div className="flex h-52 w-52 items-center justify-center rounded-[2.5rem] bg-white text-sage-400 shadow-xl border border-linen-100 sm:h-64 sm:w-64 md:h-72 md:w-72">
                    {ICONS[index]}
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className={isEven ? "md:order-2" : "md:order-1"}>
                <span className="mb-4 inline-block font-body text-[13px] font-semibold uppercase tracking-[0.2em] text-sage-500">
                  0{index + 1}
                </span>
                <h2 className="font-heading text-3xl font-light leading-tight text-stone-900 sm:text-4xl lg:text-5xl lg:leading-tight">
                  {feature.title}
                </h2>
                <p className="mt-6 font-body text-base leading-[1.8] text-stone-500 md:text-lg md:leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
