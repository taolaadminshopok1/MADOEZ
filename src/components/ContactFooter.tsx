"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  MessageSquare,
} from "lucide-react";
import { PROFILE, UI_COPY } from "@/data/profile";
import { copyText, maskedHeaderReveal, sectionFadeReveal } from "@/lib/motion";
import { useLanguage } from "./LanguageContext";
import { useToast } from "./ToastContext";
import { SpotlightCard } from "./SpotlightCard";
import { BakicodeLogo } from "./BakicodeLogo";
import { FacebookIcon, GitHubIcon, TikTokIcon } from "./SocialIcons";
import { HcmcClock } from "./HcmcClock";

export function ContactFooter() {
  const { lang } = useLanguage();
  const { notify } = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyValue = async (id: string, value: string, message: string) => {
    await copyText(value);
    setCopiedId(id);
    notify(message);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:pt-20">
      <motion.div
        variants={sectionFadeReveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
      >
        <div className="mb-8 max-w-2xl">
          <motion.div variants={maskedHeaderReveal}>
            <p className="font-mono text-[10.5px] tracking-[0.18em] text-[#DC2626]">
              {UI_COPY.contact.eyebrow[lang]}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
              {UI_COPY.contact.title[lang]}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#8E8E93]">
              {UI_COPY.contact.subtitle[lang]}
            </p>
          </motion.div>
        </div>

        {/* Contact Bento Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {/* Discord Click-to-Copy */}
          <SpotlightCard
            variant="crimson"
            role="button"
            tabIndex={0}
            onClick={() =>
              copyValue("discord", PROFILE.discordHandle, UI_COPY.hero.discordCopied[lang])
            }
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                copyValue("discord", PROFILE.discordHandle, UI_COPY.hero.discordCopied[lang]);
              }
            }}
            className="group flex cursor-pointer flex-col justify-between rounded-2xl p-5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
          >
            <div className="relative z-10 flex items-center justify-between">
              <MessageSquare className="h-5 w-5 text-[#dc2626]" />
              {copiedId === "discord" ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-[#52525b] transition-colors group-hover:text-[#f5f5f7]" />
              )}
            </div>
            <div className="relative z-10 mt-6">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#52525b]">
                DISCORD
              </p>
              <p className="mt-1 font-mono text-[14px] font-semibold text-[#f5f5f7]">
                {PROFILE.discordHandle}
              </p>
              <p className="mt-1 text-[11px] text-[#8e8e93]">
                {copiedId === "discord"
                  ? UI_COPY.contact.copied[lang]
                  : UI_COPY.contact.clickToCopy[lang]}
              </p>
            </div>
          </SpotlightCard>

          {/* GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl focus:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
          >
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5">
              <div className="relative z-10 flex items-center justify-between">
                <GitHubIcon className="h-5 w-5 text-[#f5f5f7]" />
                <ArrowUpRight className="h-4 w-4 text-[#52525b] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5f5f7]" />
              </div>
              <div className="relative z-10 mt-6">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#52525b]">
                  GITHUB
                </p>
                <p className="mt-1 truncate font-mono text-[13.5px] font-semibold text-[#f5f5f7]">
                  @{PROFILE.githubHandle}
                </p>
                <p className="mt-1 text-[11px] text-[#8e8e93]">
                  {UI_COPY.contact.openExternal[lang]}
                </p>
              </div>
            </SpotlightCard>
          </a>

          {/* TikTok */}
          <a
            href={PROFILE.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl focus:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
          >
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5">
              <div className="relative z-10 flex items-center justify-between">
                <TikTokIcon className="h-5 w-5 text-[#f5f5f7]" />
                <ArrowUpRight className="h-4 w-4 text-[#52525b] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5f5f7]" />
              </div>
              <div className="relative z-10 mt-6">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#52525b]">
                  TIKTOK
                </p>
                <p className="mt-1 truncate font-mono text-[13.5px] font-semibold text-[#f5f5f7]">
                  {PROFILE.tiktokHandle}
                </p>
                <p className="mt-1 text-[11px] text-[#8e8e93]">
                  {UI_COPY.contact.openExternal[lang]}
                </p>
              </div>
            </SpotlightCard>
          </a>

          {/* Facebook */}
          <a
            href={PROFILE.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl focus:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
          >
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5">
              <div className="relative z-10 flex items-center justify-between">
                <FacebookIcon className="h-5 w-5 text-[#f5f5f7]" />
                <ArrowUpRight className="h-4 w-4 text-[#52525b] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5f5f7]" />
              </div>
              <div className="relative z-10 mt-6">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#52525b]">
                  FACEBOOK
                </p>
                <p className="mt-1 truncate font-mono text-[13.5px] font-semibold text-[#f5f5f7]">
                  Lê Khả Định Quốc
                </p>
                <p className="mt-1 text-[11px] text-[#8e8e93]">
                  {UI_COPY.contact.openExternal[lang]}
                </p>
              </div>
            </SpotlightCard>
          </a>

          {/* Domain (Optional) */}
          <a
            href={PROFILE.domainUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl sm:col-span-2 lg:col-span-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
          >
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5">
              <div className="relative z-10 flex items-center justify-between">
                <Globe className="h-5 w-5 text-[#8e8e93] transition-colors group-hover:text-[#f5f5f7]" />
                <ArrowUpRight className="h-4 w-4 text-[#52525b] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5f5f7]" />
              </div>
              <div className="relative z-10 mt-6">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#52525b]">
                  DOMAIN
                </p>
                <p className="mt-1 truncate font-mono text-[13.5px] font-semibold text-[#f5f5f7]">
                  {PROFILE.domain}
                </p>
                <p className="mt-1 text-[11px] text-[#8e8e93]">
                  {UI_COPY.contact.openExternal[lang]}
                </p>
              </div>
            </SpotlightCard>
          </a>
        </div>

        {/* Minimalist Monochrome Footer Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <BakicodeLogo variant="mark" size={24} />
            <p className="text-[12.5px] text-[#8e8e93]">
              {UI_COPY.contact.footerLine[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#52525B]">
            <HcmcClock className="text-[#BFC3CA]" />
            <span className="hidden text-white/15 sm:inline">|</span>
            <span>{UI_COPY.contact.footerMeta[lang]}</span>
            {/*
              // Optional personal dedication badge: Kin Yêna
              <span className="inline-flex items-center gap-1 rounded-full border border-[#dc2626]/25 bg-[#dc2626]/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-[#ef4444]">
                <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                Kin Yêna
              </span>
            */}
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
