"use client";

import { useEffect } from "react";
import type { ThemeConfig } from "@/themes/types";

interface ThemeOrnamentsProps {
  theme: ThemeConfig;
}

/**
 * Renders ornate decorations (floral frames, candles) based on the active theme.
 * These are fixed to the viewport for a persistent luxurious feel.
 */
export function ThemeOrnaments({ theme }: ThemeOrnamentsProps) {
  // ornaments are non-interactive.
  useEffect(() => {}, []);

  return (
    <div className="inv-ornaments-layer" aria-hidden="true">
      {theme.id === "royal-gold" && <RoyalGoldOrnaments />}
      {theme.id === "starlit-night" && <StarlitNightOrnaments />}
      {theme.id === "enchanted-forest" && <EnchantedForestOrnaments />}
      {theme.id === "medieval-parchment" && <MedievalParchmentOrnaments />}
    </div>
  );
}

function RoyalGoldOrnaments() {
  return (
    <>
      <div className="inv-ornament-corner inv-ornament-corner--tl royal-flower" />
      <div className="inv-ornament-corner inv-ornament-corner--tr royal-flower" />
      <div className="inv-ornament-corner inv-ornament-corner--bl royal-flower" />
      <div className="inv-ornament-corner inv-ornament-corner--br royal-flower" />
      
      {/* Candles at the bottom */}
      <div className="inv-candle inv-candle--left">
        <div className="inv-candle-flame" />
        <div className="inv-candle-body" />
      </div>
      <div className="inv-candle inv-candle--right">
        <div className="inv-candle-flame" />
        <div className="inv-candle-body" />
      </div>
    </>
  );
}

function StarlitNightOrnaments() {
  return (
    <>
      <div className="inv-ornament-corner inv-ornament-corner--tl starlit-flower" />
      <div className="inv-ornament-corner inv-ornament-corner--tr starlit-flower" />
      <div className="inv-ornament-corner inv-ornament-corner--bl starlit-flower" />
      <div className="inv-ornament-corner inv-ornament-corner--br starlit-flower" />
    </>
  );
}

function EnchantedForestOrnaments() {
  return (
    <>
      <div className="inv-ornament-corner inv-ornament-corner--tl forest-ivy" />
      <div className="inv-ornament-corner inv-ornament-corner--tr forest-ivy" />
    </>
  );
}

function MedievalParchmentOrnaments() {
  return (
    <>
      <div className="inv-parchment-roll inv-parchment-roll--top" />
      <div className="inv-parchment-roll inv-parchment-roll--bottom" />
    </>
  );
}
