"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { THEMES } from "@/themes";

export function LookbookSection() {
  return (
    <section className="py-24 bg-[#FCFBF9]" id="tasarimlar">
      <div className="text-center mb-16">
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8C8276]">Tüm Tasarımlar</span>
        <h3 className="font-heading text-4xl md:text-5xl text-[#1A1514] mt-4 font-light">Atelier Koleksiyonu</h3>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {THEMES.map((theme, index) => {
            const categoryLabel =
              theme.category === "wedding"
                ? "Düğün & Nişan"
                : theme.category === "henna"
                ? "Kına Gecesi"
                : "Save the Date";

            return (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link
                  href={`/demo/${theme.id}`}
                  className="group cursor-pointer flex flex-col"
                >
                  {/* Tall Phone-like Card */}
                  <div
                    className="w-full aspect-[9/16] overflow-hidden relative shadow-sm transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1"
                    style={{ background: theme.cssVars.colorBackground }}
                  >
                    <Image
                      alt={`${theme.name} davetiye tasarımı`}
                      className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    src={"/images/lookbook1.png"}
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1514]/80 via-transparent to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-80" />

                    {/* Hover Overlay Button */}
                    <div className="absolute inset-0 bg-[#1A1514]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                      <span className="bg-white text-[#1A1514] px-6 py-2.5 rounded-none border border-white text-[10px] font-bold uppercase tracking-widest shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        İncele
                      </span>
                    </div>
                  </div>

                  {/* Typography below card */}
                  <div className="mt-5 flex items-center justify-between px-1">
                    <div>
                      <h4 className="font-heading text-xl text-[#1A1514]">{theme.name}</h4>
                      <p className="text-[10px] tracking-widest uppercase text-[#8C8276] mt-1">{categoryLabel}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {theme.isNew && (
                        <span className="bg-[#1A1514] px-2.5 py-0.5 font-body text-[8px] font-bold uppercase tracking-widest text-white">
                          YENİ
                        </span>
                      )}
                      <span className="text-[#D8D0C5] text-sm font-heading italic">#{String(index + 1).padStart(2, '0')}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}

          {/* Coming soon cards */}
          {[1, 2, 3, 4].map((n) => (
            <motion.div
              key={`coming-${n}`}
              className="flex aspect-[9/16] items-center justify-center border border-[#D8D0C5] bg-transparent relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: (THEMES.length + n) * 0.05,
              }}
              style={{
                backgroundImage: "url('/images/lookbook1.png')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
              <div className="text-center px-6 relative z-10">
                <p className="font-heading text-2xl font-light text-white">
                  Yakında
                </p>
                <p className="mt-3 font-body text-[9px] font-bold uppercase tracking-widest text-[#D8D0C5]">
                  Yeni Koleksiyon
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/tasarimlar"
            className="border border-[#1A1514] text-[#1A1514] px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#1A1514] hover:text-white transition-colors"
          >
            Tüm Koleksiyonu Gör
          </Link>
        </div>
      </div>
    </section>
  );
}
