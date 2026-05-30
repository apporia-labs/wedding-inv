import { DEMO_INVITATIONS } from "@/constants/demo-invitations";
import type { InvitationConfig } from "@/types/invitation";
import type { InvitationService } from "./types";

export const invitationService: InvitationService = {
  async getDemoByTheme(themeId: string): Promise<InvitationConfig | null> {
    return DEMO_INVITATIONS[themeId] ?? null;
  },

  async getBySlug(slug: string): Promise<InvitationConfig | null> {
    void slug;
    return null;
  },
};
