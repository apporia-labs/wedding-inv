import Image from "next/image";
import { formatWeddingDate } from "@/lib/utils";
import type { InvitationConfig } from "@/types/invitation";
import type { ThemeConfig } from "@/themes/types";

interface HeroSectionProps {
  invitation: InvitationConfig;
  theme: ThemeConfig;
}

export function HeroSection({ invitation, theme }: HeroSectionProps) {
  const dateLabel = formatWeddingDate(invitation.weddingDate);
  const timeLabel =
    invitation.showTime && invitation.weddingTime
      ? ` · Saat ${invitation.weddingTime}`
      : "";

  return (
    <section className="inv-section inv-hero" data-section="hero">
      <div className="inv-hero__card">
        {theme.assets.decorations?.heroCorner && (
          <>
            <Image
              alt=""
              className="inv-hero__corner inv-hero__corner--top-left"
              height={260}
              priority
              src={theme.assets.decorations.heroCorner}
              unoptimized
              width={260}
            />
            <Image
              alt=""
              className="inv-hero__corner inv-hero__corner--bottom-right"
              height={260}
              priority
              src={theme.assets.decorations.heroCorner}
              unoptimized
              width={260}
            />
          </>
        )}

        {theme.assets.ornament && (
          <Image
            alt=""
            className="inv-hero__ornament"
            height={290}
            priority
            src={theme.assets.ornament}
            unoptimized
            width={760}
          />
        )}

        {invitation.heroEyebrow && (
          <p className="inv-hero__eyebrow">{invitation.heroEyebrow}</p>
        )}

        <h1 className="inv-hero__names">
          <span className="inv-hero__name-first">{invitation.brideFirstName}</span>
          <span className="inv-hero__name-amp">&</span>
          <span className="inv-hero__name-second">{invitation.groomFirstName}</span>
        </h1>

        {invitation.welcomeMessage && (
          <p className="inv-hero__message">{invitation.welcomeMessage}</p>
        )}

        {(invitation.brideFamilyNames || invitation.groomFamilyNames) && (() => {
          const parseFamily = (fullName?: string) => {
            if (!fullName) return { parents: "", surname: "" };
            const parts = fullName.trim().split(/\s+/);
            if (parts.length <= 1) return { parents: fullName, surname: "" };
            const surname = parts[parts.length - 1].toUpperCase();
            const parents = parts.slice(0, -1).join(" ").replace(/\s*&\s*/g, " - ").replace(/\s+ve\s+/g, " - ");
            return { parents, surname };
          };

          const brideFamily = parseFamily(invitation.brideFamilyNames);
          const groomFamily = parseFamily(invitation.groomFamilyNames);

          return (
            <div className="inv-hero__families">
              {invitation.brideFamilyNames && (
                <p>
                  <span className="inv-hero__family-names">{brideFamily.parents}</span>
                  <strong className="inv-hero__family-child">{brideFamily.surname}</strong>
                </p>
              )}
              {theme.assets.decorations?.sectionMark ? (
                <Image
                  alt=""
                  className="inv-hero__mini-ornament-image"
                  height={32}
                  src={theme.assets.decorations.sectionMark}
                  unoptimized
                  width={32}
                />
              ) : (
                <span className="inv-hero__mini-ornament" aria-hidden="true">
                  ✤
                </span>
              )}
              {invitation.groomFamilyNames && (
                <p>
                  <span className="inv-hero__family-names">{groomFamily.parents}</span>
                  <strong className="inv-hero__family-child">{groomFamily.surname}</strong>
                </p>
              )}
            </div>
          );
        })()}

        <div className="inv-hero__event">
          <p>
            <strong>NİKAH:</strong> {dateLabel}
            {timeLabel}
          </p>
          {invitation.venueName && <h2>{invitation.venueName}</h2>}
          {invitation.venueAddress && <address>{invitation.venueAddress}</address>}
        </div>
      </div>
    </section>
  );
}
