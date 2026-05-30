"use client";

import { useState } from "react";
import { COPY } from "@/lib/copy";
import { useClipboard } from "@/hooks/useClipboard";
import type { InvitationConfig } from "@/types/invitation";

export function IbanSection({ invitation }: { invitation: InvitationConfig }) {
  const [isVisible, setIsVisible] = useState(false);
  const { copiedValue, copy } = useClipboard();

  if (!invitation.ibans || invitation.ibans.length === 0) return null;

  return (
    <section className="inv-section" data-section="iban">
      <div className="inv-section-heading">
        <span>Hatıra</span>
        <h2>{COPY.iban.sectionTitle}</h2>
      </div>

      <div className="inv-iban-card">
        <button
          className="inv-secondary-button"
          onClick={() => setIsVisible((value) => !value)}
          type="button"
        >
          {isVisible ? COPY.iban.hideButton : COPY.iban.showButton}
        </button>

        {isVisible && (
          <div className="inv-iban-list">
            {invitation.ibans.map((entry) => (
              <article className="inv-iban-entry" key={entry.iban}>
                <p>{entry.bank}</p>
                <h3>{entry.accountHolder}</h3>
                <code>{entry.iban}</code>
                <button
                  className="inv-link-button"
                  onClick={() => copy(entry.iban)}
                  type="button"
                >
                  {copiedValue === entry.iban
                    ? COPY.iban.copiedFeedback
                    : COPY.iban.copyButton}
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
