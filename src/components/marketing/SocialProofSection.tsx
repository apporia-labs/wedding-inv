"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";
import { REVIEWS } from "@/constants/reviews";
import { ReviewStars } from "./reviews/ReviewStars";

export function SocialProofSection() {
  const featuredReviews = REVIEWS.slice(0, 3);

  return (
    <section className="py-32 bg-[#FCFBF9]" id="social-proof">
      <div className="mx-auto max-w-[1200px] px-8 md:px-12">
        <motion.div
          className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8C8276]">Kulaktan Kulağa</span>
            <h2 className="font-heading text-4xl md:text-5xl text-[#1A1514] mt-4 font-light">
              Editörün Seçimi
            </h2>
          </div>
          <Link
            href="/yorumlar"
            className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1A1514] border-b border-[#1A1514] pb-1 hover:text-[#8C8276] hover:border-[#8C8276] transition-colors"
          >
            Tüm Hikayeleri Oku
          </Link>
        </motion.div>

        {/* The "Vogue Editor" Style Quotes */}
        <div className="grid gap-16 md:gap-8 md:grid-cols-3">
          {featuredReviews.map((review, i) => (
            <motion.div
              key={review.id}
              className="flex flex-col group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <div className="text-6xl font-heading text-[#D8D0C5] leading-none mb-4 group-hover:text-[#1A1514] transition-colors duration-500">"</div>
              <p className="font-heading text-2xl md:text-3xl leading-snug text-[#1A1514] flex-1">
                {review.text}
              </p>
              <div className="mt-12 flex flex-col gap-1 border-t border-[#D8D0C5] pt-6">
                <span className="font-body text-sm font-bold tracking-widest uppercase text-[#1A1514]">
                  {review.name}
                </span>
                <span className="font-heading text-lg italic text-[#8C8276]">
                  {review.theme} Koleksiyonu
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
