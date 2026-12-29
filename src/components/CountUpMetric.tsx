"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface CountUpMetricProps {
  value: string;
  className?: string;
}

/**
 * Viewport-triggered count-up numeral (MotionSites orvante-agency / type-and-text-motion).
 * Supports exact formats like "100+", "96/96", "60+", "7+".
 * Respects prefers-reduced-motion by snapping immediately to the final value.
 */
export function CountUpMetric({ value, className = "" }: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(value);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!inView || animatedRef.current) return;
    animatedRef.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const target = Number.parseInt(match[1], 10);
    const suffix = match[2] ?? "";
    const isRatio = suffix.startsWith("/");
    const duration = target >= 80 ? 1350 : 1000;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // ease-out-expo curve from MotionSites craft.md
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const current = Math.round(eased * target);
      if (isRatio) {
        setDisplay(`${current}${suffix}`);
      } else {
        setDisplay(`${current}${suffix}`);
      }
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
