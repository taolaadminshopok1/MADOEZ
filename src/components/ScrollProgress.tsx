"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import { SECTION_HUD_MAP, useVfx } from "./VfxContext";

const TELEMETRY_SECTIONS = [
  { id: "overview", code: "01", label: "HERO" },
  { id: "architecture", code: "02", label: "LAB" },
  { id: "projects", code: "03", label: "PROJECTS" },
  { id: "timeline", code: "04", label: "TIMELINE" },
  { id: "contact", code: "05", label: "CONTACT" },
] as const;

export function ScrollProgress() {
  const { triggerTransition } = useVfx();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
    const els = TELEMETRY_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.55] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current =
    TELEMETRY_SECTIONS.find((s) => s.id === activeId) ?? TELEMETRY_SECTIONS[0];

  const jumpTo = (id: string) => {
    triggerTransition(id, SECTION_HUD_MAP[id]);
  };

  return (
    <>
      {/* Top crimson scroll progress beam with subtle glow */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-[#dc2626] via-[#ef4444] to-[#ffffff] shadow-[0_0_12px_rgba(220,38,38,0.65)]"
      />

      {/* Minimalist floating right-edge section telemetry indicator (desktop xl+) */}
      <aside
        aria-label="Section telemetry"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        <div className="mb-1 rounded-md border border-white/[0.08] bg-[#0A0A0C]/85 px-2 py-1 font-mono text-[9.5px] tracking-[0.14em] text-[#BFC3CA] backdrop-blur-md">
          <span className="text-[#DC2626]">{current.code}</span>
          <span className="mx-1 text-[#52525B]">{"//"}</span>
          <span>{current.label}</span>
        </div>

        <div className="flex flex-col items-end gap-2">
          {TELEMETRY_SECTIONS.map((sec) => {
            const active = sec.id === activeId;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpTo(sec.id)}
                title={`${sec.code} // ${sec.label}`}
                aria-label={`Jump to ${sec.label}`}
                className="group flex items-center gap-2 focus:outline-none"
              >
                <span
                  className={`font-mono text-[9px] tracking-[0.14em] transition-all duration-200 ${
                    active
                      ? "translate-x-0 text-[#DC2626] opacity-100"
                      : "translate-x-1 text-[#52525B] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {sec.code}
                </span>
                <span
                  className={`block h-[2px] rounded-full transition-all duration-250 ${
                    active
                      ? "w-6 bg-[#DC2626] shadow-[0_0_8px_rgba(220,38,38,0.8)]"
                      : "w-2.5 bg-white/20 group-hover:w-4 group-hover:bg-white/50"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
