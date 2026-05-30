import Image from "next/image";
import type { ThemeConfig } from "@/themes/types";

export function SectionDivider({ theme }: { theme: ThemeConfig }) {
  if (!theme.assets.divider) return null;

  return (
    <div className="inv-section-divider" aria-hidden="true">
      <span />
      <Image
        alt=""
        height={32}
        src={theme.assets.divider}
        unoptimized
        width={80}
      />
      <span />
    </div>
  );
}
