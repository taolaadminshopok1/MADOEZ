"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OBSIDIAN } from "@/lib/motion";
import { useVfx } from "./VfxContext";

/**
 * Tactical Dual-Obsidian Shutter + Crimson Laser Scene Transition (~0.75s).
 * Displays target section HUD code (e.g. // 02 · PROJECTS) while scrolling behind the closed shutter.
 */
export function ShutterTransition() {
  const { transition, phase } = useVfx();

  const isClosed = phase === "closing" || phase === "hold";

  return (
    <AnimatePresence>
      {transition && phase !== "idle" && (
        <motion.div
          key={transition.id}
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="pointer-events-none fixed inset-0 z-[115] overflow-hidden"
        >
          {/* Top Shutter Panel */}
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: isClosed ? "0%" : "-100%" }}
            transition={{
              duration: isClosed ? 0.24 : 0.34,
              ease: EASE_OBSIDIAN,
            }}
            className="absolute inset-x-0 top-0 h-1/2 border-b border-[#DC2626]/50 bg-[#050507] shadow-[0_12px_40px_rgba(0,0,0,0.9)]"
          >
            <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          </motion.div>

          {/* Bottom Shutter Panel */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: isClosed ? "0%" : "100%" }}
            transition={{
              duration: isClosed ? 0.24 : 0.34,
              ease: EASE_OBSIDIAN,
            }}
            className="absolute inset-x-0 bottom-0 h-1/2 border-t border-[#DC2626]/50 bg-[#050507] shadow-[0_-12px_40px_rgba(0,0,0,0.9)]"
          >
            <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
          </motion.div>

          {/* Glowing Crimson Laser Seam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: phase === "hold" ? 1 : phase === "closing" ? 0.72 : 0.15,
              opacity: isClosed ? 1 : 0,
            }}
            transition={{ duration: 0.2, ease: EASE_OBSIDIAN }}
            className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#DC2626] to-transparent shadow-[0_0_24px_rgba(220,38,38,0.95),0_0_6px_#FFFFFF]"
          />

          {/* Centered Target Scene HUD Code */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, letterSpacing: "0.34em" }}
            animate={{
              opacity: phase === "hold" ? 1 : 0,
              scale: phase === "hold" ? 1 : 0.96,
              letterSpacing: phase === "hold" ? "0.24em" : "0.3em",
            }}
            transition={{ duration: 0.16, ease: EASE_OBSIDIAN }}
            className="absolute inset-0 flex items-center justify-center px-6"
          >
            <div className="inline-flex items-center gap-3 rounded-lg border border-[#DC2626]/45 bg-[#0A0A0C]/95 px-5 py-2.5 font-mono text-xs font-semibold text-[#F5F5F7] shadow-[0_0_32px_rgba(220,38,38,0.28)] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#DC2626] shadow-[0_0_8px_#DC2626]" />
              <span>{transition.label}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
