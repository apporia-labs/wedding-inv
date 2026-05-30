import Image from "next/image";
import type { CSSProperties } from "react";
import type { ThemeConfig, ThemeSceneId } from "@/themes/types";

interface SectionSceneProps {
  sectionId: ThemeSceneId;
  theme: ThemeConfig;
}

export function SectionScene({ sectionId, theme }: SectionSceneProps) {
  const scene = theme.assets.decorations?.sectionScenes?.[sectionId];

  if (!scene) return null;

  const style = {
    "--inv-scene-width": scene.width ?? "min(28rem, 72cqw)",
    "--inv-scene-opacity": scene.opacity ?? "0.94",
    "--inv-scene-offset-y": scene.offsetY ?? "0px",
  } as CSSProperties & Record<`--${string}`, string>;

  return (
    <div
      aria-hidden="true"
      className={[
        "inv-section-scene",
        `inv-section-scene--${scene.placement ?? "bottom"}`,
        `inv-section-scene--${scene.align ?? "center"}`,
      ].join(" ")}
      style={style}
    >
      <Image
        alt=""
        className="inv-section-scene__image"
        height={720}
        src={scene.src}
        unoptimized
        width={720}
      />
    </div>
  );
}
