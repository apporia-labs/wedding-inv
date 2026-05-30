import Image from "next/image";
import { COPY } from "@/lib/copy";
import { SectionScene } from "@/components/invitation/SectionScene";
import type { InvitationConfig } from "@/types/invitation";
import type { ThemeConfig } from "@/themes/types";

const PLACEHOLDER_COUNT = 8;

interface CarouselSectionProps {
  invitation: InvitationConfig;
  theme: ThemeConfig;
}

export function CarouselSection({ invitation, theme }: CarouselSectionProps) {
  const photoSlots =
    (invitation.photos?.length ?? 0) > 0
      ? invitation.photos
      : Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => `placeholder-${index}`);
  const carouselItems = [...photoSlots, ...photoSlots];

  return (
    <section className="inv-section" data-section="story">
      <div className="inv-section-heading">
        <span>{COPY.story.subtitle}</span>
        <h2>{COPY.story.sectionTitle}</h2>
        {invitation.storySubtitle && <p>{invitation.storySubtitle}</p>}
      </div>

      <div className="inv-carousel" aria-label={COPY.story.sectionTitle}>
        <div className="inv-carousel__track">
          {carouselItems.map((photo, index) => (
            <figure className="inv-photo-card" key={`${photo}-${index}`}>
              {photo.startsWith("placeholder") ? (
                <span className="inv-photo-placeholder">
                  <Image
                    alt=""
                    height={42}
                    src={theme.assets.divider ?? "/file.svg"}
                    unoptimized
                    width={105}
                  />
                  <span>{invitation.brideFirstName[0]} & {invitation.groomFirstName[0]}</span>
                </span>
              ) : (
                <Image
                  alt=""
                  fill
                  sizes="(max-width: 768px) 54cqw, 16rem"
                  src={photo}
                  unoptimized
                />
              )}
            </figure>
          ))}
        </div>
      </div>

      {invitation.timeline && invitation.timeline.length > 0 && (
        <div className="inv-timeline">
          {invitation.timeline.map((entry) => (
            <article className="inv-timeline__item" key={`${entry.year}-${entry.title}`}>
              <time>{entry.year}</time>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      <SectionScene sectionId="story" theme={theme} />
    </section>
  );
}
