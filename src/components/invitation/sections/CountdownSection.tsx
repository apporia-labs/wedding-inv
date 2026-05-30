"use client";

import { COPY } from "@/lib/copy";
import { useCountdown } from "@/hooks/useCountdown";
import { SectionScene } from "@/components/invitation/SectionScene";
import type { ThemeConfig } from "@/themes/types";
import type { InvitationConfig } from "@/types/invitation";

export function CountdownSection({
  invitation,
  theme,
}: {
  invitation: InvitationConfig;
  theme: ThemeConfig;
}) {
  const countdown = useCountdown(invitation.weddingDate, invitation.weddingTime);
  const variant = theme.sectionVariants?.countdown ?? "grid";

  const units = [
    { label: COPY.countdown.units.days, value: countdown.days },
    { label: COPY.countdown.units.hours, value: countdown.hours },
    { label: COPY.countdown.units.minutes, value: countdown.minutes },
    { label: COPY.countdown.units.seconds, value: countdown.seconds },
  ];

  return (
    <section className="inv-section inv-section--compact" data-section="countdown">
      <div className="inv-section-heading">
        <span>Büyük Gün</span>
        <h2>{COPY.countdown.title}</h2>
      </div>

      {countdown.isExpired ? (
        <p className="inv-countdown-expired">{COPY.countdown.expired}</p>
      ) : (
        <>
          {variant === "ribbon" ? (
            <div className="inv-countdown-ribbon" aria-live="polite">
              {units.map((unit) => (
                <article className="inv-countdown-pill" key={unit.label}>
                  <span>{unit.label}</span>
                  <strong>{String(unit.value).padStart(2, "0")}</strong>
                </article>
              ))}
            </div>
          ) : (
            <div className="inv-countdown-grid" aria-live="polite">
              {units.map((unit) => (
                <div className="inv-countdown-card" key={unit.label}>
                  <strong>{String(unit.value).padStart(2, "0")}</strong>
                  <span>{unit.label}</span>
                </div>
              ))}
            </div>
          )}
          <SectionScene sectionId="countdown" theme={theme} />
        </>
      )}
    </section>
  );
}
