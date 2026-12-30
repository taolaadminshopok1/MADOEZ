"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, CornerDownLeft, ShieldCheck, Terminal } from "lucide-react";
import { PROFILE, PROJECTS, UI_COPY } from "@/data/profile";
import { copyText } from "@/lib/motion";
import { useLanguage } from "./LanguageContext";
import { useToast } from "./ToastContext";
import { SpotlightCard } from "./SpotlightCard";

interface InteractiveTerminalProps {
  onOpenProjectById?: (id: string) => void;
}

type LineTone = "white" | "silver" | "muted" | "crimson" | "emerald";

interface TermSegment {
  text: string;
  tone?: LineTone;
}

interface TermEntry {
  id: string;
  command: string;
  lines: TermSegment[][];
}

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "neofetch",
  "stack",
  "vniac",
  "hyperxdld",
  "projects",
  "socials",
  "clear",
] as const;

function toneClass(tone: LineTone = "silver") {
  switch (tone) {
    case "white":
      return "text-[#F5F5F7]";
    case "silver":
      return "text-[#BFC3CA]";
    case "muted":
      return "text-[#52525B]";
    case "crimson":
      return "text-[#DC2626]";
    case "emerald":
      return "text-emerald-400";
  }
}

function buildOutput(
  rawCmd: string,
  lang: "vi" | "en",
  onOpenProjectById?: (id: string) => void
): TermSegment[][] | "CLEAR" {
  const cleaned = rawCmd.trim();
  const [cmdRaw, ...rest] = cleaned.split(/\s+/);
  const cmd = (cmdRaw ?? "").toLowerCase();
  const arg = rest.join(" ").toLowerCase();

  if (cmd === "clear") return "CLEAR";

  if (cmd === "help") {
    return [
      [
        { text: "MADOEZVN SHELL ", tone: "white" },
        { text: "// available commands", tone: "muted" },
      ],
      [
        { text: "  whoami     ", tone: "crimson" },
        { text: lang === "vi" ? "Thông tin định danh & trọng tâm" : "Identity & core focus", tone: "silver" },
      ],
      [
        { text: "  neofetch   ", tone: "crimson" },
        { text: lang === "vi" ? "Tóm tắt cấu hình & build đang chạy" : "System profile & active build", tone: "silver" },
      ],
      [
        { text: "  stack      ", tone: "crimson" },
        { text: lang === "vi" ? "Các ngôn ngữ & runtime thực chiến" : "Languages & runtime matrix", tone: "silver" },
      ],
      [
        { text: "  vniac      ", tone: "crimson" },
        { text: lang === "vi" ? "Kiến trúc VNIAC v2.2.0 & unit tests" : "VNIAC v2.2.0 core & tests", tone: "silver" },
      ],
      [
        { text: "  hyperxdld  ", tone: "crimson" },
        { text: lang === "vi" ? "Tauri v2 / WinDivert / DPAPI specs" : "Tauri v2 / WinDivert / DPAPI specs", tone: "silver" },
      ],
      [
        { text: "  projects   ", tone: "crimson" },
        { text: lang === "vi" ? "Danh sách 8 dự án (gõ: open <id>)" : "List all 8 projects (try: open <id>)", tone: "silver" },
      ],
      [
        { text: "  socials    ", tone: "crimson" },
        { text: "GitHub, Discord, TikTok, Domain", tone: "silver" },
      ],
      [
        { text: "  clear      ", tone: "crimson" },
        { text: lang === "vi" ? "Xóa lịch sử terminal" : "Clear terminal buffer", tone: "silver" },
      ],
    ];
  }

  if (cmd === "whoami") {
    return [
      [{ text: "{", tone: "muted" }],
      [
        { text: '  "name": ', tone: "crimson" },
        { text: `"${PROFILE.fullName}"`, tone: "white" },
        { text: ",", tone: "muted" },
      ],
      [
        { text: '  "handle": ', tone: "crimson" },
        { text: '"bakicode"', tone: "white" },
        { text: ",", tone: "muted" },
      ],
      [
        { text: '  "lab": ', tone: "crimson" },
        { text: '"MADOEZVN"', tone: "white" },
        { text: ",", tone: "muted" },
      ],
      [
        { text: '  "location": ', tone: "crimson" },
        { text: '"Ho Chi Minh City, VN"', tone: "silver" },
        { text: ",", tone: "muted" },
      ],
      [
        { text: '  "core_focus": ', tone: "crimson" },
        { text: '["Combat Anti-Cheat", "WinDivert", "Full-Stack"]', tone: "silver" },
        { text: ",", tone: "muted" },
      ],
      [
        { text: '  "active_build": ', tone: "crimson" },
        { text: '"VNIAC v2.2.0 • HyperXDLD v7.0 Pro"', tone: "white" },
        { text: ",", tone: "muted" },
      ],
      [
        { text: '  "verification": ', tone: "crimson" },
        { text: '"96/96 Core Unit Tests Passed"', tone: "emerald" },
      ],
      [{ text: "}", tone: "muted" }],
    ];
  }

  if (cmd === "neofetch") {
    return [
      [
        { text: "   /\\__    ", tone: "crimson" },
        { text: "bakicode", tone: "white" },
        { text: "@", tone: "muted" },
        { text: "madoezvn-hcmc", tone: "crimson" },
      ],
      [
        { text: "  | B  |   ", tone: "white" },
        { text: "-------------------------", tone: "muted" },
      ],
      [
        { text: "  |____|   ", tone: "silver" },
        { text: "OS:      ", tone: "crimson" },
        { text: "Windows / Linux / HyperOS Termux", tone: "silver" },
      ],
      [
        { text: "   \\  /    ", tone: "crimson" },
        { text: "RIG:     ", tone: "crimson" },
        { text: "AMD RX 6600 • Aula F75 • ATK X1 V2", tone: "silver" },
      ],
      [
        { text: "    \\/     ", tone: "crimson" },
        { text: "CORE:    ", tone: "crimson" },
        { text: "Java 21 + #![no_std] Rust JNI", tone: "white" },
      ],
      [
        { text: "           ", tone: "muted" },
        { text: "TESTS:   ", tone: "crimson" },
        { text: "96/96 Core Passed (v1.0.1)", tone: "emerald" },
      ],
      [
        { text: "           ", tone: "muted" },
        { text: "MODELS:  ", tone: "crimson" },
        { text: "60 Custom 3D (BakiFs Client)", tone: "silver" },
      ],
      [
        { text: "           ", tone: "muted" },
        { text: "ROADMAP: ", tone: "crimson" },
        { text: "TrollMc.Net (ETA 04/2027)", tone: "silver" },
      ],
    ];
  }

  if (cmd === "stack") {
    return [
      [{ text: "[SYSTEMS]   ", tone: "crimson" }, { text: "Rust (#![no_std], JNI, Tauri v2) • WinDivert • C# (.NET) • DPAPI", tone: "silver" }],
      [{ text: "[PROTOCOL]  ", tone: "crimson" }, { text: "Java 21 • PacketEvents • Paper/Purpur/Folia • Voxel Raytracing", tone: "silver" }],
      [{ text: "[SECURITY]  ", tone: "crimson" }, { text: "Binary/Bytecode Hardening • AES-GCM TOTP 2FA • Async BCrypt", tone: "silver" }],
      [{ text: "[WEB/APP]   ", tone: "crimson" }, { text: "Next.js 15 • React • TypeScript • Tailwind • Three.js • Electron", tone: "silver" }],
      [{ text: "[INFRA]     ", tone: "crimson" }, { text: "Python (discord.py) • SePay/VietQR • GitHub Actions CI/CD", tone: "silver" }],
    ];
  }

  if (cmd === "vniac") {
    return [
      [{ text: "VNIAC v2.2.0 ", tone: "white" }, { text: "// Commercial Minecraft Combat Anti-Cheat", tone: "muted" }],
      [{ text: "  core    ", tone: "muted" }, { text: "MC 1.20–1.21.11+ -> PacketEvents (Java 21+) -> #![no_std] Rust", tone: "silver" }],
      [{ text: "  perf    ", tone: "muted" }, { text: "Zero-GC hot path • Paper / Purpur / Folia • stable 20 TPS", tone: "emerald" }],
      [{ text: "  checks  ", tone: "muted" }, { text: "Reach & Hitbox, Aim A–D, Velocity Swept-AABB, KillAura", tone: "white" }],
      [{ text: "          ", tone: "muted" }, { text: "Crystal & Anchor Meta, MaceSwap, AutoTotem, BadCombat", tone: "white" }],
      [{ text: "  license ", tone: "muted" }, { text: "Proprietary — All Rights Reserved by Bakicode / MADOEZVN", tone: "crimson" }],
    ];
  }

  if (cmd === "hyperxdld") {
    return [
      [{ text: "HyperXDLD v7.0 Pro ", tone: "white" }, { text: "// Windows Network & Latency Suite", tone: "muted" }],
      [{ text: "  upgrade ", tone: "muted" }, { text: "C# WinForms v6.3 -> Tauri v2 + Rust + React/TS", tone: "silver" }],
      [{ text: "  packet  ", tone: "muted" }, { text: "WinDivert driver-level interception", tone: "white" }],
      [{ text: "  vault   ", tone: "muted" }, { text: "Windows DPAPI local license protection", tone: "silver" }],
      [{ text: "  shop    ", tone: "muted" }, { text: "Discord bot_shop.py <-> SePay / VietQR webhook", tone: "emerald" }],
    ];
  }

  if (cmd === "projects") {
    const rows: TermSegment[][] = PROJECTS.map((p) => [
      { text: `  ${p.id.padEnd(14)}`, tone: "crimson" as const },
      { text: `${p.title.padEnd(28)}`, tone: "white" as const },
      { text: `[${p.statusBadge}]`, tone: "muted" as const },
    ]);
    rows.push([
      { text: lang === "vi" ? "  Tip: gõ " : "  Tip: type ", tone: "muted" },
      { text: "open vniac", tone: "emerald" },
      { text: lang === "vi" ? " để mở Case Study." : " to inspect Case Study.", tone: "muted" },
    ]);
    return rows;
  }

  if (cmd === "socials") {
    return [
      [{ text: "  github  ", tone: "crimson" }, { text: PROFILE.githubUrl, tone: "silver" }],
      [{ text: "  discord ", tone: "crimson" }, { text: PROFILE.discordHandle, tone: "white" }],
      [{ text: "  tiktok  ", tone: "crimson" }, { text: PROFILE.tiktokUrl, tone: "silver" }],
      [{ text: "  domain  ", tone: "crimson" }, { text: PROFILE.domainUrl, tone: "emerald" }],
    ];
  }

  if (cmd === "open") {
    const match = PROJECTS.find(
      (p) => p.id.toLowerCase() === arg || p.title.toLowerCase().includes(arg)
    );
    if (arg && match && onOpenProjectById) {
      onOpenProjectById(match.id);
      return [
        [
          { text: "Opening case study: ", tone: "emerald" },
          { text: match.title, tone: "white" },
        ],
      ];
    }
    return [
      [
        { text: lang === "vi" ? "Dùng: open <id> (vd: open vniac, open hyperxdld)" : "Usage: open <id> (e.g. open vniac, open hyperxdld)", tone: "crimson" },
      ],
    ];
  }

  return [
    [
      { text: `command not found: ${cleaned}`, tone: "crimson" },
    ],
    [
      { text: lang === "vi" ? "Gõ " : "Type ", tone: "muted" },
      { text: "help", tone: "white" },
      { text: lang === "vi" ? " hoặc nhấp các chip lệnh phía dưới." : " or click any command chip below.", tone: "muted" },
    ],
  ];
}

