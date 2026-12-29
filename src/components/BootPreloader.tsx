"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OBSIDIAN } from "@/lib/motion";

const SESSION_KEY = "bakicode-booted-v2";

type BootPhase = "hidden" | "drawing" | "sweep" | "split";

/**
 * Tactical Obsidian Boot Sequence.
 * Plays once per browser session (~1.2s), animates Shield-B SVG stroke draw,
 * sweeps a crimson laser scanline, and opens via a vertical split-curtain reveal.
 */
export function BootPreloader() {
  const [phase, setPhase] = useState<BootPhase>("hidden");

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
    setPhase("split");
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
    } catch {
      return;
    }

    setPhase("drawing");

    const tSweep = window.setTimeout(() => setPhase("sweep"), 520);
    const tSplit = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      setPhase("split");
    }, 1150);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(tSweep);
      window.clearTimeout(tSplit);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss]);

  const active = phase === "drawing" || phase === "sweep";

  return (
    <AnimatePresence>
      {phase !== "hidden" && (
        <motion.div
          key="obsidian-boot-root"
          aria-label="Loading Bakicode portfolio"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`fixed inset-0 z-[120] ${
            phase === "split" ? "pointer-events-none" : ""
          }`}
        >
          {/* Top curtain half */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: phase === "split" ? "-100%" : "0%" }}
            transition={{ duration: 0.46, ease: EASE_OBSIDIAN }}
            onAnimationComplete={() => {
              if (phase === "split") setPhase("hidden");
            }}
            className="absolute inset-x-0 top-0 h-1/2 border-b border-white/[0.08] bg-[#050505]"
          />

          {/* Bottom curtain half */}
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: phase === "split" ? "100%" : "0%" }}
            transition={{ duration: 0.46, ease: EASE_OBSIDIAN }}
            className="absolute inset-x-0 bottom-0 h-1/2 border-t border-white/[0.08] bg-[#050505]"
          />

          {/* Subtle laser horizontal seam glow during split */}
          {phase === "split" && (
            <motion.div
              initial={{ scaleX: 1, opacity: 0.9 }}
              animate={{ scaleX: 0.4, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_OBSIDIAN }}
              className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#DC2626] shadow-[0_0_24px_rgba(220,38,38,0.85)]"
            />
          )}

          {/* Centered Shield-B Emblem & Scanline */}
          <motion.div
            animate={{
              opacity: active ? 1 : 0,
              scale: active ? 1 : 0.92,
            }}
            transition={{ duration: 0.22, ease: EASE_OBSIDIAN }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
          >
            <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-24 w-24"
                aria-hidden="true"
              >
                {/* Outer faceted Shield contour draw */}
                <motion.path
                  d="M32 3L55 11.5V33.5L44.5 49.5L32 61L19.5 49.5L9 33.5V11.5L32 3Z"
                  stroke="#BFC3CA"
                  strokeWidth="1.6"
                  strokeLinejoin="miter"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.56, ease: EASE_OBSIDIAN }}
                />
                {/* Inner hairline shield */}
                <motion.path
                  d="M32 7.5L51 14.5V32.5L41.5 46.8L32 55.8L22.5 46.8L13 32.5V14.5L32 7.5Z"
                  stroke="#FFFFFF"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: EASE_OBSIDIAN }}
                />
                {/* Crisp geometric B fill fading in once stroke draws */}
                <motion.path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M21 17H37L41.5 21.5V26L38 29.5L43 34.5V41L38 46H21V17ZM26.5 21.5V27.5H34.5L36 26V23L34.5 21.5H26.5ZM26.5 32.5V41.5H35.5L37.5 39.5V34.5L35.5 32.5H26.5Z"
                  fill="#FFFFFF"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.28, delay: 0.36 }}
                />
                {/* Crimson center bar + shield chevron */}
                <motion.path
                  d="M21 28.6H34.2L35.8 30L34.2 31.4H21V28.6Z"
                  fill="#DC2626"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.22, delay: 0.45, ease: EASE_OBSIDIAN }}
                  style={{ transformOrigin: "21px 30px" }}
                />
                <motion.path
                  d="M23.2 47.6L32 56L40.8 47.6H38L32 53.3L26 47.6H23.2Z"
                  fill="#DC2626"
                  initial={{ opacity: 0, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: 0.5 }}
                />
              </svg>

              {/* Horizontal crimson laser scanline sweep */}
              {phase === "sweep" && (
                <div
                  aria-hidden="true"
                  className="laser-sweep pointer-events-none absolute inset-x-0 top-1/2 h-[2px] bg-[#DC2626] shadow-[0_0_16px_rgba(220,38,38,0.95),0_0_4px_#FFFFFF]"
                />
              )}
            </div>

            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#BFC3CA]">
              <span className="h-1.5 w-1.5 animate-pulse bg-[#DC2626]" />
              <span>BAKICODE // MADOEZVN LAB</span>
            </div>
            <p className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-[#52525B]">
              {phase === "sweep" ? "SHIELD-B VERIFIED" : "INIT TELEMETRY"}
            </p>
          </motion.div>

          {/* Instant Skip Button */}
          {active && (
            <button
              type="button"
              onClick={dismiss}
              className="absolute bottom-7 right-7 z-20 rounded-lg border border-white/[0.12] bg-[#0A0A0C]/90 px-3 py-1.5 font-mono text-[10.5px] tracking-[0.1em] text-[#8E8E93] transition-colors hover:border-[#DC2626]/60 hover:text-[#F5F5F7]"
            >
              Skip [ESC]
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
