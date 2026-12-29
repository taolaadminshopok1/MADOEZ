"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Check,
  Copy,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { PROFILE, TERMINAL_TABS, UI_COPY } from "@/data/profile";
import { useLanguage } from "./LanguageContext";
import { useToast } from "./ToastContext";
import { SpotlightCard } from "./SpotlightCard";
import { GitHubIcon } from "./SocialIcons";
import { InlineCodeText } from "./InlineCodeText";

export function Hero() {
  const { lang } = useLanguage();
  const { notify } = useToast();
  const [activeTab, setActiveTab] = useState<(typeof TERMINAL_TABS)[number]["id"]>("identity");
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.discordHandle);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopiedDiscord(true);
    notify(UI_COPY.hero.discordCopied[lang]);
    setTimeout(() => setCopiedDiscord(false), 1800);
  };

  const getTerminalCopyText = () => {
    if (activeTab === "identity") {
      return JSON.stringify(
        {
          handle: "bakicode",
          lab: "MADOEZVN",
          location: "Ho Chi Minh City, VN",
          core_focus: ["Combat Anti-Cheat", "WinDivert", "Full-Stack"],
          active_build: "VNIAC v2.2.0 • HyperXDLD v7.0 Pro",
          verification: "96/96 Core Unit Tests Passed",
        },
        null,
        2
      );
    }
    if (activeTab === "vniac") {
      return `running 96 core unit tests (v1.0.1)\ntest checks::sync_integrity_a ... ok\ntest checks::velocity_reach_hitbox ... ok\ntest checks::aim_a_d ... ok\ntest checks::crystal_aura_mace_swap ... ok\ntest checks::autoclicker_trigger_bot ... ok\ntest result: ok. 96 passed; 0 failed (expanding in v2.2.0)`;
    }
    return `region: vn-hcmc\nactive_build: VNIAC v2.2.0 | HyperXDLD v7.0 Pro\n3d_catalog: BakiFs Client (60 models)\nverification: 96/96 Core Unit Tests Passed`;
  };

  const handleCopyTerminal = async () => {
    try {
      await navigator.clipboard.writeText(getTerminalCopyText());
    } catch {
      // Fallback ignored
    }
    notify(UI_COPY.hero.terminalCopied[lang]);
  };

  const currentTabMeta =
    TERMINAL_TABS.find((t) => t.id === activeTab) ?? TERMINAL_TABS[0];

  return (
    <section
      id="overview"
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Editorial Identity & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start lg:col-span-7"
        >
          {/* Availability Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-2xl border border-white/[0.1] bg-[#0b0b0e]/90 px-3.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] text-[#bfc3ca] sm:rounded-full">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#dc2626] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{PROFILE.statusBadge[lang]}</span>
          </div>

          {/* Primary H1 */}
          <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#ffffff] sm:text-5xl lg:text-[58px]">
            {PROFILE.fullName}
          </h1>

          {/* Mono Subtitle */}
          <p className="mt-3 font-mono text-[13px] tracking-[-0.01em] text-[#dc2626] sm:text-[14.5px]">
            {PROFILE.aka}
          </p>

          {/* Bio */}
          <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-[#8e8e93] sm:text-[16px]">
            <InlineCodeText text={PROFILE.bio[lang]} />
          </p>

          {/* CTA Trio */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              id="hero-explore-projects"
              href="#projects"
              className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[#dc2626] px-5 text-[13.5px] font-semibold text-white shadow-[0_0_28px_rgba(220,38,38,0.28)] transition-all duration-200 hover:bg-[#ef4444] hover:shadow-[0_0_34px_rgba(220,38,38,0.42)]"
            >
              <span>{UI_COPY.hero.primaryCta[lang]}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              id="hero-github-link"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.12] bg-[#0b0b0e] px-4 text-[13.5px] font-medium text-[#f5f5f7] transition-all duration-200 hover:border-white/30 hover:bg-[#121217]"
            >
              <GitHubIcon className="h-4 w-4 text-[#bfc3ca]" />
              <span>{UI_COPY.hero.secondaryCta[lang]}</span>
            </a>

            <button
              id="hero-copy-discord"
              type="button"
              onClick={handleCopyDiscord}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.08] bg-transparent px-4 font-mono text-[12.5px] text-[#8e8e93] transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-[#f5f5f7]"
            >
              {copiedDiscord ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{UI_COPY.hero.tertiaryCta[lang]}</span>
            </button>
          </div>

          {/* Subtle Build Philosophy Footnote */}
          <div className="mt-9 flex items-start gap-3 border-l border-[#dc2626]/60 pl-4">
            <div>
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#52525b]">
                {UI_COPY.hero.uptimeNote[lang]}
              </span>
              <p className="mt-0.5 text-[12.5px] text-[#8e8e93]">
                {UI_COPY.hero.uptimeText[lang]}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Interactive Live Telemetry Terminal Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <SpotlightCard variant="crimson" className="overflow-hidden rounded-2xl">
            {/* Terminal Chrome Header */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#0a0a0c]/95 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626]/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
                <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-[#8e8e93]">
                  <Terminal className="h-3 w-3 text-[#52525b]" />
                  madoezvn@hcmc
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyTerminal}
                aria-label="Copy terminal output"
                className="flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.08] text-[#8e8e93] transition-colors hover:border-white/25 hover:text-[#f5f5f7]"
              >
                <Copy className="h-3 w-3" />
              </button>
            </div>

            {/* Interactive Tab Bar */}
            <div className="relative z-10 flex items-center gap-1 border-b border-white/[0.06] bg-[#09090c] px-3 py-1.5">
              {TERMINAL_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      isSelected ? "text-[#f5f5f7]" : "text-[#52525b] hover:text-[#8e8e93]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="terminal-tab-bg"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-md border border-white/[0.09] bg-white/[0.06]"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Command Line + Content */}
            <div className="relative z-10 p-4 font-mono text-[11.5px] leading-[1.7] sm:p-5 sm:text-[12px]">
              <div className="mb-3 flex items-center gap-2 text-[#8e8e93]">
                <span className="text-[#dc2626]">$</span>
                <span className="truncate text-[#bfc3ca]">{currentTabMeta.command}</span>
                <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[#dc2626]" />
              </div>

              {activeTab === "identity" && (
                <pre className="overflow-x-auto text-[#bfc3ca]">
                  <code>
                    <span className="text-[#52525b]">{"{\n"}</span>
                    {"  "}
                    <span className="text-[#dc2626]">&quot;handle&quot;</span>
                    <span className="text-[#52525b]">: </span>
                    <span className="text-[#f5f5f7]">&quot;bakicode&quot;</span>
                    <span className="text-[#52525b]">,{"\n"}</span>
                    {"  "}
                    <span className="text-[#dc2626]">&quot;lab&quot;</span>
                    <span className="text-[#52525b]">: </span>
                    <span className="text-[#f5f5f7]">&quot;MADOEZVN&quot;</span>
                    <span className="text-[#52525b]">,{"\n"}</span>
                    {"  "}
                    <span className="text-[#dc2626]">&quot;location&quot;</span>
                    <span className="text-[#52525b]">: </span>
                    <span className="text-[#bfc3ca]">&quot;Ho Chi Minh City, VN&quot;</span>
                    <span className="text-[#52525b]">,{"\n"}</span>
                    {"  "}
                    <span className="text-[#dc2626]">&quot;core_focus&quot;</span>
                    <span className="text-[#52525b]">: [</span>
                    <span className="text-[#bfc3ca]">&quot;Combat Anti-Cheat&quot;</span>
                    <span className="text-[#52525b]">, </span>
                    <span className="text-[#bfc3ca]">&quot;WinDivert&quot;</span>
                    <span className="text-[#52525b]">, </span>
                    <span className="text-[#bfc3ca]">&quot;Full-Stack&quot;</span>
                    <span className="text-[#52525b]">],{"\n"}</span>
                    {"  "}
                    <span className="text-[#dc2626]">&quot;active_build&quot;</span>
                    <span className="text-[#52525b]">: </span>
                    <span className="text-[#f5f5f7]">&quot;VNIAC v2.2.0 • HyperXDLD v7.0 Pro&quot;</span>
                    <span className="text-[#52525b]">,{"\n"}</span>
                    {"  "}
                    <span className="text-[#dc2626]">&quot;verification&quot;</span>
                    <span className="text-[#52525b]">: </span>
                    <span className="text-emerald-400">&quot;96/96 Core Unit Tests Passed&quot;</span>
                    <span className="text-[#52525b]">{"\n}"}</span>
                  </code>
                </pre>
              )}

              {activeTab === "vniac" && (
                <div className="space-y-1 text-[#bfc3ca]">
                  <p className="text-[#8e8e93]">VNIAC v1.0.1 core suite (expanding in v2.2.0)</p>
                  <p>
                    <span className="text-[#52525b]">test </span>
                    checks::sync_integrity_a <span className="text-[#52525b]">...</span>{" "}
                    <span className="text-emerald-400">ok</span>
                  </p>
                  <p>
                    <span className="text-[#52525b]">test </span>
                    checks::velocity_reach_hitbox <span className="text-[#52525b]">...</span>{" "}
                    <span className="text-emerald-400">ok</span>
                  </p>
                  <p>
                    <span className="text-[#52525b]">test </span>
                    checks::aim_a_d <span className="text-[#52525b]">...</span>{" "}
                    <span className="text-emerald-400">ok</span>
                  </p>
                  <p>
                    <span className="text-[#52525b]">test </span>
                    checks::crystal_aura_mace_swap <span className="text-[#52525b]">...</span>{" "}
                    <span className="text-emerald-400">ok</span>
                  </p>
                  <p>
                    <span className="text-[#52525b]">test </span>
                    checks::autoclicker_trigger_bot <span className="text-[#52525b]">...</span>{" "}
                    <span className="text-emerald-400">ok</span>
                  </p>
                  <p className="mt-2 border-t border-white/[0.06] pt-2 text-emerald-400">
                    test result: ok. 96 passed; 0 failed
                  </p>
                </div>
              )}

              {activeTab === "net" && (
                <div className="space-y-1.5 text-[#bfc3ca]">
                  <div className="flex items-center justify-between border-b border-white/[0.05] pb-1">
                    <span className="text-[#8e8e93]">NODE</span>
                    <span>vn-hcmc // MADOEZVN</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/[0.05] pb-1">
                    <span className="text-[#8e8e93]">ENGINE</span>
                    <span className="text-[#dc2626]">Java 21 + Rust JNI</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/[0.05] pb-1">
                    <span className="text-[#8e8e93]">WINDOWS SUITE</span>
                    <span>HyperXDLD v7.0 Pro</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/[0.05] pb-1">
                    <span className="text-[#8e8e93]">3D CATALOG</span>
                    <span>BakiFs (60 models)</span>
                  </div>
                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-[#8e8e93]">NEXT LAUNCH</span>
                    <span className="text-emerald-400">TrollMc.Net (04/2027)</span>
                  </div>
                </div>
              )}

              {/* Bottom Terminal Status Bar */}
              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10.5px] text-[#52525b]">
                <span className="inline-flex items-center gap-1.5 text-[#8e8e93]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#dc2626]" />
                  VERIFIED CORE
                </span>
                <span className="tabular-nums text-emerald-400/90">96/96 PASS</span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
