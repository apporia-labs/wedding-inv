import Link from "next/link";
import { SectionDivider } from "@/components/marketing/Decorations";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";
import { COPY } from "@/lib/copy";
import { cn } from "@/lib/utils";

const primaryButtonClassName =
  "inline-flex items-center justify-center bg-[#1A1514] px-8 py-4 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-[#D8D0C5] hover:text-[#1A1514] border border-[#1A1514]";

const secondaryButtonClassName =
  "inline-flex items-center justify-center border border-[#1A1514] px-8 py-4 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1514] transition-all hover:bg-[#1A1514] hover:text-white";

export function HowItWorksPageContent() {
  const { page, steps, capabilities, faqs } = COPY.howItWorks;

  return (
    <main className="bg-[#FCFBF9] pt-40 pb-32">
      <section className="relative px-6 sm:px-8 md:px-12">
        <div className="relative mx-auto grid max-w-[1400px] gap-16 xl:grid-cols-[1fr_1fr]">
          <aside className="xl:sticky xl:top-32 xl:self-start">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8C8276] mb-6 block">
              {page.eyebrow}
            </span>

            <h1 className="font-heading text-5xl font-light leading-tight text-[#1A1514] md:text-6xl lg:text-[4.5rem]">
              {page.title}
            </h1>
            <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-[#7A7268]">
              {page.subtitle}
            </p>
            <p className="mt-4 max-w-xl font-body text-sm leading-[1.85] text-[#8C8276] italic">
              {page.reassurance}
            </p>

            <div 
              className="mt-16 bg-[#1A1514] text-[#FCFBF9] p-10 md:p-12 relative overflow-hidden group min-h-[600px] flex flex-col justify-end"
              style={{ backgroundImage: "url('/images/lookbook1.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="absolute inset-0 bg-black/60 mix-blend-multiply transition-opacity duration-1000 group-hover:opacity-80" />
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(26,21,20,0.1),rgba(26,21,20,0.95))]" />
              
              <div className="relative z-10">
                <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-white/60 mb-6 block">
                  {page.railEyebrow}
                </span>
                <p className="font-heading text-4xl font-light leading-tight text-white">
                  {page.railTitle}
                </p>
                <p className="mt-4 font-body text-base leading-relaxed text-[#D8D0C5]">
                  {page.railDescription}
                </p>

                <div className="mt-12 grid gap-6 border-t border-white/20 pt-8">
                  {steps.map((step, index) => (
                    <div
                      key={step.number}
                      className="flex items-start gap-6 border-b border-white/5 pb-6 last:border-0 last:pb-0"
                    >
                      <div className="font-heading text-2xl font-light text-[#D8D0C5]">
                        0{index + 1}
                      </div>
                      <div>
                        <p className="font-heading text-xl font-light text-white">
                          {step.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mt-12 pt-8 border-t border-white/10">
                  <Link className={primaryButtonClassName} href="/tasarimlar">
                    {page.ctaPrimary}
                  </Link>
                  <Link className={secondaryButtonClassName} style={{ borderColor: 'white', color: 'white' }} href="/fiyatlar">
                    {page.ctaSecondary}
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          <section className="min-w-0 xl:pl-16">
            <div className="mb-16 border-b border-[#1A1514] pb-6">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8C8276] mb-4 block">
                {page.timelineEyebrow}
              </span>
              <h2 className="font-heading text-4xl font-light leading-tight text-[#1A1514] md:text-5xl">
                {page.timelineTitle}
              </h2>
            </div>

            <div className="grid gap-16">
              {steps.map((step, index) => (
                <article
                  key={step.number}
                  className="relative border-b border-[#D8D0C5] pb-16 last:border-0"
                >
                  <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
                    <span className="font-heading text-8xl md:text-9xl font-light leading-none text-[#EFEBE5] select-none">
                      0{index + 1}
                    </span>

                    <div className="pt-2">
                      <p className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-[#8C8276] mb-4">
                        Adım {index + 1}
                      </p>
                      <h3 className="font-heading text-3xl md:text-4xl font-light text-[#1A1514]">
                        {step.title}
                      </h3>

                      <p className="mt-6 font-body text-lg leading-relaxed text-[#7A7268]">
                        {step.description}
                      </p>
                      <p className="mt-4 font-body text-sm leading-relaxed text-[#8C8276] italic">
                        {step.detail}
                      </p>

                      <div className="mt-8 flex flex-wrap gap-3">
                        {step.chips.map((chip) => (
                          <span
                            key={chip}
                            className="border border-[#1A1514] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#1A1514]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <SectionDivider />

      <section className="px-6 sm:px-8 md:px-12 py-32 bg-[#1A1514] text-[#FCFBF9]">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-center mb-24">
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#8C8276] mb-6 block">
              {page.capabilityEyebrow}
            </span>
            <h2 className="font-heading text-5xl font-light text-white md:text-6xl">
              {page.capabilityTitle}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl font-body text-lg leading-relaxed text-[#D8D0C5] italic">
              {page.capabilitySubtitle}
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-3 border-t border-white/10 pt-16">
            {capabilities.map((item, index) => (
              <article
                key={item.title}
                className="group"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="font-heading text-5xl font-light text-[#D8D0C5]">
                    0{index + 1}
                  </span>
                  <span className="border border-[#D8D0C5] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#D8D0C5]">
                    {item.stat}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-3xl font-light text-white">
                    {item.title}
                  </h3>
                  <p className="mt-6 font-body text-base leading-relaxed text-[#8C8276]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 sm:px-8 md:px-12 bg-[#FCFBF9]">
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-3xl mb-16">
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#8C8276] mb-6 block">
              {page.faqEyebrow}
            </span>
            <h2 className="font-heading text-5xl font-light text-[#1A1514] md:text-6xl">
              {page.faqTitle}
            </h2>
            <p className="mt-6 font-body text-lg leading-relaxed text-[#7A7268] italic">
              {page.faqSubtitle}
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 border-t border-[#D8D0C5] pt-16">
            {faqs.map((item, index) => (
              <article
                key={item.title}
                className="border-b border-[#D8D0C5] pb-12"
              >
                <h3 className="font-heading text-3xl font-light text-[#1A1514]">
                  {item.title}
                </h3>
                <p className="mt-6 font-body text-base leading-relaxed text-[#7A7268]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />
      <FinalCtaSection />
    </main>
  );
}

function StepIcon({ index }: { index: number }) {
  const className = "h-6 w-6 text-stone-700";

  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="m5 16 8-8 3 3 3-3M9 19h10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 8h5v5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 12a3 3 0 0 1 3-3h6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="m14 6 5 3-5 3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12a3 3 0 0 1-3 3H7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="m10 18-5-3 5-3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 18v-1a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M18 6h2M19 5v2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function CapabilityIcon({ index }: { index: number }) {
  const className = "h-6 w-6 text-stone-700";

  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 7h16M7 4v16M17 4v16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M9 9h6v6H9z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="m4 12 4-4 4 4 8-8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 4h4v4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 17h10M7 12h10M7 7h10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M4 17h.01M4 12h.01M4 7h.01"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function FaqIcon({ index }: { index: number }) {
  const className = "h-5.5 w-5.5 text-stone-700";

  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 7h8M8 12h8M8 17h5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M5 4h14v16H5z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6v12M6 12h12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 5v14M5 12h14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7 7h10v10H7z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 8v4l3 3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}
