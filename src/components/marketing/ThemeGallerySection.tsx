"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { THEMES } from "@/themes";

export function ThemeGallerySection() {
  return (
    <section className="py-24 md:py-32 bg-[#FCFBF9]" id="theme-gallery">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-12 md:px-16">
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-6 block font-body text-[10px] font-bold uppercase tracking-[0.4em] text-[#8C8276]">
            Koleksiyon
          </span>
          <h2 className="font-heading text-5xl font-light text-[#1A1514] md:text-6xl">
            Tüm Tasarımlar
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-body text-base leading-[1.85] text-[#7A7268] italic">
            Her biri özenle hazırlanmış, hikayenize uyum sağlayan tasarımlar.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {THEMES.map((theme, i) => (
            <motion.div
              key={theme.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/demo/${theme.id}`}
                className="group relative flex flex-col transition-all"
              >
                <div
                  className="relative aspect-[9/16] w-full overflow-hidden shadow-sm transition-all duration-700 group-hover:shadow-2xl"
                  style={{ background: theme.cssVars.colorBackground }}
                >
                  <Image
                    alt={`${theme.name} kapak görseli`}
                    className="object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    src={"/images/lookbook1.png"}
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1514]/80 via-transparent to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-80" />
                  
                  <div className="absolute inset-0 bg-[#1A1514]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 backdrop-blur-[2px] flex items-center justify-center">
                    <span className="bg-white px-8 py-3 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1514] transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      İncele
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between border-b border-[#D8D0C5] pb-4">
                  <div>
                    <h3 className="font-heading text-2xl font-light text-[#1A1514]">
                      {theme.name}
                    </h3>
                    <p className="mt-1 font-body text-[9px] font-bold uppercase tracking-widest text-[#8C8276]">
                      {theme.category === "wedding"
                        ? "Düğün & Nişan"
                        : theme.category === "henna"
                        ? "Kına Gecesi"
                        : "Save the Date"}
                    </p>
                  </div>
                  {theme.isNew ? (
                    <span className="bg-[#1A1514] px-3 py-1 font-body text-[9px] font-bold uppercase tracking-widest text-white">
                      YENİ
                    </span>
                  ) : (
                    <span className="text-[#D8D0C5] text-xs font-heading italic">
                      #{String(i + 1).padStart(2, '0')}
                    </span>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}

          {/* Coming soon cards */}
          {[1, 2].map((n) => (
            <motion.div
              key={`coming-${n}`}
              className="flex aspect-[9/16] items-center justify-center border border-[#D8D0C5] bg-transparent relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: (THEMES.length + n) * 0.1,
              }}
              style={{ backgroundImage: "url('/images/lookbook1.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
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
      </div>
    </section>
  );
}
