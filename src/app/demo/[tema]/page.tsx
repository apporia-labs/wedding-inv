import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InvitationEngine } from "@/components/invitation/InvitationEngine";
import { invitationService } from "@/services/invitation";
import { THEMES, getTheme } from "@/themes";
import { formatWeddingDate } from "@/lib/utils";

interface DemoPageProps {
  params: Promise<{ tema: string }>;
}

export function generateStaticParams() {
  return THEMES.map((theme) => ({ tema: theme.id }));
}

export async function generateMetadata({
  params,
}: DemoPageProps): Promise<Metadata> {
  const { tema } = await params;
  const invitation = await invitationService.getDemoByTheme(tema);

  if (!invitation) {
    return {
      title: "Demo bulunamadı",
    };
  }

  const theme = getTheme(invitation.themeId);

  return {
    title: `${theme.name} Demo Davetiye`,
    description:
      invitation.ogDescription ??
      `${formatWeddingDate(invitation.weddingDate)} · ${invitation.venueCity ?? ""}`,
    openGraph: {
      title:
        invitation.ogTitle ??
        `${invitation.brideFirstName} & ${invitation.groomFirstName}`,
      description: invitation.ogDescription,
      images: invitation.ogImageUrl ? [invitation.ogImageUrl] : undefined,
    },
  };
}

export default async function DemoInvitationPage({ params }: DemoPageProps) {
  const { tema } = await params;
  const invitation = await invitationService.getDemoByTheme(tema);

  if (!invitation) notFound();

  return <InvitationEngine invitation={invitation} mode="demo" />;
}
