"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const SHOWCASE_ITEMS = [
  {
    id: 1,
    title: "Sınırsız Zarafet",
    description: "Her detay, büyük gününüzün kusursuz ruhunu yansıtmak için en ince ayrıntısına kadar düşünülerek tasarlandı.",
    image: "/images/hero.png",
  },
  {
    id: 2,
    title: "Sinematik Dokunuşlar",
    description: "Misafirleriniz davetiyenizi açtığı an, adeta bir kısa filmin veya lüks bir moda dergisinin içine adım atacak.",
    image: "/images/auth.png",
  },
  {
    id: 3,
    title: "Lüks Koleksiyon",
    description: "Tamamı özenle kürate edilmiş, yüksek çözünürlüklü Vogue tarzı tasarımlarla hikayenizi taçlandırın.",
    image: "/images/lookbook1.png",
  },
  {
    id: 4,
    title: "Kişisel ve Özgün",
    description: "Kalpli hazır şablonlardan sıyrılın. Sadece size özel hissettiren, modern ve sofistike bir imza yaratın.",
    image: "/images/details.png",
  }
];

export function ScrollShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="relative bg-[#1A1514] h-[600vh] z-[60]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Images */}
        {SHOWCASE_ITEMS.map((item, index) => (
          <ShowcaseImageItem 
            key={`image-${item.id}`} 
            item={item} 
            index={index} 
            total={SHOWCASE_ITEMS.length} 
            scrollYProgress={scrollYProgress} 
          />
        ))}

        {/* Texts */}
        <div className="relative z-10 w-full max-w-[1400px] px-6 md:px-12 mx-auto">
          {SHOWCASE_ITEMS.map((item, index) => (
            <ShowcaseTextItem 
              key={`text-${item.id}`} 
              item={item} 
              index={index} 
              total={SHOWCASE_ITEMS.length} 
              scrollYProgress={scrollYProgress} 
            />
          ))}
        </div>
        
      </div>
    </section>
  );
}

function ShowcaseImageItem({ item, index, total, scrollYProgress }: any) {
  const startIn = (index - 0.5) / total;
  const fullyIn = index / total;
  const startOut = (index + 0.5) / total;
  const fullyOut = (index + 1) / total;

  let input, outputOpacity, outputScale;

  if (index === 0) {
    input = [0, startOut, fullyOut];
    outputOpacity = [1, 1, 0];
    outputScale = [1, 1, 1.1];
  } else if (index === total - 1) {
    input = [startIn, fullyIn, 1];
    outputOpacity = [0, 1, 1];
    outputScale = [1.2, 1, 1];
  } else {
    input = [startIn, fullyIn, startOut, fullyOut];
    outputOpacity = [0, 1, 1, 0];
    outputScale = [1.2, 1, 1, 1.1];
  }

  const opacity = useTransform(scrollYProgress, input, outputOpacity);
  const scale = useTransform(scrollYProgress, input, outputScale);

  return (
    <motion.div
      className="absolute inset-0 w-full h-full"
      style={{ opacity }}
    >
      <motion.div 
        className="absolute inset-0 w-full h-full"
        style={{ scale }}
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
          unoptimized
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/50 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(26,21,20,0.2),rgba(26,21,20,0.8))]" />
    </motion.div>
  );
}

function ShowcaseTextItem({ item, index, total, scrollYProgress }: any) {
  const startIn = (index - 0.2) / total;
  const fullyIn = index / total;
  const startOut = (index + 0.6) / total;
  const fullyOut = (index + 0.9) / total;

  let input, outputOpacity, outputY;

  if (index === 0) {
    input = [0, startOut, fullyOut];
    outputOpacity = [1, 1, 0];
    outputY = [0, 0, -40];
  } else if (index === total - 1) {
    input = [startIn, fullyIn, 1];
    outputOpacity = [0, 1, 1];
    outputY = [40, 0, 0];
  } else {
    input = [startIn, fullyIn, startOut, fullyOut];
    outputOpacity = [0, 1, 1, 0];
    outputY = [40, 0, 0, -40];
  }

  const opacity = useTransform(scrollYProgress, input, outputOpacity);
  const y = useTransform(scrollYProgress, input, outputY);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col justify-center max-w-2xl"
      style={{ opacity, y, pointerEvents: "none" }}
    >
      <div className="flex items-center gap-4 mb-6">
        <span className="h-px w-8 bg-white/40" />
        <span className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-white/80">
          Bölüm 0{item.id}
        </span>
      </div>
      <h2 className="font-heading text-5xl md:text-7xl font-light text-white mb-6 leading-[1.1]">
        {item.title}
      </h2>
      <p className="font-body text-lg md:text-xl text-[#D8D0C5] leading-relaxed italic max-w-xl">
        {item.description}
      </p>
    </motion.div>
  );
}
