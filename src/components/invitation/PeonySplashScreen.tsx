// src/components/invitation/PeonySplashScreen.tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { InvitationConfig } from "@/types/invitation";
import type { ThemeConfig } from "@/themes/types";
import { HeroSection } from "./sections/HeroSection";
import styles from "./PeonySplashScreen.module.css";
import { COPY } from "@/lib/copy";

interface PeonySplashScreenProps {
  invitation: InvitationConfig;
  onOpen: () => void;
  theme: ThemeConfig;
}

export function PeonySplashScreen({
  invitation,
  onOpen,
  theme,
}: PeonySplashScreenProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleEnvelopeClick = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Smoothly transition to the main invitation after the fadeout animation sequence
    setTimeout(() => {
      onOpen();
    }, 2400); // 2.4s total animation duration
  };

  return (
    <motion.div
      className={styles.peonySplash}
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1 }}
      transition={{ duration: 0.8, delay: isOpening ? 1.6 : 0, ease: "easeInOut" }}
    >
      {/* Background is completely transparent so the global ThemeBackgroundAnimation plays continuously underneath, ensuring 100% perfect sync. */}

      {/* Realistic 3D Opening Envelope Wrapper */}
      <div className="inv-splash__perspective-container" style={{ zIndex: 10 }}>
        <motion.div 
          className="inv-envelope-wrapper"
          initial={{ y: "100%", scale: 0.85, rotateZ: -5 }}
          animate={{ 
            y: isOpening ? "10%" : "0%", 
            scale: isOpening ? 1 : 0.85,
            rotateZ: isOpening ? 0 : -5
          }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={handleEnvelopeClick}
        >
          {/* Back of Envelope */}
          <div className="inv-envelope__back" />

          {/* The Invitation Card inside */}
          <motion.div 
            className="inv-envelope__card-container"
            initial={{ y: 0, opacity: 0, scale: 0.9 }}
            animate={{ 
              y: isOpening ? "-60%" : 0,
              opacity: isOpening ? 1 : 0,
              scale: isOpening ? 1 : 0.9
            }}
            transition={{ 
              y: { duration: 1.2, delay: isOpening ? 0.8 : 0, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.4, delay: isOpening ? 0.8 : 0 },
              scale: { duration: 1.2, delay: isOpening ? 0.8 : 0, ease: [0.16, 1, 0.3, 1] }
            }}
          >
            <div className="inv-splash__card" style={{ background: theme.cssVars.invPaper }}>
              <div className="inv-splash__live-preview">
                <HeroSection invitation={invitation} theme={theme} />
              </div>
            </div>
          </motion.div>

          {/* Envelope Front Left & Right Flaps */}
          <div className="inv-envelope__front-flaps" />

          {/* Envelope Top Flap (Opens) */}
          <motion.div 
            className="inv-envelope__top-flap"
            initial={{ rotateX: 0 }}
            animate={{ rotateX: isOpening ? 180 : 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
          />

          {/* Wax Seal with beautiful stacked initials */}
          <AnimatePresence>
            {!isOpening && (
              <motion.div 
                className="inv-envelope__seal"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className="inv-envelope__seal-initials">
                  {invitation.brideFirstName[0]} & {invitation.groomFirstName[0]}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          
          <AnimatePresence>
            {!isOpening && (
              <motion.div
                className="inv-envelope__cta-wrapper"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                <span className="inv-splash__cta">{COPY.splash.cta}</span>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </div>
    </motion.div>
  );
}
