"use client";

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  return (
    <button
      aria-label={isPlaying ? "Müziği durdur" : "Müziği başlat"}
      className="inv-music-button"
      data-playing={isPlaying}
      onClick={onToggle}
      type="button"
    >
      <span aria-hidden="true">{isPlaying ? "II" : "♪"}</span>
    </button>
  );
}
