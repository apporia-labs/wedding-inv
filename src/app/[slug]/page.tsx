import { notFound } from "next/navigation";
import { InvitationEngine } from "@/components/invitation/InvitationEngine";
import { RESERVED_SLUGS } from "@/constants/slugs";
import { invitationService } from "@/services/invitation";

interface InvitationPageProps {
  params: Promise<{ slug: string }>;
}

export default async function InvitationPage({ params }: InvitationPageProps) {
  const { slug } = await params;

  if (RESERVED_SLUGS.has(slug)) {
    notFound();
  }

  const invitation = await invitationService.getBySlug(slug);

  if (!invitation) {
    notFound();
  }

  return <InvitationEngine invitation={invitation} mode="live" />;
}
