import type {
  InvitationConfig,
  InvitationRenderMode,
  SectionId,
} from "@/types/invitation";
import type { ThemeConfig } from "@/themes/types";
import { CarouselSection } from "./sections/CarouselSection";
import { ContactSection } from "./sections/ContactSection";
import { CountdownSection } from "./sections/CountdownSection";
import { FAQSection } from "./sections/FAQSection";
import { HeroSection } from "./sections/HeroSection";
import { IbanSection } from "./sections/IbanSection";
import { InvitationFooter } from "./sections/InvitationFooter";
import { MenuSection } from "./sections/MenuSection";
import { ProgramSection } from "./sections/ProgramSection";
import { RSVPSection } from "./sections/RSVPSection";
import { VenueSection } from "./sections/VenueSection";

interface SectionRendererProps {
  invitation: InvitationConfig;
  mode: InvitationRenderMode;
  sectionId: SectionId;
  theme: ThemeConfig;
}

export function SectionRenderer({
  invitation,
  mode,
  sectionId,
  theme,
}: SectionRendererProps) {
  switch (sectionId) {
    case "hero":
      return <HeroSection invitation={invitation} theme={theme} />;
    case "countdown":
      return <CountdownSection invitation={invitation} theme={theme} />;
    case "story":
      return <CarouselSection invitation={invitation} theme={theme} />;
    case "venue":
      return <VenueSection invitation={invitation} theme={theme} />;
    case "program":
      return <ProgramSection invitation={invitation} theme={theme} />;
    case "menu":
      return <MenuSection invitation={invitation} theme={theme} />;
    case "iban":
      return <IbanSection invitation={invitation} />;
    case "rsvp":
      return <RSVPSection invitation={invitation} mode={mode} />;
    case "faq":
      return <FAQSection invitation={invitation} theme={theme} />;
    case "contact":
      return <ContactSection invitation={invitation} />;
    case "footer":
      return <InvitationFooter invitation={invitation} />;
  }
}
