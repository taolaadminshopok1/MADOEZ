"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, Search, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { BrandMark } from "./BrandMark";
import { useLanguage } from "./LanguageContext";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { lang, setLang } = useLanguage();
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
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-nav mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 sm:px-4"
      >
        {/* Left: Monogram & Wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("overview");
          }}
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e11d48] rounded-lg"
        >
          <BrandMark className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="text-[13px] font-bold tracking-[0.12em] text-[#f5f5f7]">
              BAKICODE
            </span>
            <span className="mt-0.5 font-mono text-[9.5px] tracking-[0.16em] text-[#8e8e93]">
              {PROFILE.lab}
            </span>
          </div>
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
                  className={`relative rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? "text-[#f5f5f7]" : "text-[#8e8e93] hover:text-[#f5f5f7]"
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

        {/* Right: Command Trigger + VI/EN Switcher + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            id="command-palette-trigger"
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            className="flex h-8 items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2.5 text-xs text-[#8e8e93] transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-[#f5f5f7]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[11px] lg:inline-flex items-center gap-0.5">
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
                    selected ? "text-[#f5f5f7]" : "text-[#8e8e93] hover:text-[#f5f5f7]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="lang-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-[6px] bg-[#e11d48]/90"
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
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-[#f5f5f7] transition-colors hover:bg-white/[0.08] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="glass-nav mx-auto mt-2 max-w-6xl rounded-2xl p-2 md:hidden"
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
                          ? "bg-white/[0.07] text-[#f5f5f7]"
                          : "text-[#8e8e93] hover:bg-white/[0.04] hover:text-[#f5f5f7]"
                      }`}
                    >
                      <span>{item.label[lang]}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#e11d48]" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
