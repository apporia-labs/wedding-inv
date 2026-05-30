"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { COPY } from "@/lib/copy";

export function FinalCtaSection() {
  return (
    <section 
      className="relative overflow-hidden py-32 md:py-48 bg-[#1A1514]" 
      id="final-cta"
      style={{ backgroundImage: "url('/images/details.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-black/50 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(26,21,20,0.1),rgba(26,21,20,0.9))]" />
      
      <motion.div
        className="relative mx-auto max-w-4xl px-8 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#8C8276] mb-8 block">Başlangıç</span>
        
        <h2 className="font-heading text-4xl font-light text-[#FCFBF9] md:text-5xl lg:text-7xl leading-tight">
          Kendi hikayenizi anlatmaya <br className="hidden md:block"/>hazır mısınız?
        </h2>
        
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/tasarimlar"
            className="inline-flex w-full sm:w-auto items-center justify-center px-12 py-5 font-body text-xs font-bold uppercase tracking-widest text-[#1A1514] bg-white transition-all hover:bg-[#D8D0C5] hover:-translate-y-1 active:scale-95"
            id="final-cta-button"
          >
            Koleksiyonu İncele
          </Link>
          <Link
            href="/fiyatlar"
            className="inline-flex w-full sm:w-auto items-center justify-center border border-white/20 px-12 py-5 font-body text-xs font-bold uppercase tracking-widest text-white transition-all hover:border-white hover:bg-white/5 hover:-translate-y-1 active:scale-95"
          >
            Fiyatlandırma
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
