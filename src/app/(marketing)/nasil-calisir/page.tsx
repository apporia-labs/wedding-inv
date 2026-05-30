import type { Metadata } from "next";
import { HowItWorksPageContent } from "@/components/marketing/HowItWorksPageContent";

export const metadata: Metadata = {
  title: "Nasıl Çalışır",
  description:
    "Dijital davetiye akışının nasıl ilerlediğini, panelde neleri yöneteceğinizi ve katılım takibinin nasıl çalıştığını adım adım inceleyin.",
};

export default function HowItWorksPage() {
  return <HowItWorksPageContent />;
}
