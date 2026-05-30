import { PurchaseFlow } from "@/components/marketing/PurchaseFlow";
import { COPY } from "@/lib/copy";
import { THEMES } from "@/themes";

interface PurchasePageProps {
  searchParams: Promise<{
    paket?: string | string[];
  }>;
}

export default async function PurchasePage({ searchParams }: PurchasePageProps) {
  const params = await searchParams;
  const requestedPlan = Array.isArray(params.paket) ? params.paket[0] : params.paket;
  const initialPlanId =
    COPY.pricing.plans.find((plan) => plan.id === requestedPlan)?.id ??
    COPY.pricing.plans[1].id;

  const purchaseThemes = THEMES.map((theme) => ({
    id: theme.id,
    name: theme.name,
    cover: theme.assets.cover,
    plan: theme.plan,
  }));

  return (
    <PurchaseFlow
      initialPlanId={initialPlanId}
      plans={COPY.pricing.plans}
      themes={purchaseThemes}
    />
  );
}
