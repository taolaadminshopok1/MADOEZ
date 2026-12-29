"use client";

import React, { useEffect, useState } from "react";
import {
  Disc3,
  ExternalLink,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { PLAYLIST, UI_COPY } from "@/data/profile";
import { useLanguage } from "./LanguageContext";
import { SpotlightCard } from "./SpotlightCard";

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = Math.floor(totalSeconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function MusicWidget() {
  const { lang } = useLanguage();
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(42);

  const track = PLAYLIST[index];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= track.durationSec) {
          setIndex((cur) => (cur + 1) % PLAYLIST.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, track.durationSec]);

  const selectTrack = (nextIdx: number) => {
    setIndex(nextIdx);
    setElapsed(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    const next = (index - 1 + PLAYLIST.length) % PLAYLIST.length;
    setIndex(next);
    setElapsed(0);
  };

  const handleNext = () => {
    const next = (index + 1) % PLAYLIST.length;
    setIndex(next);
    setElapsed(0);
  };

  const progress = Math.min(100, (elapsed / track.durationSec) * 100);

  return (
    <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#52525b]">
              {UI_COPY.music.eyebrow[lang]}
            </p>
            <h3 className="mt-1 text-[15px] font-semibold text-[#f5f5f7]">
              {UI_COPY.music.title[lang]}
            </h3>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9.5px] tracking-[0.1em] ${
              isPlaying
                ? "border-[#e11d48]/45 bg-[#e11d48]/10 text-[#f43f5e]"
                : "border-white/[0.08] bg-white/[0.02] text-[#8e8e93]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPlaying ? "animate-pulse bg-[#e11d48]" : "bg-[#52525b]"
              }`}
            />
            {isPlaying ? UI_COPY.music.playing[lang] : UI_COPY.music.paused[lang]}
          </span>
        </div>

        {/* Active Turntable Row */}
        <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/[0.07] bg-[#070709] p-3.5">
          {/* Spinning minimal disc */}
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#0e0e13]">
            <Disc3
              className={`h-11 w-11 text-white/20 ${isPlaying ? "vinyl-spinning" : ""}`}
              strokeWidth={1.2}
            />
            <span className="absolute h-4 w-4 rounded-full border border-[#e11d48]/70 bg-[#1a0a0f]" />
            <span className="absolute h-1.5 w-1.5 rounded-full bg-[#e11d48]" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold text-[#f5f5f7]">
              {track.title}
            </p>
            <p className="truncate text-[12px] text-[#8e8e93]">{track.artist}</p>
            <p className="mt-1 font-mono text-[10px] text-[#52525b]">
              {track.mood[lang]} • {track.bpm} BPM
            </p>
          </div>

          {/* Compact 4-bar equalizer */}
          <div className="flex h-6 items-end gap-[3px] pr-1" aria-hidden="true">
            {["eq-bar-1", "eq-bar-2", "eq-bar-3", "eq-bar-4"].map((cls, i) => (
              <span
                key={cls}
                className={`w-[3px] rounded-full ${
                  isPlaying ? `${cls} bg-[#e11d48]` : "bg-white/20"
                }`}
                style={{
                  height: isPlaying ? "100%" : `${35 + i * 14}%`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Visual Waveform Bars */}
        <div className="mt-4 flex h-10 items-end justify-between gap-1 px-0.5" aria-hidden="true">
          {track.bars.map((val, i) => {
            const barProgress = (i / track.bars.length) * 100;
            const passed = barProgress <= progress;
            return (
              <span
                key={`${track.id}-bar-${i}`}
                className={`flex-1 rounded-sm transition-all duration-300 ${
                  passed ? "bg-[#e11d48]/85" : "bg-white/[0.09]"
                } ${isPlaying ? `eq-bar-${(i % 4) + 1}` : ""}`}
                style={{ height: `${Math.max(18, Math.round(val * 100))}%` }}
              />
            );
          })}
        </div>

        {/* Progress Scrubber + Playback Controls */}
        <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#52525b] tabular-nums">
          <span>{formatTime(elapsed)}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous track"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] text-[#8e8e93] transition-colors hover:border-white/20 hover:text-[#f5f5f7]"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              id="music-play-toggle"
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause visualizer" : "Play visualizer"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f7] text-[#050505] transition-transform hover:scale-105"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next track"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] text-[#8e8e93] transition-colors hover:border-white/20 hover:text-[#f5f5f7]"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>
          <span>{track.duration}</span>
        </div>

        {/* Track Selector List */}
        <div className="mt-4 max-h-[152px] space-y-1 overflow-y-auto pr-1">
          {PLAYLIST.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTrack(i)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                  active
                    ? "border border-[#e11d48]/30 bg-[#e11d48]/[0.08] text-[#f5f5f7]"
                    : "border border-transparent text-[#8e8e93] hover:bg-white/[0.04] hover:text-[#d4d4d8]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="font-mono text-[10px] text-[#52525b] tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="truncate text-[12px] font-medium">{item.title}</span>
                </span>
                <span className="shrink-0 font-mono text-[10px] text-[#52525b] tabular-nums">
                  {item.duration}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* External playback links (zero broken MP3 files) */}
      <div className="relative z-10 mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
        <span className="hidden min-w-0 items-center gap-1.5 font-mono text-[9.5px] text-[#52525b] sm:inline-flex">
          <Music2 className="h-3 w-3 shrink-0" />
          <span className="truncate">{UI_COPY.music.visualNote[lang]}</span>
        </span>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <a
            href={track.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#d4d4d8] transition-colors hover:border-[#e11d48]/50 hover:text-white"
          >
            {UI_COPY.music.openYoutube[lang]}
            <ExternalLink className="h-2.5 w-2.5 shrink-0" />
          </a>
          <a
            href={track.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#d4d4d8] transition-colors hover:border-emerald-500/45 hover:text-white"
          >
            {UI_COPY.music.openSpotify[lang]}
            <ExternalLink className="h-2.5 w-2.5 shrink-0" />
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
}
