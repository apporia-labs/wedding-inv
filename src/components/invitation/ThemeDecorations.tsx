import Image from "next/image";
import type { ThemeConfig } from "@/themes/types";

export function ThemeDecorations({ theme }: { theme: ThemeConfig }) {
  const decorations = theme.assets.decorations;

  if (!decorations?.pageTop && !decorations?.pageBottom) return null;

  return (
    <div className="inv-theme-decorations" aria-hidden="true">
      {decorations.pageTop && (
        <Image
          alt=""
          className="inv-theme-decorations__spray inv-theme-decorations__spray--top"
          height={420}
          priority
          src={decorations.pageTop}
          unoptimized
          width={520}
        />
      )}
      {decorations.pageBottom && (
        <Image
          alt=""
          className="inv-theme-decorations__spray inv-theme-decorations__spray--bottom"
          height={420}
          src={decorations.pageBottom}
          unoptimized
          width={520}
        />
      )}
    </div>
  );
}
