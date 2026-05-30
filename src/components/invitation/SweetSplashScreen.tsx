// src/components/invitation/SweetSplashScreen.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { InvitationConfig } from "@/types/invitation";
import type { ThemeConfig } from "@/themes/types";
import styles from "./SweetSplashScreen.module.css";

interface SweetSplashScreenProps {
  invitation: InvitationConfig;
  onOpen: () => void;
  theme: ThemeConfig;
}

/**
 * A premium, ornamented opening splash for the "sweet‑splash" effect.
 * It uses a looping video background from the assets folder together with a
 * subtle fade‑out animation. The design is deliberately lush – pink‑gold particles
 * swirling behind a decorative frame – matching the "sweet" invitation theme.
 */
export function SweetSplashScreen({
  invitation,
  onOpen,
  theme,
}: SweetSplashScreenProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    // Give the fade‑out animation a moment before revealing the invitation.
    setTimeout(() => {
      onOpen();
    }, 2000); // 2 s total closing duration
  };

  return (
    <motion.div
      className={styles.sweetSplash}
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Video background – a pink‑gold particle swirl from the assets collection */}
      <video
        className={styles.bgVideo}
        src="/assets/vecteezy_3d-heart-pink-heart-particles-float-up-background-with-gold_17525967.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Decorative SVG frame – a subtle gold border */}
      <svg
        className={styles.frame}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          x="10"
          y="10"
          width="980"
          height="980"
          fill="none"
          stroke="gold"
          strokeWidth="20"
          rx="50"
        />
      </svg>

      {/* Call‑to‑action button */}
      <motion.button
        className={styles.openBtn}
        onClick={handleOpen}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        {invitation.welcomeMessage ?? "Open Invitation"}
      </motion.button>
    </motion.div>
  );
}
