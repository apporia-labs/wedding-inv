import { HeroSection } from "@/components/marketing/HeroSection";
import { LookbookSection } from "@/components/marketing/LookbookSection";
import { ScrollShowcaseSection } from "@/components/marketing/ScrollShowcaseSection";
import { SocialProofSection } from "@/components/marketing/SocialProofSection";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      {/* 1. THE CINEMATIC HERO: Emotional, immersive, not a generic software pitch */}
      <HeroSection />

      {/* 1.5. APPLE-STYLE PARALLAX SHOWCASE: Highly visual scroll interaction */}
      <ScrollShowcaseSection />

      {/* 2. THE COLLECTION (Lookbook Grid): A premium Pinterest-style high density grid for 20+ templates */}
      <LookbookSection />

      {/* 3. THE CONCIERGE (Instead of "Features"): Show the Panel not as a software tool, but as a "Personal Design Studio". */}
      <section className="py-32 bg-[#F5EDE6]">
         <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
               <h3 className="font-heading text-4xl md:text-5xl text-[#1A1514]">Kendi Tasarım Stüdyonuz</h3>
               <p className="text-lg text-[#7A7268] leading-relaxed">
                  Excel tabloları ve sıkıcı yönetim panellerini unutun. Davetiyenizi tasarlarken bir moda dergisi mizanpajı hazırlıyormuş gibi hissedeceksiniz. Lüksü her tıklamada yaşayın.
               </p>
               <ul className="space-y-4 pt-4">
                  {[
                    "Canlı önizleme ile anında sonuç",
                    "Gereksiz formlardan arındırılmış saf arayüz",
                    "Davetiyeye özel tipografi ve renk paletleri"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#1A1514] font-medium text-sm">
                       <span className="w-1.5 h-1.5 rounded-full bg-[#1A1514]" />
                       {feat}
                    </li>
                  ))}
               </ul>
            </div>
            
            {/* High-end Editorial Image Replace */}
            <div className="flex-1 w-full max-w-[600px] aspect-[4/5] bg-[#1A1514] shadow-2xl overflow-hidden relative group">
               <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: "url('/images/auth.png')" }}
               />
               <div className="absolute inset-0 bg-black/20" />
               
               <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur p-6 flex items-center justify-between shadow-xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <div>
                    <div className="text-[9px] font-bold tracking-[0.2em] text-[#8C8276] uppercase mb-1">Mizanpaj Düzenleyici</div>
                    <div className="font-heading text-xl text-[#1A1514]">Zarif ve Sınırsız</div>
                  </div>
                  <div className="w-10 h-10 border border-[#1A1514] flex items-center justify-center">
                    <span className="w-2 h-2 bg-[#1A1514] rounded-full" />
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 4. THE EDITORIAL REVIEWS (Social Proof) */}
      <SocialProofSection />

      {/* 5. THE GRANDE FINALE (Final CTA) */}
      <FinalCtaSection />
    </>
  );
}
