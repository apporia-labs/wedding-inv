import type { Metadata } from "next";
import { ReviewsPageContent } from "@/components/marketing/reviews/ReviewsPageContent";

export const metadata: Metadata = {
  title: "Yorumlar",
  description:
    "Dijital davetiye deneyimini kullanan çiftlerin gerçek yorumları, puan dağılımı ve öne çıkan geri bildirimleri.",
};

export default function ReviewsPage() {
  return <ReviewsPageContent />;
}
