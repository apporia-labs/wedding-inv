import { Fragment } from "react";
import { getTheme } from "@/themes";
import { themeToCssVars } from "@/themes/utils";
import type {
  InvitationConfig,
  InvitationRenderMode,
  SectionId,
} from "@/types/invitation";
import { InvitationRuntime } from "./InvitationRuntime";
import { SectionDivider } from "./SectionDivider";
import { SectionRenderer } from "./SectionRenderer";

interface InvitationEngineProps {
  invitation: InvitationConfig;
  mode?: InvitationRenderMode;
}

function getRenderableSections(invitation: InvitationConfig): SectionId[] {
  const visibleSections = new Set(invitation.visibleSections);

  return invitation.sectionOrder.filter((sectionId) => {
    if (!visibleSections.has(sectionId)) return false;
    if (sectionId === "rsvp" && invitation.rsvpHidden) return false;
    return true;
  });
}

export function InvitationEngine({
  invitation,
  mode = "live",
}: InvitationEngineProps) {
  const theme = getTheme(invitation.themeId);
  const sections = getRenderableSections(invitation);

  return (
    <>
      <link rel="stylesheet" href={theme.fonts.googleFontsUrl} />
      <InvitationRuntime
        invitation={invitation}
        mode={mode}
        theme={theme}
        themeStyle={themeToCssVars(theme)}
      >
        {sections.map((sectionId, index) => {
          const prevSectionId = index > 0 ? sections[index - 1] : null;
          const showDivider = index > 0 && prevSectionId !== "venue";

          return (
            <Fragment key={sectionId}>
              {showDivider && <SectionDivider theme={theme} />}
              <SectionRenderer
                invitation={invitation}
                mode={mode}
                sectionId={sectionId}
                theme={theme}
              />
            </Fragment>
          );
        })}
      </InvitationRuntime>
    </>
  );
}
