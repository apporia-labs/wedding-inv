"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRef, useState } from "react";
import { getMusicTrack } from "@/constants/music";
import type {
  InvitationConfig,
  InvitationRenderMode,
} from "@/types/invitation";
import type { ThemeConfig } from "@/themes/types";
import { DemoBanner } from "./DemoBanner";
import { MusicPlayer } from "./MusicPlayer";
import { SplashScreen } from "./SplashScreen";
import { SweetSplashScreen } from "./SweetSplashScreen";
import { PeonySplashScreen } from "./PeonySplashScreen";
import { ForestSplashScreen } from "./ForestSplashScreen";
import { ThemeDecorations } from "./ThemeDecorations";
import { ThemeBackgroundAnimation } from "./ThemeBackgroundAnimation";
import { ThemeOrnaments } from "./ThemeOrnaments";

interface InvitationRuntimeProps {
  children: ReactNode;
  invitation: InvitationConfig;
  mode: InvitationRenderMode;
  theme: ThemeConfig;
  themeStyle: CSSProperties & Record<`--${string}`, string>;
}

export function InvitationRuntime({
  children,
  invitation,
  mode,
  theme,
  themeStyle,
}: InvitationRuntimeProps) {
  const introEffect = invitation.introEffect ?? theme.introEffect;
  const startsOpen = introEffect === null;
  const [isOpen, setIsOpen] = useState(startsOpen);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = getMusicTrack(invitation.musicTrackId);
  const runtimeStyle = {
    ...themeStyle,
    ...(theme.assets.decorations?.sectionMark
      ? {
          "--inv-section-mark-image": `url("${theme.assets.decorations.sectionMark}")`,
        }
      : {}),
  };

  async function playMusic() {
    if (!track || !audioRef.current) return;
    try {
      await audioRef.current.play();
      setIsMusicPlaying(true);
    } catch {
      setIsMusicPlaying(false);
    }
  }

  async function handleOpen() {
    setIsOpen(true);
    await playMusic();
  }

  async function handleMusicToggle() {
    if (!track || !audioRef.current) return;

    if (audioRef.current.paused) {
      await playMusic();
      return;
    }

    audioRef.current.pause();
    setIsMusicPlaying(false);
  }

  return (
    <div
      className="invitation-root"
      data-invitation-mode={mode}
      data-theme={theme.id}
      style={runtimeStyle}
    >
      {mode === "demo" && <DemoBanner />}
      <ThemeDecorations theme={theme} />
      <ThemeOrnaments theme={theme} />
      <ThemeBackgroundAnimation themeId={theme.id} />

      {track && (
        <audio
          ref={audioRef}
          loop
          preload="none"
          src={track.fullUrl}
          onPause={() => setIsMusicPlaying(false)}
          onPlay={() => setIsMusicPlaying(true)}
        />
      )}

      {!isOpen && introEffect === "splash" && (
        <SplashScreen invitation={invitation} onOpen={handleOpen} theme={theme} />
      )}
      {!isOpen && introEffect === "sweet-splash" && (
        <SweetSplashScreen invitation={invitation} onOpen={handleOpen} theme={theme} />
      )}
      {!isOpen && introEffect === "peony-envelope" && (
        <PeonySplashScreen invitation={invitation} onOpen={handleOpen} theme={theme} />
      )}
      {!isOpen && introEffect === "forest-envelope" && (
        <ForestSplashScreen invitation={invitation} onOpen={handleOpen} theme={theme} />
      )}

      {track && (
        <MusicPlayer isPlaying={isMusicPlaying} onToggle={handleMusicToggle} />
      )}

      <main 
        className="invitation-flow"
        style={{ display: isOpen ? "block" : "none" }}
      >
        {children}
      </main>
    </div>
  );
}
