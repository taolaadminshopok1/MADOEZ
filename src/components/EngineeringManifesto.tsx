"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface WordSpanProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  highlight: boolean;
}

function RevealWord({ word, index, total, progress, highlight }: WordSpanProps) {
  const start = Math.max(0, index / total - 0.1);
  const end = Math.min(1, index / total + 0.08);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block ${
        highlight ? "text-[#DC2626]" : "text-[#F5F5F7]"
      }`}
    >
      {word}
    </motion.span>
  );
}

const STATEMENT_VI = [
  "Mọi",
  "hệ",
  "thống",
  "tôi",
  "xây",
  "dựng",
  "đều",
  "bắt",
  "đầu",
  "từ",
  "tầng",
  "gói",
  "tin",
  "và",
  "độ",
  "trễ",
  "thực.",
  "Ưu",
  "tiên",
  "lõi",
  "Zero-GC,",
  "toán",
  "học",
  "minh",
  "bạch",
  "trên",
  "Rust JNI",
  "và",
  "WinDivert",
  "—",
  "chỉ",
  "đóng",
  "gói",
  "những",
  "gì",
  "kiểm",
  "chứng",
  "được.",
];

const STATEMENT_EN = [
  "Every",
  "system",
  "I",
  "ship",
  "begins",
  "at",
  "the",
  "packet",
  "layer",
  "and",
  "real",
  "latency.",
  "Zero-GC",
  "hot",
  "paths,",
  "explicit",
  "math",
  "in",
  "Rust JNI",
  "and",
  "WinDivert",
  "—",
  "only",
  "shipping",
  "what",
  "survives",
  "testing.",
];

const HIGHLIGHTS = new Set(["Zero-GC,", "Zero-GC", "Rust JNI", "WinDivert"]);

/**
 * Orvante-inspired scroll-linked word opacity reveal manifesto
 * (MotionSites type-and-text-motion.md #10).
 * Keeps rest text accessible and illuminates word-by-word on scroll.
 */
export function EngineeringManifesto() {
  const { lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.32"],
  });

  const words = lang === "vi" ? STATEMENT_VI : STATEMENT_EN;

  return (
    <section
      aria-label="Engineering manifesto"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20"
    >
      <div
        ref={ref}
        className="border-y border-white/[0.07] py-14 sm:py-20"
      >
        {/* Micro-label index format from MotionSites craft.md */}
        <div className="mb-8 flex items-center gap-3 font-mono text-[10.5px] tracking-[0.2em] text-[#8E8E93]">
          <span className="text-[#DC2626]">[ 02 ]</span>
          <span className="h-px w-10 bg-white/20" aria-hidden="true" />
          <span>{lang === "vi" ? "TRIẾT LÝ KỸ THUẬT" : "ENGINEERING MANIFESTO"}</span>
        </div>

        <p className="max-w-4xl text-[clamp(1.65rem,4vw,3.15rem)] font-medium leading-[1.18] tracking-[-0.03em]">
          {words.map((word, idx) => (
            <RevealWord
              key={`${lang}-${idx}-${word}`}
              word={word}
              index={idx}
              total={words.length}
              progress={scrollYProgress}
              highlight={HIGHLIGHTS.has(word)}
            />
          ))}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#52525B]">
          <span>
            {lang === "vi"
              ? "MADOEZVN LAB • TP. HỒ CHÍ MINH, VIỆT NAM"
              : "MADOEZVN LAB • HO CHI MINH CITY, VIETNAM"}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#BFC3CA]/80">
            <span>{lang === "vi" ? "CUỘN ĐỂ ĐỌC" : "SCROLL TO REVEAL"}</span>
            <ArrowDown className="h-3 w-3" />
          </span>
        </div>
      </div>
    </section>
  );
}
