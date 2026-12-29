"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Check, Copy } from "lucide-react";
import { PROFILE, UI_COPY } from "@/data/profile";
import { copyText } from "@/lib/motion";
import { useLanguage } from "./LanguageContext";
import { useToast } from "./ToastContext";
import { GitHubIcon } from "./SocialIcons";
import { InlineCodeText } from "./InlineCodeText";
import { MagneticButton } from "./MagneticButton";
import { InteractiveTerminal } from "./InteractiveTerminal";
import { ScrambleText } from "./ScrambleText";
import { SECTION_HUD_MAP, useVfx } from "./VfxContext";

interface HeroProps {
  onOpenProjectById: (id: string) => void;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero({ onOpenProjectById }: HeroProps) {
  const { lang } = useLanguage();
  const { notify } = useToast();
  const { triggerTransition } = useVfx();
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleCopyDiscord = async () => {
    await copyText(PROFILE.discordHandle);
    setCopiedDiscord(true);
    notify(UI_COPY.hero.discordCopied[lang]);
    setTimeout(() => setCopiedDiscord(false), 1800);
  };

  return (
    <section
      id="overview"
      className="relative mx-auto max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pb-20 sm:pt-36"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Editorial Identity & MotionSites Blur-Rise Choreography */}
        <div className="flex flex-col items-start lg:col-span-6">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.04, ease: EASE_EXPO }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-2xl border border-white/[0.1] bg-[#0B0B0E]/90 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] text-[#BFC3CA] sm:rounded-full"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{PROFILE.statusBadge[lang]}</span>
          </motion.div>

          {/* Primary H1 — Staggered Blur-Rise (MotionSites type-and-text-motion.md #1) */}
          <motion.h1
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.95, delay: 0.14, ease: EASE_EXPO }}
            className="text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-[#FFFFFF] sm:text-5xl lg:text-[58px]"
          >
            {PROFILE.fullName}
          </motion.h1>

          {/* Mono Subtitle with kinetic scramble decode */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.28, ease: EASE_EXPO }}
            className="mt-3 font-mono text-[13px] tracking-[-0.01em] text-[#DC2626] sm:text-[14px]"
          >
            <ScrambleText text={PROFILE.aka} mode="both" delay={420} />
          </motion.p>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: EASE_EXPO }}
            className="mt-5 max-w-xl text-[15px] leading-[1.7] text-[#8E8E93] sm:text-[15.5px]"
          >
            <InlineCodeText text={PROFILE.bio[lang]} />
          </motion.p>

          {/* Magnetic CTA Trio (Text-Roll + Liquid-Metal Sweep) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.46, ease: EASE_EXPO }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <a
                id="hero-explore-projects"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  triggerTransition("projects", SECTION_HUD_MAP.projects);
                }}
                className="btn-roll"
              >
                <span className="btn-roll__label">
                  <span className="btn-roll__inner">
                    <span>{UI_COPY.hero.primaryCta[lang]}</span>
                    <span aria-hidden="true">{UI_COPY.hero.primaryCta[lang]}</span>
                  </span>
                </span>
                <span className="btn-roll__chip" aria-hidden="true">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                </span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                id="hero-github-link"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-metal"
              >
                <GitHubIcon className="h-4 w-4 text-[#BFC3CA]" />
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                <ArrowDownRight className="h-3.5 w-3.5 -rotate-90 text-[#8E8E93]" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                id="hero-copy-discord"
                type="button"
                onClick={handleCopyDiscord}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.08] bg-transparent px-4 font-mono text-[12px] text-[#8E8E93] transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-[#F5F5F7]"
              >
                {copiedDiscord ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{UI_COPY.hero.tertiaryCta[lang]}</span>
              </button>
            </MagneticButton>
          </motion.div>

          {/* Subtle Build Philosophy Footnote */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.58, ease: EASE_EXPO }}
            className="mt-9 flex items-start gap-3 border-l border-[#DC2626]/60 pl-4"
          >
            <div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#52525B]">
                {UI_COPY.hero.uptimeNote[lang]}
              </span>
              <p className="mt-0.5 text-[12.5px] text-[#8E8E93]">
                {UI_COPY.hero.uptimeText[lang]}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: Truly Interactive CLI Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.24, ease: EASE_EXPO }}
          className="lg:col-span-6"
        >
          <InteractiveTerminal onOpenProjectById={onOpenProjectById} />
        </motion.div>
      </div>
    </section>
  );
}
