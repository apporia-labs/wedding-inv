import type { InvitationConfig } from "@/types/invitation";

export function ContactSection({ invitation }: { invitation: InvitationConfig }) {
  if (!invitation.contactBride && !invitation.contactGroom) return null;

  return (
    <section className="inv-section inv-section--compact" data-section="contact">
      <div className="inv-section-heading">
        <span>İletişim</span>
        <h2>Bize Ulaşın</h2>
      </div>

      <div className="inv-contact-list">
        {invitation.contactBride && <p>Gelin: {invitation.contactBride}</p>}
        {invitation.contactGroom && <p>Damat: {invitation.contactGroom}</p>}
      </div>
    </section>
  );
}
