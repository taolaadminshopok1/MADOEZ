"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Check, Copy } from "lucide-react";
import { PROFILE, UI_COPY } from "@/data/profile";
import { EASE_OBSIDIAN, copyText } from "@/lib/motion";
import { useLanguage } from "./LanguageContext";
import { useToast } from "./ToastContext";
import { GitHubIcon } from "./SocialIcons";
import { InlineCodeText } from "./InlineCodeText";
import { MagneticButton } from "./MagneticButton";
import { InteractiveTerminal } from "./InteractiveTerminal";

interface HeroProps {
  onOpenProjectById: (id: string) => void;
}

export function Hero({ onOpenProjectById }: HeroProps) {
  const { lang } = useLanguage();
  const { notify } = useToast();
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
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Editorial Identity & Magnetic CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_OBSIDIAN }}
          className="flex flex-col items-start lg:col-span-6"
        >
          {/* Availability Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-2xl border border-white/[0.1] bg-[#0B0B0E]/90 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] text-[#BFC3CA] sm:rounded-full">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#DC2626] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{PROFILE.statusBadge[lang]}</span>
          </div>

          {/* Primary H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 12, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE_OBSIDIAN }}
            className="text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#FFFFFF] sm:text-5xl lg:text-[56px]"
          >
            {PROFILE.fullName}
          </motion.h1>

          {/* Mono Subtitle */}
          <p className="mt-3 font-mono text-[13px] tracking-[-0.01em] text-[#DC2626] sm:text-[14px]">
            {PROFILE.aka}
          </p>

          {/* Bio */}
          <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-[#8E8E93] sm:text-[15.5px]">
            <InlineCodeText text={PROFILE.bio[lang]} />
          </p>

          {/* Magnetic CTA Trio */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                id="hero-explore-projects"
                href="#projects"
                className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[#DC2626] px-5 text-[13.5px] font-semibold text-white shadow-[0_0_28px_rgba(220,38,38,0.3)] transition-all duration-200 hover:bg-[#EF4444] hover:shadow-[0_0_36px_rgba(220,38,38,0.45)]"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                id="hero-github-link"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#0B0B0E] px-4 text-[13.5px] font-medium text-[#F5F5F7] transition-all duration-200 hover:border-white/30 hover:bg-[#121217]"
              >
                <GitHubIcon className="h-4 w-4 text-[#BFC3CA]" />
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                id="hero-copy-discord"
                type="button"
                onClick={handleCopyDiscord}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.08] bg-transparent px-4 font-mono text-[12.5px] text-[#8E8E93] transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-[#F5F5F7]"
              >
                {copiedDiscord ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{UI_COPY.hero.tertiaryCta[lang]}</span>
              </button>
            </MagneticButton>
          </div>

          {/* Subtle Build Philosophy Footnote */}
          <div className="mt-9 flex items-start gap-3 border-l border-[#DC2626]/60 pl-4">
            <div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#52525B]">
                {UI_COPY.hero.uptimeNote[lang]}
              </span>
              <p className="mt-0.5 text-[12.5px] text-[#8E8E93]">
                {UI_COPY.hero.uptimeText[lang]}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Truly Interactive CLI Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.1, ease: EASE_OBSIDIAN }}
          className="lg:col-span-6"
        >
          <InteractiveTerminal onOpenProjectById={onOpenProjectById} />
        </motion.div>
      </div>
    </section>
  );
}
