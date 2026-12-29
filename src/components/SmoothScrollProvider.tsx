"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useVfx } from "./VfxContext";

/**
 * Buttery inertial scroll powered by Lenis with clean useEffect teardown.
 * Respects VFX: OFF by destroying Lenis and falling back to native scroll.
 */
export function SmoothScrollProvider() {
  const { vfxEnabled, registerScroller } = useVfx();

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!vfxEnabled) {
      registerScroller((targetId, immediate) => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
      });
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.15,
      autoRaf: false,
    });

    registerScroller((targetId, immediate) => {
      const el = document.getElementById(targetId);
      if (!el) return;
      lenis.scrollTo(el, {
        offset: -12,
        immediate: Boolean(immediate),
      });
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [registerScroller, vfxEnabled]);

  return null;
}
