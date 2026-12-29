"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Globe,
  Languages,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import {
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  UI_COPY,
  type ProjectItem,
} from "@/data/profile";
import { useLanguage } from "./LanguageContext";
import { useToast } from "./ToastContext";
import { SECTION_HUD_MAP, useVfx } from "./VfxContext";
import { GitHubIcon } from "./SocialIcons";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface PaletteItem {
  id: string;
  group: "navigation" | "projects" | "actions";
  label: string;
  meta: string;
  keywords: string;
  icon: "nav" | "project" | "copy" | "github" | "lang" | "domain" | "replay" | "vfx";
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const { lang, toggleLang } = useLanguage();
  const { notify } = useToast();
  const { vfxEnabled, toggleVfx, replayBoot, triggerTransition } = useVfx();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const navEntries: PaletteItem[] = NAV_ITEMS.map((nav) => ({
      id: `nav-${nav.id}`,
      group: "navigation",
      label: nav.label[lang],
      meta: SECTION_HUD_MAP[nav.id] ?? `#${nav.id}`,
      keywords: `${nav.id} ${nav.label.vi} ${nav.label.en}`,
      icon: "nav",
      onSelect: () => {
        onClose();
        triggerTransition(nav.id, SECTION_HUD_MAP[nav.id]);
      },
    }));

    const projectEntries: PaletteItem[] = PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "projects",
      label: proj.title,
      meta: proj.version,
      keywords: `${proj.title} ${proj.stackTag} ${proj.category} ${proj.summary.vi} ${proj.summary.en}`,
      icon: "project",
      onSelect: () => {
        onClose();
        onSelectProject(proj);
      },
    }));

    const actionEntries: PaletteItem[] = [
      {
        id: "act-replay",
        group: "actions",
        label: lang === "vi" ? "Phát lại Boot Intro" : "Replay Boot Intro",
        meta: "V3.0",
        keywords: "replay intro boot preloader animation",
        icon: "replay",
        onSelect: () => {
          onClose();
          replayBoot();
        },
      },
      {
        id: "act-vfx",
        group: "actions",
        label:
          lang === "vi"
            ? `Chuyển hiệu ứng VFX (${vfxEnabled ? "Đang BẬT" : "Đang TẮT"})`
            : `Toggle VFX Motion (${vfxEnabled ? "ON" : "OFF"})`,
        meta: vfxEnabled ? "ON → OFF" : "OFF → ON",
        keywords: "vfx motion effects toggle on off performance",
        icon: "vfx",
        onSelect: () => {
          const next = !vfxEnabled;
          toggleVfx();
          notify(
            lang === "vi"
              ? `Hiệu ứng VFX: ${next ? "BẬT" : "TẮT"}`
              : `VFX Motion: ${next ? "ON" : "OFF"}`
          );
          onClose();
        },
      },
      {
        id: "act-discord",
        group: "actions",
        label: UI_COPY.commandPalette.copyDiscordLabel[lang],
        meta: PROFILE.discordHandle,
        keywords: "discord copy bakicodevn contact",
        icon: "copy",
        onSelect: () => {
          navigator.clipboard?.writeText(PROFILE.discordHandle).catch(() => {});
          notify(UI_COPY.hero.discordCopied[lang]);
          onClose();
        },
      },
      {
        id: "act-github",
        group: "actions",
        label: UI_COPY.commandPalette.openGithubLabel[lang],
        meta: "github.com",
        keywords: "github taolaadminshopok1 repo code",
        icon: "github",
        onSelect: () => {
          window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-domain",
        group: "actions",
        label: UI_COPY.commandPalette.copyDomainLabel[lang],
        meta: PROFILE.domain,
        keywords: "domain bakivfac.info website",
        icon: "domain",
        onSelect: () => {
          navigator.clipboard?.writeText(PROFILE.domain).catch(() => {});
          notify(`${UI_COPY.contact.copied[lang]}: ${PROFILE.domain}`);
          onClose();
        },
      },
      {
        id: "act-lang",
        group: "actions",
        label: UI_COPY.commandPalette.toggleLangLabel[lang],
        meta: lang === "vi" ? "VI → EN" : "EN → VI",
        keywords: "language vi en vietnamese english toggle",
        icon: "lang",
        onSelect: () => {
          toggleLang();
          onClose();
        },
      },
    ];

    return [...navEntries, ...projectEntries, ...actionEntries];
  }, [lang, notify, onClose, onSelectProject, replayBoot, toggleLang, toggleVfx, triggerTransition, vfxEnabled]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((idx) => (filtered.length ? (idx + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((idx) =>
          filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  const renderIcon = (kind: PaletteItem["icon"]) => {
    const cls = "h-4 w-4 shrink-0 text-[#8e8e93]";
    switch (kind) {
      case "nav":
        return <ArrowRight className={cls} />;
      case "project":
        return <Layers className="h-4 w-4 shrink-0 text-[#dc2626]" />;
      case "copy":
        return <Copy className={cls} />;
      case "github":
        return <GitHubIcon className={cls} />;
      case "domain":
        return <Globe className={cls} />;
      case "lang":
        return <Languages className={cls} />;
      case "replay":
        return <RotateCcw className={cls} />;
      case "vfx":
        return <Sparkles className="h-4 w-4 shrink-0 text-[#DC2626]" />;
    }
  };

  const groups: Array<{ id: PaletteItem["group"]; label: string }> = [
    { id: "navigation", label: UI_COPY.commandPalette.groups.navigation[lang] },
    { id: "projects", label: UI_COPY.commandPalette.groups.projects[lang] },
    { id: "actions", label: UI_COPY.commandPalette.groups.actions[lang] },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0b0b0e] shadow-[0_28px_90px_rgba(0,0,0,0.8)]"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#8e8e93]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={UI_COPY.commandPalette.placeholder[lang]}
                className="w-full bg-transparent text-[14px] text-[#f5f5f7] placeholder-[#52525b] focus:outline-none"
              />
              <kbd className="rounded border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#8e8e93]">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div data-lenis-prevent className="max-h-[55vh] overflow-y-auto overscroll-contain p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center font-mono text-[12px] text-[#52525b]">
                  {UI_COPY.commandPalette.empty[lang]}
                </p>
              ) : (
                groups.map((grp) => {
                  const groupItems = filtered.filter((i) => i.group === grp.id);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={grp.id} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#52525b]">
                        {grp.label.toUpperCase()}
                      </p>
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isActive = globalIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.onSelect}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              isActive
                                ? "bg-white/[0.08] text-[#f5f5f7]"
                                : "text-[#d4d4d8] hover:bg-white/[0.05]"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              {renderIcon(item.icon)}
                              <span className="truncate text-[13.5px] font-medium">
                                {item.label}
                              </span>
                            </span>
                            <span className="shrink-0 font-mono text-[10.5px] text-[#52525b]">
                              {item.meta}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#08080b] px-4 py-2 font-mono text-[10px] text-[#52525b]">
              <div className="flex items-center gap-3">
                <span>↑↓ {UI_COPY.commandPalette.hintNavigate[lang]}</span>
                <span>↵ {UI_COPY.commandPalette.hintSelect[lang]}</span>
              </div>
              <span>ESC {UI_COPY.commandPalette.hintClose[lang]}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
