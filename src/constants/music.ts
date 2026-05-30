export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  category: "romantic" | "instrumental" | "classic" | "modern";
  durationSeconds: number;
  previewUrl: string;
  fullUrl: string;
}

const SILENT_AUDIO_PLACEHOLDER =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQQAAAAAAA==";

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "timeless-demo",
    title: "Timeless Demo",
    artist: "[MARKA] Studio",
    category: "instrumental",
    durationSeconds: 8,
    previewUrl: SILENT_AUDIO_PLACEHOLDER,
    fullUrl: SILENT_AUDIO_PLACEHOLDER,
  },
];

export function getMusicTrack(id: string | null): MusicTrack | null {
  if (!id) return null;
  return MUSIC_TRACKS.find((track) => track.id === id) ?? null;
}