export function InteractiveTerminal({ onOpenProjectById }: InteractiveTerminalProps) {
  const { lang } = useLanguage();
  const { notify } = useToast();
  const [entries, setEntries] = useState<TermEntry[]>([]);
  const [input, setInput] = useState("");
  const [typedIntro, setTypedIntro] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [copied, setCopied] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const seqRef = useRef(0);

  // Subtle initial typing animation into `whoami`
  useEffect(() => {
    const initialCmd = "whoami";
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setTypedIntro(initialCmd);
      setEntries([
        {
          id: "init-0",
          command: initialCmd,
          lines: buildOutput(initialCmd, lang, onOpenProjectById) as TermSegment[][],
        },
      ]);
      return;
    }

    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setTypedIntro(initialCmd.slice(0, idx));
      if (idx >= initialCmd.length) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setEntries([
            {
              id: "init-0",
              command: initialCmd,
              lines: buildOutput(initialCmd, lang, onOpenProjectById) as TermSegment[][],
            },
          ]);
        }, 120);
      }
    }, 65);

    return () => window.clearInterval(timer);
    // Run once on mount for clean initial animation
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

  const execute = useCallback(
    (command: string) => {
      const trimmed = command.trim();
      if (!trimmed) return;
      const result = buildOutput(trimmed, lang, onOpenProjectById);
      setHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 16));
      setHistoryIdx(-1);
      setInput("");

      if (result === "CLEAR") {
        setEntries([]);
        return;
      }

      seqRef.current += 1;
      setEntries((prev) =>
        [
          ...prev,
          { id: `cmd-${seqRef.current}`, command: trimmed, lines: result },
        ].slice(-8)
      );
    },
    [lang, onOpenProjectById]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    execute(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
        return;
      }
      const nextIdx = historyIdx - 1;
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx] ?? "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const hit = QUICK_COMMANDS.find((c) => c.startsWith(q));
      if (hit) setInput(hit);
    }
  };

  const handleCopyBuffer = async () => {
    const text = entries
      .map((entry) => {
        const out = entry.lines
          .map((row) => row.map((seg) => seg.text).join(""))
          .join("\n");
        return `$ ${entry.command}\n${out}`;
      })
      .join("\n\n");
    await copyText(text || `bakicode@madoezvn // 96/96 Core Unit Tests Passed`);
    setCopied(true);
    notify(UI_COPY.hero.terminalCopied[lang]);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <SpotlightCard variant="crimson" tilt={false} className="overflow-hidden rounded-2xl">
      {/* Terminal Chrome Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#0A0A0C]/95 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/12" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-[#8E8E93]">
            <Terminal className="h-3 w-3 text-[#52525B]" />
            bakicode@madoezvn
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopyBuffer}
          aria-label="Copy terminal output"
          className="inline-flex h-6 items-center gap-1 rounded-md border border-white/[0.08] px-2 font-mono text-[10px] text-[#8E8E93] transition-colors hover:border-white/25 hover:text-[#F5F5F7]"
        >
          {copied ? (
            <Check className="h-3 w-3 text-emerald-400" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          <span className="hidden sm:inline">{copied ? "OK" : "COPY"}</span>
        </button>
      </div>

      {/* Clickable Quick-Command Chips */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5 border-b border-white/[0.06] bg-[#08080B] px-3 py-2">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            id={`term-chip-${cmd}`}
            onClick={() => execute(cmd)}
            className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 font-mono text-[10px] text-[#8E8E93] transition-colors hover:border-[#DC2626]/45 hover:bg-[#DC2626]/10 hover:text-[#F5F5F7]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Interactive Scrollable Buffer */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="relative z-10 h-[250px] cursor-text overflow-y-auto p-4 font-mono text-[11px] leading-[1.68] sm:h-[268px] sm:p-4 sm:text-[11.5px]"
      >
        {entries.length === 0 && typedIntro !== "whoami" && (
          <div className="flex items-center gap-2 text-[#BFC3CA]">
            <span className="text-[#DC2626]">$</span>
            <span>{typedIntro}</span>
            <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[#DC2626]" />
          </div>
        )}

        {entries.length === 0 && typedIntro === "whoami" && (
          <p className="text-[#52525B]">
            {lang === "vi"
              ? "Buffer trống. Gõ 'help' hoặc chọn lệnh phía trên."
              : "Buffer cleared. Type 'help' or click a command chip above."}
          </p>
        )}

        <div className="space-y-3.5">
          {entries.map((entry) => (
            <div key={entry.id}>
              <div className="mb-1 flex items-center gap-2">
                <span className="text-[#DC2626]">$</span>
                <span className="text-[#F5F5F7]">{entry.command}</span>
              </div>
              <div className="space-y-0.5">
                {entry.lines.map((row, rIdx) => (
                  <p key={rIdx} className="whitespace-pre-wrap break-words">
                    {row.map((seg, sIdx) => (
                      <span key={sIdx} className={toneClass(seg.tone)}>
                        {seg.text}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Keyboard Input Line */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 flex items-center gap-2 border-t border-white/[0.08] bg-[#08080B] px-4 py-2.5 font-mono text-[12px]"
      >
        <span className="shrink-0 text-[#DC2626]">$</span>
        <input
          ref={inputRef}
          id="hero-terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          placeholder={
            lang === "vi"
              ? "gõ lệnh (help, vniac, neofetch...)"
              : "type command (help, vniac, neofetch...)"
          }
          aria-label="Interactive terminal input"
          className="w-full min-w-0 bg-transparent text-[#F5F5F7] placeholder-[#52525B] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Run command"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-white/[0.08] text-[#8E8E93] transition-colors hover:border-[#DC2626]/50 hover:text-[#F5F5F7]"
        >
          <CornerDownLeft className="h-3 w-3" />
        </button>
      </form>

      {/* Bottom Status Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/[0.06] bg-[#070709] px-4 py-2 font-mono text-[10px] text-[#52525B]">
        <span className="inline-flex items-center gap-1.5 text-[#8E8E93]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#DC2626]" />
          VERIFIED CORE
        </span>
        <span className="inline-flex items-center gap-1.5 tabular-nums text-emerald-400/95">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          96/96 PASS
        </span>
      </div>
    </SpotlightCard>
  );
}
