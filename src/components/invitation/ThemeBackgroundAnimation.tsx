"mi oluse client";

import { useEffect, useState } from "react";

interface ThemeBackgroundAnimationProps {
  themeId: string;
}

/**
 * Per-theme unique background animations.
 * Pure CSS-driven for performance. Each theme gets a distinct visual signature.
 */
export function ThemeBackgroundAnimation({ themeId }: ThemeBackgroundAnimationProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="inv-bg-animation" data-animation-theme={themeId} aria-hidden="true">
      {themeId === "carnation-poem" && <CarnationPoemAnimation />}
      {themeId === "timeless" && <TimelessAnimation />}
      {themeId === "aqua-blossom" && <AquaBlossomAnimation />}
      {themeId === "union" && <UnionAnimation />}
      {themeId === "royal-gold" && <RoyalGoldAnimation />}
      {themeId === "enchanted-forest" && <EnchantedForestAnimation />}
      {themeId === "starlit-night" && <StarlitNightAnimation />}
      {themeId === "medieval-parchment" && <MedievalParchmentAnimation />}
      {themeId === "pastel-forest" && <PastelForestAnimation />}
    </div>
  );
}

/** Carnation Poem: Falling petals that slowly drift down and rotate */
function CarnationPoemAnimation() {
  return (
    <>
      {Array.from({ length: 12 }).map((_, i) => (
        <span
          key={i}
          className="inv-bg-petal"
          style={{
            left: `${8 + (i * 7.5) % 85}%`,
            animationDelay: `${i * 1.8}s`,
            animationDuration: `${14 + (i % 4) * 3}s`,
            opacity: 0.12 + (i % 3) * 0.06,
            fontSize: `${10 + (i % 3) * 4}px`,
          }}
        >
          ✿
        </span>
      ))}
    </>
  );
}

/** Timeless: Gentle shimmer particles / light sparkles */
function TimelessAnimation() {
  return (
    <>
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="inv-bg-shimmer"
          style={{
            left: `${5 + (i * 5.5) % 90}%`,
            top: `${3 + (i * 7.3) % 90}%`,
            animationDelay: `${i * 1.2}s`,
            animationDuration: `${4 + (i % 5) * 1.5}s`,
          }}
        />
      ))}
    </>
  );
}

/** Aqua Blossom: Floating botanical leaves / leaf silhouettes */
function AquaBlossomAnimation() {
  return (
    <>
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          className="inv-bg-leaf"
          style={{
            left: `${6 + (i * 9) % 88}%`,
            animationDelay: `${i * 2.4}s`,
            animationDuration: `${16 + (i % 3) * 4}s`,
            opacity: 0.08 + (i % 4) * 0.04,
            fontSize: `${12 + (i % 3) * 5}px`,
          }}
        >
          🍃
        </span>
      ))}
    </>
  );
}

/** Union: Minimal drifting heart outlines */
function UnionAnimation() {
  return (
    <>
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className="inv-bg-heart"
          style={{
            left: `${10 + (i * 11) % 80}%`,
            animationDelay: `${i * 2.8}s`,
            animationDuration: `${18 + (i % 3) * 5}s`,
            opacity: 0.06 + (i % 3) * 0.04,
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      ))}
    </>
  );
}

/** Royal Gold: Floating gold dust and glowing embers */
function RoyalGoldAnimation() {
  return (
    <>
      {Array.from({ length: 25 }).map((_, i) => (
        <span
          key={i}
          className="inv-bg-gold-dust"
          style={{
            left: `${(i * 13) % 100}%`,
            top: `${(i * 17) % 100}%`,
            animationDelay: `${i * 0.7}s`,
            animationDuration: `${3 + (i % 6)}s`,
            transform: `scale(${0.5 + (i % 5) * 0.2})`,
          }}
        />
      ))}
    </>
  );
}

/** Enchanted Forest: Glowing fireflies */
function EnchantedForestAnimation() {
  return (
    <>
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          className="inv-bg-firefly"
          style={{
            left: `${(i * 11) % 100}%`,
            top: `${(i * 19) % 100}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${4 + (i % 5)}s`,
          }}
        />
      ))}
    </>
  );
}

/** Starlit Night: Twinkling stars and shooting stars */
function StarlitNightAnimation() {
  return (
    <>
      <div className="inv-bg-stars">
        {Array.from({ length: 50 }).map((_, i) => (
          <span
            key={`star-${i}`}
            className="inv-bg-star"
            style={{
              left: `${(i * 23) % 100}%`,
              top: `${(i * 29) % 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${1.5 + (i % 4)}s`,
              transform: `scale(${0.3 + (i % 4) * 0.2})`,
            }}
          />
        ))}
      </div>
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={`shooting-${i}`}
          className="inv-bg-shooting-star"
          style={{
            top: `${(i * 15)}%`,
            left: `-10%`,
            animationDelay: `${i * 3 + 2}s`,
            animationDuration: `3s`,
          }}
        />
      ))}
    </>
  );
}

/** Medieval Parchment: Floating embers/dust to give an ancient, dimly lit feel */
function MedievalParchmentAnimation() {
  return (
    <>
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={`ember-${i}`}
          className="inv-bg-ember"
          style={{
            left: `${(i * 19) % 100}%`,
            top: `${(i * 23) % 100}%`,
            animationDelay: `${i * 0.9}s`,
            animationDuration: `${4 + (i % 5)}s`,
            transform: `scale(${0.4 + (i % 6) * 0.2})`,
          }}
        />
      ))}
    </>
  );
}

/**
 * Pastel Forest: Looping soft leaf overlay video + falling green leaves + soft gold/white sparks.
 * Uses /themes/pastel-forest/envelope-bg.mp4 as the background video.
 */
function PastelForestAnimation() {
  return (
    <>
      <video
        className="inv-bg-pastel-forest-video"
        src="/themes/pastel-forest/envelope-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />

      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={`forest-spark-${i}`}
          className="inv-bg-pastel-forest-spark"
          style={{
            left: `${(i * 9.5) % 95}%`,
            top: `${20 + (i * 5.8) % 60}%`,
            animationDelay: `${i * 1.4}s`,
            animationDuration: `${5 + (i % 3) * 2}s`,
          }}
        />
      ))}
    </>
  );
}

