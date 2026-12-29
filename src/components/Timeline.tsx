"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_ENTRIES, UI_COPY } from "@/data/profile";
import { useLanguage } from "./LanguageContext";
import { SpotlightCard } from "./SpotlightCard";
import { InlineCodeText } from "./InlineCodeText";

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
      <div className="max-w-2xl">
        <p className="font-mono text-[10.5px] tracking-[0.18em] text-[#e11d48]">
          {UI_COPY.timeline.eyebrow[lang]}
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
          {UI_COPY.timeline.title[lang]}
        </h2>
        <p className="mt-3 text-[14.5px] leading-[1.65] text-[#8e8e93]">
          {UI_COPY.timeline.subtitle[lang]}
        </p>
      </div>

      <div ref={containerRef} className="relative mt-11 pl-7 sm:pl-10">
        {/* Static track hairline */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[11px] top-2 w-px bg-white/[0.08] sm:left-[15px]"
        />
        {/* Animated crimson scroll-linked rail */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY }}
          className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-[#e11d48] via-[#dc2626] to-white/40 sm:left-[15px]"
        />

        <div className="space-y-5">
          {TIMELINE_ENTRIES.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Timeline Node Beacon */}
              <span
                aria-hidden="true"
                className={`absolute -left-7 top-6 flex h-6 w-6 items-center justify-center rounded-full border bg-[#050505] sm:-left-10 sm:h-8 sm:w-8 ${
                  entry.future
                    ? "border-dashed border-white/30"
                    : "border-[#e11d48]/55 shadow-[0_0_14px_rgba(225,29,72,0.3)]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    entry.future ? "bg-white/45" : "bg-[#e11d48]"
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
                    <span className="rounded-md border border-[#e11d48]/35 bg-[#e11d48]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#f43f5e] tabular-nums">
                      {entry.period}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#52525b]">
                      {entry.tag}
                    </span>
                  </div>
                </div>

                <h3 className="relative z-10 mt-3 text-[19px] font-bold tracking-[-0.02em] text-[#f5f5f7]">
                  {entry.title[lang]}
                </h3>

                <ul className="relative z-10 mt-3 space-y-2">
                  {entry.points[lang].map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#8e8e93]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#e11d48]/80"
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
