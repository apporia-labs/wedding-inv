import { COPY } from "@/lib/copy";
import { formatWeddingDate } from "@/lib/utils";
import type { InvitationConfig } from "@/types/invitation";

export function InvitationFooter({
  invitation,
}: {
  invitation: InvitationConfig;
}) {
  return (
    <footer className="inv-footer" data-section="footer">
      <p>
        {invitation.brideFirstName} & {invitation.groomFirstName}
      </p>
      <time>{formatWeddingDate(invitation.weddingDate)}</time>
      <span>
        {COPY.invitationFooter.madeWith} · {COPY.brand.name}
      </span>
    </footer>
  );
}
