import { PricingSection } from "@/components/marketing/PricingSection";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";
import { SectionDivider } from "@/components/marketing/Decorations";
import { COPY } from "@/lib/copy";

export default function PricingPage() {
  return (
    <main className="bg-[#FCFBF9] pt-32">
      <section className="relative overflow-hidden px-8 pb-8 md:px-14 lg:px-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 20% 30%, #F5EDE6 0%, transparent 40%), radial-gradient(circle at 80% 70%, #EFEBE5 0%, transparent 40%)",
            filter: "blur(60px)",
          }}
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-[#8C8276]">
            {COPY.pricing.page.eyebrow}
          </span>
          <h1 className="mt-8 font-heading text-5xl font-light leading-tight text-[#1A1514] sm:text-6xl lg:text-7xl">
            {COPY.pricing.page.title}
          </h1>
          <p className="mx-auto mt-8 max-w-2xl font-body text-base leading-[1.85] text-[#7A7268] md:text-lg">
            {COPY.pricing.page.subtitle}
          </p>
          <p className="mx-auto mt-6 max-w-2xl font-body text-sm leading-[1.8] text-[#8C8276] md:text-base italic">
            {COPY.pricing.page.reassurance}
          </p>
        </div>
      </section>

      <PricingSection showIntro={false} />
      <FinalCtaSection />
    </main>
  );
}
