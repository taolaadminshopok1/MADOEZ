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
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= track.durationSec) {
          setIndex((cur) => (cur + 1) % PLAYLIST.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, track.durationSec]);

  const selectTrack = (nextIdx: number) => {
    setIndex(nextIdx);
    setElapsed(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setIndex((index - 1 + PLAYLIST.length) % PLAYLIST.length);
    setElapsed(0);
  };

  const handleNext = () => {
    setIndex((index + 1) % PLAYLIST.length);
    setElapsed(0);
  };

  const progress = Math.min(100, (elapsed / track.durationSec) * 100);

  return (
    <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#52525B]">
              {UI_COPY.music.eyebrow[lang]}
            </p>
            <h3 className="mt-1 text-[15px] font-semibold text-[#F5F5F7]">
              {UI_COPY.music.title[lang]}
            </h3>
          </div>
          <span
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[9.5px] tracking-[0.1em] ${
              isPlaying
                ? "border-[#DC2626]/45 bg-[#DC2626]/12 text-[#EF4444]"
                : "border-white/[0.08] bg-white/[0.02] text-[#8E8E93]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isPlaying ? "animate-pulse bg-[#DC2626]" : "bg-[#52525B]"
              }`}
            />
            {isPlaying ? UI_COPY.music.playing[lang] : UI_COPY.music.paused[lang]}
          </span>
        </div>

        {/* Active Turntable Row */}
        <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/[0.07] bg-[#070709] p-3.5">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#0E0E13]">
            <Disc3
              className={`h-11 w-11 text-white/20 ${isPlaying ? "vinyl-spinning" : ""}`}
              strokeWidth={1.2}
            />
            <span className="absolute h-4 w-4 rounded-full border border-[#DC2626]/70 bg-[#1A0A0C]" />
            <span className="absolute h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold text-[#F5F5F7]">
              {track.title}
            </p>
            <p className="truncate text-[12px] text-[#8E8E93]">{track.artist}</p>
            <p className="mt-1 font-mono text-[10px] text-[#52525B]">
              {track.mood[lang]} • {track.bpm} BPM
            </p>
          </div>

          <div className="flex h-6 items-end gap-[3px] pr-1" aria-hidden="true">
            {["eq-bar-1", "eq-bar-2", "eq-bar-3", "eq-bar-4"].map((cls, i) => (
              <span
                key={cls}
                className={`w-[3px] rounded-full ${
                  isPlaying ? `${cls} bg-[#DC2626]` : "bg-white/20"
                }`}
                style={{
                  height: isPlaying ? "100%" : `${35 + i * 14}%`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Precision Inline SVG Audio-Spectrum Visualizer */}
        <div className="mt-4 rounded-lg border border-white/[0.05] bg-[#070709] px-2.5 py-2" aria-hidden="true">
          <svg viewBox="0 0 320 44" className="h-10 w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Baseline crosshair */}
            <line x1="0" y1="41" x2="320" y2="41" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            {track.bars.map((val, i) => {
              const barW = 13;
              const gap = 7;
              const x = i * (barW + gap) + 4;
              const barH = Math.max(6, Math.round(val * 36));
              const y = 40 - barH;
              const barProgress = (i / track.bars.length) * 100;
              const passed = barProgress <= progress;
              return (
                <g key={`${track.id}-svgbar-${i}`}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={barH}
                    rx="2"
                    fill={passed ? "#DC2626" : "rgba(191,195,202,0.16)"}
                    fillOpacity={passed ? 0.9 : 1}
                    className={isPlaying ? `eq-bar-${(i % 4) + 1}` : ""}
                    style={{
                      transformOrigin: `${x + barW / 2}px 40px`,
                    }}
                  />
                  {/* Subtle top peak cap */}
                  <rect
                    x={x}
                    y={Math.max(1, y - 3)}
                    width={barW}
                    height="1.6"
                    rx="0.8"
                    fill={passed ? "#FFFFFF" : "rgba(255,255,255,0.22)"}
                    fillOpacity={passed ? 0.85 : 0.6}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Progress Scrubber + Playback Controls */}
        <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-[#52525B] tabular-nums">
          <span>{formatTime(elapsed)}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous track"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] text-[#8E8E93] transition-colors hover:border-white/20 hover:text-[#F5F5F7]"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              id="music-play-toggle"
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause visualizer" : "Play visualizer"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#050505] transition-transform hover:scale-105 active:scale-95"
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
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] text-[#8E8E93] transition-colors hover:border-white/20 hover:text-[#F5F5F7]"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
          </div>
          <span>{track.duration}</span>
        </div>

        {/* Track Selector List */}
        <div className="mt-3.5 max-h-[152px] space-y-1 overflow-y-auto pr-1">
          {PLAYLIST.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTrack(i)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                  active
                    ? "border border-[#DC2626]/35 bg-[#DC2626]/[0.09] text-[#F5F5F7]"
                    : "border border-transparent text-[#8E8E93] hover:bg-white/[0.04] hover:text-[#BFC3CA]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="font-mono text-[10px] text-[#52525B] tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="truncate text-[12px] font-medium">{item.title}</span>
                </span>
                <span className="shrink-0 font-mono text-[10px] text-[#52525B] tabular-nums">
                  {item.duration}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* External playback links */}
      <div className="relative z-10 mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
        <span className="hidden min-w-0 items-center gap-1.5 font-mono text-[9.5px] text-[#52525B] sm:inline-flex">
          <Music2 className="h-3 w-3 shrink-0" />
          <span className="truncate">{UI_COPY.music.visualNote[lang]}</span>
        </span>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <a
            href={track.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#BFC3CA] transition-colors hover:border-[#DC2626]/50 hover:text-white"
          >
            {UI_COPY.music.openYoutube[lang]}
            <ExternalLink className="h-2.5 w-2.5 shrink-0" />
          </a>
          <a
            href={track.spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#BFC3CA] transition-colors hover:border-emerald-500/45 hover:text-white"
          >
            {UI_COPY.music.openSpotify[lang]}
            <ExternalLink className="h-2.5 w-2.5 shrink-0" />
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
}
