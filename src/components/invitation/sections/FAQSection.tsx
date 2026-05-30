import { SectionScene } from "@/components/invitation/SectionScene";
import type { ThemeConfig } from "@/themes/types";
import type { InvitationConfig } from "@/types/invitation";

export function FAQSection({
  invitation,
  theme,
}: {
  invitation: InvitationConfig;
  theme: ThemeConfig;
}) {
  if (!invitation.faqItems || invitation.faqItems.length === 0) return null;

  const variant = theme.sectionVariants?.faq ?? "accordion";

  return (
    <section className="inv-section" data-section="faq">
      <div className="inv-section-heading">
        <span>Merak Edilenler</span>
        <h2>Sık Sorulan Sorular</h2>
      </div>

      {variant === "cards" ? (
        <div className="inv-faq-cards">
          {invitation.faqItems.map((item) => (
            <article className="inv-faq-card" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="inv-faq-list">
          {invitation.faqItems.map((item) => (
            <details className="inv-faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      )}

      <SectionScene sectionId="faq" theme={theme} />
    </section>
  );
}
