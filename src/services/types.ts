import type { InvitationConfig } from "@/types/invitation";

export interface InvitationService {
  getDemoByTheme(themeId: string): Promise<InvitationConfig | null>;
  getBySlug(slug: string): Promise<InvitationConfig | null>;
}
