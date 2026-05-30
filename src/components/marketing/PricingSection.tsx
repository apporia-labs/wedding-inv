"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { COPY } from "@/lib/copy";

type TabType = "individual" | "business";

export function PricingSection({ showIntro = true }: { showIntro?: boolean }) {
  const [activeTab, setActiveTab] = useState<TabType>("individual");
  
  const plans = activeTab === "individual" ? COPY.pricing.plans : COPY.pricing.businessPlans;

  return (
    <section className="bg-[#FCFBF9] py-16 md:py-32" id="pricing">
      <div className="mx-auto max-w-7xl px-8 sm:px-12 md:px-24">
        {showIntro && (
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-5xl font-light text-[#1A1514] md:text-6xl">
              {COPY.home.pricing.title}
            </h2>
            <p className="mx-auto mt-6 max-w-lg font-body text-base md:text-lg leading-relaxed text-[#7A7268]">
              {COPY.home.pricing.subtitle}
            </p>
          </motion.div>
        )}

        {/* Tabs */}
        <div className="mb-16 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-[#D8D0C5] bg-white p-1.5 shadow-sm">
            <button
              onClick={() => setActiveTab("individual")}
              className={cn(
                "relative rounded-full px-8 py-3 font-body text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
                activeTab === "individual" ? "text-white" : "text-[#8C8276] hover:text-[#1A1514]"
              )}
            >
              {activeTab === "individual" && (
                <motion.div
                  layoutId="pricing-tab"
                  className="absolute inset-0 rounded-full bg-[#1A1514]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{COPY.pricing.tabs.individual}</span>
            </button>
            <button
              onClick={() => setActiveTab("business")}
              className={cn(
                "relative rounded-full px-8 py-3 font-body text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
                activeTab === "business" ? "text-white" : "text-[#8C8276] hover:text-[#1A1514]"
              )}
            >
              {activeTab === "business" && (
                <motion.div
                  layoutId="pricing-tab"
                  className="absolute inset-0 rounded-full bg-[#1A1514]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{COPY.pricing.tabs.business}</span>
            </button>
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid gap-10 md:grid-cols-3">
          <AnimatePresence mode="wait">
            {plans.map((plan, i) => {
              const isPremium = activeTab === "individual" ? plan.id === "premium" : plan.id === "organizer";
              
              return (
                <motion.div
                  key={`${activeTab}-${plan.id}`}
                  className={cn(
                    "relative flex flex-col border p-10 transition-all duration-500 hover:-translate-y-2 md:p-14",
                    isPremium
                      ? "border-[#1A1514] bg-[#1A1514] text-white shadow-2xl md:scale-105 z-10"
                      : "border-[#D8D0C5] bg-transparent text-[#1A1514] hover:bg-white"
                  )}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  {/* Badge */}
                  {plan.badge && (
                    <span className={cn(
                      "absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-6 py-2 font-body text-[9px] font-bold uppercase tracking-[0.2em]",
                      isPremium ? "bg-white text-[#1A1514]" : "bg-[#1A1514] text-white"
                    )}>
                      {plan.badge}
                    </span>
                  )}

                  {/* Name */}
                  <h3 className={cn(
                    "font-heading text-3xl font-light",
                    isPremium ? "text-white" : "text-[#1A1514]"
                  )}>
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <p className={cn(
                    "mt-6 font-heading text-4xl md:text-5xl lg:text-6xl font-light",
                    isPremium ? "text-white" : "text-[#1A1514]"
                  )}>
                    {plan.price}
                  </p>

                  {/* Description */}
                  <p className={cn(
                    "mt-8 flex-1 font-body text-base leading-[1.8]",
                    isPremium ? "text-[#D8D0C5]" : "text-[#7A7268]"
                  )}>
                    {plan.description}
                  </p>

                  {/* Note */}
                  {plan.note && (
                    <p className={cn(
                      "mt-8 p-6 font-body text-xs leading-[1.8] italic border",
                      isPremium ? "border-white/10 text-white/70" : "border-[#EFEBE5] text-[#8C8276] bg-white/50"
                    )}>
                      {plan.note}
                    </p>
                  )}

                  {/* CTA */}
                  {activeTab === "individual" ? (
                    <Link
                      href={`/satin-al?paket=${plan.id}`}
                      className={cn(
                        "mt-12 inline-flex w-full items-center justify-center py-5 px-8 font-body text-[11px] font-bold uppercase tracking-[0.2em] transition-all hover:-translate-y-0.5 active:scale-[0.98]",
                        isPremium
                          ? "bg-white text-[#1A1514] hover:bg-[#D8D0C5]"
                          : "border border-[#1A1514] text-[#1A1514] hover:bg-[#1A1514] hover:text-white"
                      )}
                    >
                      {plan.cta}
                    </Link>
                  ) : (
                    <a
                      href={`mailto:${COPY.pricing.contactUs.email}?subject=${encodeURIComponent(plan.name + ' Planı Hakkında')}`}
                      className={cn(
                        "mt-12 inline-flex w-full items-center justify-center py-5 px-8 font-body text-[11px] font-bold uppercase tracking-[0.2em] transition-all hover:-translate-y-0.5 active:scale-[0.98]",
                        isPremium
                          ? "bg-white text-[#1A1514] hover:bg-[#D8D0C5]"
                          : "border border-[#1A1514] text-[#1A1514] hover:bg-[#1A1514] hover:text-white"
                      )}
                    >
                      {plan.cta}
                    </a>
                  )}

                  {/* Footnote */}
                  <p className={cn(
                    "mt-6 text-center font-body text-[10px] tracking-widest uppercase",
                    isPremium ? "text-white/40" : "text-[#8C8276]"
                  )}>
                    {plan.footnote}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Contact Us Section */}
        <motion.div
          className="mt-24 rounded-[32px] border border-[#D8D0C5] bg-white p-10 md:p-16 text-center shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-heading text-3xl md:text-4xl font-light text-[#1A1514]">
            {COPY.pricing.contactUs.title}
          </h3>
          <p className="mx-auto mt-4 max-w-xl font-body text-base md:text-lg text-[#7A7268] leading-relaxed">
            {COPY.pricing.contactUs.description}
          </p>
          <a
            href={`mailto:${COPY.pricing.contactUs.email}`}
            className="mt-8 inline-flex items-center justify-center rounded-none border border-[#1A1514] bg-transparent px-10 py-4 font-body text-[11px] font-bold uppercase tracking-[0.2em] text-[#1A1514] transition-all hover:bg-[#1A1514] hover:text-white"
          >
            {COPY.pricing.contactUs.cta}
          </a>
        </motion.div>

      </div>
    </section>
  );
}
