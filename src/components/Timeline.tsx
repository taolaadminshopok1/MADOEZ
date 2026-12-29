"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_ENTRIES, UI_COPY } from "@/data/profile";
import { EASE_OBSIDIAN, maskedHeaderReveal } from "@/lib/motion";
import { useLanguage } from "./LanguageContext";
import { SpotlightCard } from "./SpotlightCard";
import { InlineCodeText } from "./InlineCodeText";
import { ScrambleText } from "./ScrambleText";

export function Timeline() {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="timeline"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="max-w-2xl"
      >
        <motion.div variants={maskedHeaderReveal}>
          <p className="font-mono text-[10.5px] tracking-[0.18em] text-[#DC2626]">
            <ScrambleText text={UI_COPY.timeline.eyebrow[lang]} mode="hover" />
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
            {UI_COPY.timeline.title[lang]}
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#8E8E93]">
            {UI_COPY.timeline.subtitle[lang]}
          </p>
        </motion.div>
      </motion.div>

      <div ref={containerRef} className="relative mt-11 pl-7 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[11px] top-2 w-px bg-white/[0.08] sm:left-[15px]"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY }}
          className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-[#DC2626] via-[#EF4444] to-white/40 sm:left-[15px]"
        />

        <div className="space-y-5">
          {TIMELINE_ENTRIES.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: EASE_OBSIDIAN,
              }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-7 top-6 flex h-6 w-6 items-center justify-center rounded-full border bg-[#050505] sm:-left-10 sm:h-8 sm:w-8 ${
                  entry.future
                    ? "border-dashed border-white/30"
                    : "border-[#DC2626]/55 shadow-[0_0_14px_rgba(220,38,38,0.3)]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    entry.future ? "bg-white/45" : "bg-[#DC2626]"
                  }`}
                />
              </span>

              <SpotlightCard
                variant={entry.future ? "default" : "crimson"}
                className={`rounded-2xl p-5 sm:p-6 ${
                  entry.future ? "border-dashed border-white/[0.16]" : ""
                }`}
              >
                <div className="relative z-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md border border-[#DC2626]/35 bg-[#DC2626]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#EF4444] tabular-nums">
                      {entry.period}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#52525B]">
                      {entry.tag}
                    </span>
                  </div>
                </div>

                <h3 className="relative z-10 mt-3 text-[19px] font-bold tracking-[-0.02em] text-[#F5F5F7]">
                  {entry.title[lang]}
                </h3>

                <ul className="relative z-10 mt-3 space-y-2">
                  {entry.points[lang].map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#8E8E93]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#DC2626]/85"
                      />
                      <span>
                        <InlineCodeText text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
