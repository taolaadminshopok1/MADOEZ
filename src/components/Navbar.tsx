"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Command,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  X,
  ZapOff,
} from "lucide-react";
import { NAV_ITEMS } from "@/data/profile";
import { BakicodeLogo } from "./BakicodeLogo";
import { useLanguage } from "./LanguageContext";
import { SECTION_HUD_MAP, useVfx } from "./VfxContext";
import { useToast } from "./ToastContext";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { lang, setLang } = useLanguage();
  const { vfxEnabled, toggleVfx, replayBoot, triggerTransition } = useVfx();
  const { notify } = useToast();
  const [activeId, setActiveId] = useState<string>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    triggerTransition(id, SECTION_HUD_MAP[id]);
  };

  const handleToggleVfx = () => {
    const next = !vfxEnabled;
    toggleVfx();
    notify(
      lang === "vi"
        ? `Hiệu ứng VFX: ${next ? "BẬT" : "TẮT"}`
        : `VFX Motion: ${next ? "ON" : "OFF"}`
    );
  };

  const handleReplayIntro = () => {
    setMobileOpen(false);
    replayBoot();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-nav mx-auto flex max-w-6xl items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 sm:px-4"
      >
        {/* Left: Monogram & Wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("overview");
          }}
          className="group flex shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DC2626]"
        >
          <BakicodeLogo
            variant="lockup"
            size={34}
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </a>

        {/* Center: Desktop Links */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-200 lg:px-3 ${
                    isActive ? "text-[#F5F5F7]" : "text-[#8E8E93] hover:text-[#F5F5F7]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-white/[0.1] bg-white/[0.06]"
                    />
                  )}
                  {item.label[lang]}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right: Replay Intro + VFX Toggle (lg+) + Command + VI/EN + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            id="nav-replay-intro"
            type="button"
            onClick={handleReplayIntro}
            title={lang === "vi" ? "Phát lại intro" : "Replay intro"}
            aria-label={lang === "vi" ? "Phát lại intro" : "Replay intro"}
            className="hidden h-8 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2 font-mono text-[10.5px] text-[#BFC3CA] transition-colors hover:border-[#DC2626]/50 hover:text-white xl:inline-flex"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Intro</span>
          </button>

          <button
            id="nav-vfx-toggle"
            type="button"
            onClick={handleToggleVfx}
            aria-pressed={vfxEnabled}
            title={vfxEnabled ? "Disable VFX" : "Enable VFX"}
            className={`hidden h-8 items-center gap-1.5 rounded-lg border px-2 font-mono text-[10.5px] transition-colors lg:inline-flex ${
              vfxEnabled
                ? "border-[#DC2626]/45 bg-[#DC2626]/12 text-[#F5F5F7] hover:bg-[#DC2626]/20"
                : "border-white/[0.1] bg-white/[0.03] text-[#8E8E93] hover:text-[#F5F5F7]"
            }`}
          >
            {vfxEnabled ? (
              <Sparkles className="h-3 w-3 text-[#DC2626]" />
            ) : (
              <ZapOff className="h-3 w-3" />
            )}
            <span>VFX: {vfxEnabled ? "ON" : "OFF"}</span>
          </button>

          <button
            id="command-palette-trigger"
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="flex h-8 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2 text-xs text-[#8E8E93] transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-[#F5F5F7]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[10.5px] xl:inline-flex items-center gap-0.5">
              <Command className="h-2.5 w-2.5" />K
            </span>
          </button>

          {/* Language Segmented Control */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex h-8 items-center rounded-lg border border-white/[0.1] bg-white/[0.03] p-0.5 font-mono text-[11px]"
          >
            {(["vi", "en"] as const).map((code) => {
              const selected = lang === code;
              return (
                <button
                  key={code}
                  id={`lang-toggle-${code}`}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`relative rounded-[6px] px-2 py-1 uppercase transition-colors ${
                    selected ? "text-[#F5F5F7]" : "text-[#8E8E93] hover:text-[#F5F5F7]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-[6px] bg-[#DC2626]/90"
                    />
                  )}
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#F5F5F7] transition-colors hover:bg-white/[0.08] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Sheet with Replay Intro & VFX Toggle */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="glass-nav mx-auto mt-2 max-w-6xl rounded-2xl p-2.5 md:hidden"
          >
            <ul className="flex flex-col gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-white/[0.07] text-[#F5F5F7]"
                          : "text-[#8E8E93] hover:bg-white/[0.04] hover:text-[#F5F5F7]"
                      }`}
                    >
                      <span>{item.label[lang]}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-2.5">
              <button
                id="mobile-replay-intro"
                type="button"
                onClick={handleReplayIntro}
                className="flex h-10 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] font-mono text-[11px] text-[#BFC3CA] transition-colors hover:border-[#DC2626]/50 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Intro</span>
              </button>
              <button
                id="mobile-vfx-toggle"
                type="button"
                onClick={handleToggleVfx}
                aria-pressed={vfxEnabled}
                className={`flex h-10 items-center justify-center gap-2 rounded-xl border font-mono text-[11px] transition-colors ${
                  vfxEnabled
                    ? "border-[#DC2626]/45 bg-[#DC2626]/12 text-[#F5F5F7]"
                    : "border-white/[0.1] bg-white/[0.03] text-[#8E8E93]"
                }`}
              >
                {vfxEnabled ? (
                  <Sparkles className="h-3.5 w-3.5 text-[#DC2626]" />
                ) : (
                  <ZapOff className="h-3.5 w-3.5" />
                )}
                <span>VFX: {vfxEnabled ? "ON" : "OFF"}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
