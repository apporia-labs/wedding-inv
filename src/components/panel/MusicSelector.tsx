"use client";

import React, { useState } from "react";
import { COPY } from "@/lib/copy";
import { Play, Pause, Disc } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_TRACKS = [
  { id: "1", title: "Always With You", artist: "Augustine" },
  { id: "2", title: "Guna", artist: "Martin Landh" },
  { id: "3", title: "The Way", artist: "Asher Lee" },
  { id: "4", title: "With You by My Side", artist: "Anna Landström" },
  { id: "5", title: "'Til the End of Time", artist: "Gamma Skies" },
  { id: "6", title: "The Big Aisle", artist: "John Runefelt" },
  { id: "7", title: "Coyote Wedding", artist: "Martin Klem" },
  { id: "8", title: "Winter Wedding", artist: "Ludvig Moulin" },
  { id: "9", title: "Leave the Porch Light On", artist: "Cory Alstad" },
];

export default function MusicSelector() {
  const [selectedTrackId, setSelectedTrackId] = useState("5");
  const [isPlaying, setIsPlaying] = useState(false);

  const selectedTrack = MOCK_TRACKS.find(t => t.id === selectedTrackId);

  return (
    <div className="space-y-6">
      {/* Selected Track Card */}
      {selectedTrack && (
        <div className="p-4 bg-mk-bg-surface border border-mk-border rounded-card flex items-center gap-4">
          <div className="w-12 h-12 bg-mk-text rounded-full flex items-center justify-center flex-shrink-0">
            <Disc className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-mk-text truncate">{selectedTrack.title}</h4>
            <p className="text-sm text-mk-text-secondary truncate">{selectedTrack.artist}</p>
          </div>
        </div>
      )}

      {/* Mini Player */}
      <div className="space-y-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-mk-text text-white hover:bg-mk-text/90 transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-1" />}
          </button>
          <div className="flex-1 flex items-center gap-2 text-xs text-mk-text-secondary font-mono">
            <span>0:00</span>
            <div className="flex-1 h-1 bg-mk-border rounded-full relative">
              <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-mk-text rounded-full"></div>
            </div>
            <span>3:05</span>
          </div>
        </div>
        <p className="text-xs text-mk-text-muted italic">{COPY.panel.settings.invitationSettings.music.playerHint}</p>
      </div>

      {/* Playlist */}
      <div className="space-y-4">
        <h5 className="text-xs font-semibold tracking-wider text-mk-text-secondary uppercase">ENSTRÜMANTAL</h5>
        <div className="space-y-2">
          {MOCK_TRACKS.map((track) => (
            <label key={track.id} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center w-4 h-4 border border-mk-border-strong rounded-full">
                {selectedTrackId === track.id && (
                  <div className="w-2 h-2 bg-mk-text rounded-full" />
                )}
              </div>
              <span className={cn(
                "text-sm transition-colors",
                selectedTrackId === track.id ? "text-mk-text font-medium" : "text-mk-text-secondary group-hover:text-mk-text"
              )}>
                {track.title} — {track.artist}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
