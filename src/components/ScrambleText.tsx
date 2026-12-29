"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useVfx } from "./VfxContext";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_-+*<>=";

function pickGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

interface ScrambleTextProps {
  text: string;
  mode?: "hover" | "mount" | "both";
  delay?: number;
  className?: string;
}

/**
 * Zero-jitter monospace scramble/decode micro-accent
 * (Motionsites v3.2.0 type-and-text-motion.md #7).
 */
export function ScrambleText({
  text,
  mode = "hover",
  delay = 180,
  className = "",
}: ScrambleTextProps) {
  const { vfxEnabled } = useVfx();
  const [rendered, setRendered] = useState<string>(text);
  const timerRef = useRef<number | null>(null);
  const delayRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (delayRef.current !== null) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }
  }, []);

  const runScramble = useCallback(
    (framesPerChar: number) => {
      if (!vfxEnabled || typeof window === "undefined") {
        setRendered(text);
        return;
      }
      stop();
      let frame = 0;
      timerRef.current = window.setInterval(() => {
        const revealed = Math.floor(frame / framesPerChar);
        if (revealed >= text.length) {
          stop();
          setRendered(text);
          return;
        }
        let next = "";
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === " " || ch === "•" || ch === "/" || ch === "·") {
            next += ch;
          } else if (i < revealed) {
            next += ch;
          } else if (i < revealed + 4) {
            next += pickGlyph();
          } else {
            next += ch;
          }
        }
        setRendered(next);
        frame += 1;
      }, 28);
    },
    [stop, text, vfxEnabled]
  );

  useEffect(() => {
    setRendered(text);
    if (!vfxEnabled || (mode !== "mount" && mode !== "both")) return;
    delayRef.current = window.setTimeout(() => runScramble(2), delay);
    return () => stop();
  }, [delay, mode, runScramble, stop, text, vfxEnabled]);

  const handleEnter = () => {
    if (mode === "hover" || mode === "both") {
      runScramble(2);
    }
  };

  const handleLeave = () => {
    if (mode === "hover" || mode === "both") {
      stop();
      setRendered(text);
    }
  };

  return (
    <span
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={className}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{rendered}</span>
    </span>
  );
}
