"use client";

import { useEffect, useState } from "react";
import { COPY } from "@/lib/copy";
import type { InvitationRenderMode } from "@/types/invitation";
import type { RSVPData } from "@/types/rsvp";

type RSVPSubmitState =
  | { status: "idle"; message: null }
  | { status: "demo"; message: string }
  | { status: "success"; message: string }
  | { status: "already-submitted"; message: string };

interface UseRSVPOptions {
  mode: InvitationRenderMode;
  slug: string;
}

export function useRSVP({ mode, slug }: UseRSVPOptions) {
  const storageKey = `invitation-rsvp:${slug}`;
  const [state, setState] = useState<RSVPSubmitState>({
    status: "idle",
    message: null,
  });

  useEffect(() => {
    if (mode === "demo") return;
    if (window.localStorage.getItem(storageKey)) {
      const timeoutId = window.setTimeout(() => {
        setState({
          status: "already-submitted",
          message: COPY.rsvp.alreadySubmitted,
        });
      }, 0);

      return () => window.clearTimeout(timeoutId);
    }
  }, [mode, storageKey]);

  async function submit(data: RSVPData) {
    if (mode === "demo") {
      setState({ status: "demo", message: COPY.rsvp.demoWarning });
      return;
    }

    if (window.localStorage.getItem(storageKey)) {
      setState({
        status: "already-submitted",
        message: COPY.rsvp.alreadySubmitted,
      });
      return;
    }

    window.localStorage.setItem(storageKey, "true");
    setState({
      status: "success",
      message:
        data.status === "attending"
          ? COPY.rsvp.success.attending(data.fullName)
          : COPY.rsvp.success.notAttending,
    });
  }

  return { state, submit };
}
