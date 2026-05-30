import Link from "next/link";
import { COPY } from "@/lib/copy";

export function DemoBanner() {
  return (
    <aside className="inv-demo-banner">
      <span>{COPY.demo.banner}</span>
      <Link href="/fiyatlar">{COPY.demo.bannerCta}</Link>
    </aside>
  );
}
