import { COPY } from "@/lib/copy";
import { SectionScene } from "@/components/invitation/SectionScene";
import type { ThemeConfig } from "@/themes/types";
import type { InvitationConfig } from "@/types/invitation";

export function VenueSection({
  invitation,
  theme,
}: {
  invitation: InvitationConfig;
  theme: ThemeConfig;
}) {
  if (!invitation.venueName && !invitation.venueAddress) return null;

  const variant = theme.sectionVariants?.venue ?? "split";

  return (
    <section className="inv-section" data-section="venue">
      <div className="inv-section-heading">
        <span>{invitation.venueCity ?? "Lokasyon"}</span>
        <h2>{COPY.venue.sectionTitle}</h2>
      </div>

      <div className={`inv-venue-card inv-venue-card--${variant}`}>
        <div className="inv-venue-card__copy">
          {invitation.venueName && <h3>{invitation.venueName}</h3>}
          {invitation.venueAddress && <address>{invitation.venueAddress}</address>}

          {(invitation.venueTimeRange || invitation.dressCode) && (
            <div className="inv-venue-card__meta">
              {invitation.venueTimeRange && (
                <span className="inv-venue-card__tag">{invitation.venueTimeRange}</span>
              )}
              {invitation.dressCode && (
                <span className="inv-venue-card__tag">
                  Dress Code: {invitation.dressCode}
                </span>
              )}
            </div>
          )}

          <div className="inv-action-row">
            {invitation.venueDirectionsUrl && (
              <a href={invitation.venueDirectionsUrl} rel="noreferrer" target="_blank">
                {COPY.venue.directionsButton}
              </a>
            )}
            {invitation.venueAppleMapsUrl && (
              <a href={invitation.venueAppleMapsUrl} rel="noreferrer" target="_blank">
                Apple Maps
              </a>
            )}
          </div>
        </div>

        {invitation.venueMapUrl && (
          <div className="inv-venue-card__map-shell">
            <iframe
              className="inv-venue-card__map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={invitation.venueMapUrl}
              title={`${invitation.venueName ?? "Düğün mekanı"} haritası`}
            />
          </div>
        )}
      </div>

      <SectionScene sectionId="venue" theme={theme} />
    </section>
  );
}
