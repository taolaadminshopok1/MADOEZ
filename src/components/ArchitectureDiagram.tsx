"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Cpu, Layers, Shield } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { SpotlightCard } from "./SpotlightCard";
import { SPRING_TAB, sectionFadeReveal } from "@/lib/motion";

export type PipelineKind = "vniac" | "hyperxdld" | "bakifs";

interface PipelineNode {
  id: string;
  label: string;
  sub: string;
  detail: {
    vi: string;
    en: string;
  };
  accent?: "crimson" | "emerald" | "silver";
}

interface PipelineSpec {
  id: PipelineKind;
  title: string;
  badge: { vi: string; en: string };
  note: { vi: string; en: string };
  nodes: PipelineNode[];
}

const PIPELINES: Record<PipelineKind, PipelineSpec> = {
  vniac: {
    id: "vniac",
    title: "VNIAC v2.2.0 Pipeline",
    badge: {
      vi: "COMMERCIAL • ZERO-GC • COMBAT-ONLY",
      en: "COMMERCIAL • ZERO-GC • COMBAT-ONLY",
    },
    note: {
      vi: "Kiến trúc Combat-Only độc lập trên Paper / Purpur / Folia (1.20–1.21.11+). Lõi native Rust `#![no_std]` Zero-GC giữ ổn định 20 TPS — All Rights Reserved by Bakicode / MADOEZVN.",
      en: "Commercial Combat-Only engine for Paper / Purpur / Folia (1.20–1.21.11+). Native `#![no_std]` Rust Zero-GC core keeping stable 20 TPS — All Rights Reserved by Bakicode / MADOEZVN.",
    },
    nodes: [
      {
        id: "client",
        label: "MC Client",
        sub: "1.20–1.21.11+",
        detail: {
          vi: "Khung gói tin tương tác combat gốc gửi từ người chơi qua giao thức Minecraft 1.20–1.21.11+.",
          en: "Raw combat interaction packet frames sent from Minecraft 1.20–1.21.11+ clients.",
        },
        accent: "silver",
      },
      {
        id: "packetevents",
        label: "PacketEvents",
        sub: "Java 21+ Async",
        detail: {
          vi: "Tầng Java 21+ bắt gói tin bất đồng bộ, tôn trọng kiến trúc vùng Paper / Purpur / Folia.",
          en: "Java 21+ packet capture layer compatible with Paper, Purpur, and region-threaded Folia scheduling.",
        },
        accent: "silver",
      },
      {
        id: "jni",
        label: "JNI / FFI",
        sub: "Zero-Copy Struct",
        detail: {
          vi: "Cầu nối FFI/JNI zero-copy đóng gói dữ liệu số nguyên/thực chuyển sang lõi native an toàn.",
          en: "Compact zero-copy FFI/JNI native boundary passing typed frame snapshots into Rust.",
        },
        accent: "crimson",
      },
      {
        id: "rust",
        label: "#![no_std] Rust",
        sub: "Zero-GC Core",
        detail: {
          vi: "Lõi toán học combat viết bằng Rust `#![no_std]` không cấp phát heap trên hot path, giữ ổn định 20 TPS.",
          en: "Native `#![no_std]` Rust combat math kernel with zero per-packet allocation and stable 20 TPS.",
        },
        accent: "crimson",
      },
      {
        id: "checks",
        label: "Combat Suite",
        sub: "Reach / Aim / Mace",
        detail: {
          vi: "Reach & Hitbox, Aim A–D Forensics, Velocity Swept-AABB, KillAura / SwitchAura, Crystal & Anchor Meta, MaceSwap, AutoTotem, BadCombat.",
          en: "Reach & Hitbox, Aim A–D Forensics, Velocity Swept-AABB, KillAura / SwitchAura, Crystal & Anchor Meta, MaceSwap, AutoTotem, BadCombat.",
        },
        accent: "silver",
      },
      {
        id: "telemetry",
        label: "Flag & Audit",
        sub: "20.00 TPS Lock",
        detail: {
          vi: "Ghi nhận vi phạm, telemetry kiểm toán nội bộ và bản quyền thương mại Bakicode / MADOEZVN.",
          en: "Violation flags, structured audit telemetry, and proprietary Bakicode / MADOEZVN licensing.",
        },
        accent: "emerald",
      },
    ],
  },
  hyperxdld: {
    id: "hyperxdld",
    title: "HyperXDLD v7.0 Pro Pipeline",
    badge: {
      vi: "TAURI V2 • WINDIVERT • DPAPI",
      en: "TAURI V2 • WINDIVERT • DPAPI",
    },
    note: {
      vi: "Tái kiến trúc toàn diện từ C# WinForms v6.3 sang Tauri v2 + Rust kết nối trực tiếp bot_shop.py tự động cấp key qua SePay/VietQR.",
      en: "Full migration from C# WinForms v6.3 to Tauri v2 + Rust integrated with bot_shop.py for automated SePay/VietQR key delivery.",
    },
    nodes: [
      {
        id: "netstack",
        label: "Windows Net",
        sub: "Game Traffic",
        detail: {
          vi: "Lưu lượng TCP/UDP thời gian thực phát sinh từ ứng dụng và game trên hệ điều hành Windows.",
          en: "Real-time Windows TCP/UDP game traffic entering and leaving the local network stack.",
        },
        accent: "silver",
      },
      {
        id: "windivert",
        label: "WinDivert",
        sub: "Packet Layer",
        detail: {
          vi: "Tầng driver WinDivert cho phép kiểm soát, lọc và điều phối độ trễ gói tin an toàn.",
          en: "Driver-level WinDivert packet interception enabling low-overhead latency tuning.",
        },
        accent: "crimson",
      },
      {
        id: "rustcore",
        label: "Rust Engine",
        sub: "Tauri v2 Backend",
        detail: {
          vi: "Tầng lõi Rust thực thi chính sách tối ưu hóa, giao tiếp IPC có kiểu mạnh với UI.",
          en: "Privileged Rust backend managing packet queues and typed IPC commands.",
        },
        accent: "crimson",
      },
      {
        id: "ui",
        label: "Control UI",
        sub: "React / TypeScript",
        detail: {
          vi: "Giao diện desktop nhẹ, phản hồi tức thì hiển thị trạng thái hồ sơ & cấu hình mạng.",
          en: "Responsive React/TypeScript control surface inside Tauri v2 WebView.",
        },
        accent: "silver",
      },
      {
        id: "dpapi",
        label: "Win DPAPI",
        sub: "Local Key Vault",
        detail: {
          vi: "Mã hóa và bảo vệ token bản quyền gắn liền user context cục bộ của Windows.",
          en: "OS-bound Windows DPAPI encryption safeguarding local license credentials.",
        },
        accent: "silver",
      },
      {
        id: "botshop",
        label: "bot_shop.py",
        sub: "SePay / VietQR",
        detail: {
          vi: "Discord bot nhận webhook thanh toán VietQR/SePay và tự động cấp key 24/7.",
          en: "Discord automation bot receiving SePay/VietQR webhooks for instant key issuance.",
        },
        accent: "emerald",
      },
    ],
  },
  bakifs: {
    id: "bakifs",
    title: "BakiFs Client Pipeline",
    badge: {
      vi: "1.8.9–1.21.11+ • 60 3D MODELS",
      en: "1.8.9–1.21.11+ • 60 3D MODELS",
    },
    note: {
      vi: "Launcher đa phiên bản tông obsidian tích hợp Modrinth và danh mục 60 model 3D vũ khí/trang phục dựng trực quan trên Next.js + Three.js.",
      en: "Multi-version obsidian PvP launcher integrated with Modrinth and a 60-model 3D wardrobe registry rendered with Next.js + Three.js.",
    },
    nodes: [
      {
        id: "launcher",
        label: "Obsidian UI",
        sub: "Custom Launcher",
        detail: {
          vi: "Trình khởi chạy PvP client tối ưu trải nghiệm chọn phiên bản, cấu hình RAM và profile.",
          en: "Dark-themed PvP launcher streamlining profile selection and runtime presets.",
        },
        accent: "crimson",
      },
      {
        id: "runtime",
        label: "Game Runtime",
        sub: "Fabric / Vanilla",
        detail: {
          vi: "Hỗ trợ dải rộng từ 1.8.9 PvP cổ điển đến Fabric / Vanilla 1.21.11+ hiện đại.",
          en: "Runs both classic 1.8.9 PvP profiles and modern Fabric / Vanilla 1.21.11+.",
        },
        accent: "silver",
      },
      {
        id: "modrinth",
        label: "Modrinth Sync",
        sub: "Mod Engine",
        detail: {
          vi: "Tìm kiếm và đồng bộ mod tối ưu trực tiếp từ hệ sinh thái Modrinth.",
          en: "Direct Modrinth catalog discovery and streamlined mod profile syncing.",
        },
        accent: "emerald",
      },
      {
        id: "wardrobe",
        label: "3D Wardrobe",
        sub: "60 Models • Three.js",
        detail: {
          vi: "Hệ thống tủ đồ 60 model vũ khí/trang phục 3D tùy biến cùng web showcase tương tác.",
          en: "Registry of 60 custom weapon & outfit 3D models previewed live via Three.js.",
        },
        accent: "crimson",
      },
    ],
  },
};

function strokeForAccent(accent?: PipelineNode["accent"], active?: boolean) {
  if (accent === "crimson") return active ? "#EF4444" : "rgba(220,38,38,0.68)";
  if (accent === "emerald") return active ? "#34D399" : "rgba(16,185,129,0.58)";
  return active ? "#FFFFFF" : "rgba(191,195,202,0.34)";
}

interface ArchitectureDiagramProps {
  kind: PipelineKind;
  compact?: boolean;
}

export function ArchitectureDiagram({ kind, compact = false }: ArchitectureDiagramProps) {
  const { lang } = useLanguage();
  const spec = PIPELINES[kind];
  const [selectedId, setSelectedId] = useState<string>(spec.nodes[0].id);

  // Sync selected node when pipeline switches
  const activeNode =
    spec.nodes.find((n) => n.id === selectedId) ?? spec.nodes[0];

  const isSix = spec.nodes.length === 6;

  return (
    <div className="space-y-3">
      {/* Diagram Viewport */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#07070A] p-3 sm:p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative z-10 mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#BFC3CA]">
            {spec.title.toUpperCase()}
          </span>
          <span className="rounded-full border border-[#DC2626]/40 bg-[#DC2626]/10 px-2.5 py-0.5 font-mono text-[9.5px] tracking-[0.1em] text-[#EF4444]">
            {spec.badge[lang]}
          </span>
        </div>

        {/* SVG Pipeline */}
        <svg
          viewBox={isSix ? "0 0 780 184" : "0 0 780 166"}
          className={`relative z-10 w-full ${compact ? "h-auto max-h-44" : "h-auto max-h-56"}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={spec.title}
        >
          {kind === "vniac" && (
            <g>
              {/* Top row: 3 nodes -> bottom row: 3 nodes serpentine pipeline */}
              {/* Animated connectors */}
              <path d="M236 52H278" stroke="rgba(191,195,202,0.22)" strokeWidth="1.4" />
              <path d="M236 52H278" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="278,48.5 286,52 278,55.5" fill="#DC2626" />

              <path d="M500 52H542" stroke="rgba(191,195,202,0.22)" strokeWidth="1.4" />
              <path d="M500 52H542" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="542,48.5 550,52 542,55.5" fill="#DC2626" />

              {/* Vertical drop right -> left */}
              <path d="M658 84V101H128V116" stroke="rgba(191,195,202,0.18)" strokeWidth="1.3" />
              <path d="M658 84V101H128V116" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="6 6" className="packet-beam-slow" />
              <polygon points="124.5,112 128,120 131.5,112" fill="#DC2626" />

              <path d="M236 144H278" stroke="rgba(191,195,202,0.22)" strokeWidth="1.4" />
              <path d="M236 144H278" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="278,140.5 286,144 278,147.5" fill="#DC2626" />

              <path d="M500 144H542" stroke="rgba(191,195,202,0.22)" strokeWidth="1.4" />
              <path d="M500 144H542" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="542,140.5 550,144 542,147.5" fill="#10B981" />

              {[
                { node: spec.nodes[0], x: 20, y: 20 },
                { node: spec.nodes[1], x: 286, y: 20 },
                { node: spec.nodes[2], x: 550, y: 20 },
                { node: spec.nodes[3], x: 20, y: 112 },
                { node: spec.nodes[4], x: 286, y: 112 },
                { node: spec.nodes[5], x: 550, y: 112 },
              ].map(({ node, x, y }, i) => {
                const active = activeNode.id === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={y}
                      width="216"
                      height="64"
                      rx="10"
                      fill={active ? "#141013" : "#0B0B0E"}
                      stroke={strokeForAccent(node.accent, active)}
                      strokeWidth={active ? "1.6" : "1.1"}
                    />
                    <text x={x + 16} y={y + 22} fill="#52525B" fontSize="9.5" fontFamily="monospace">
                      {`0${i + 1}`}
                    </text>
                    <text x={x + 16} y={y + 39} fill="#F5F5F7" fontSize="13.5" fontWeight="700" fontFamily="system-ui, sans-serif">
                      {node.label}
                    </text>
                    <text x={x + 16} y={y + 54} fill={node.accent === "crimson" ? "#EF4444" : node.accent === "emerald" ? "#34D399" : "#8E8E93"} fontSize="10" fontFamily="monospace">
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {kind === "hyperxdld" && (
            <g>
              {/* Top row: Windows Net -> WinDivert -> Rust Engine */}
              <path d="M236 52H278" stroke="rgba(191,195,202,0.2)" strokeWidth="1.4" />
              <path d="M236 52H278" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="278,48.5 286,52 278,55.5" fill="#DC2626" />

              <path d="M500 52H542" stroke="rgba(191,195,202,0.2)" strokeWidth="1.4" />
              <path d="M500 52H542" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="542,48.5 550,52 542,55.5" fill="#DC2626" />

              {/* Fan-out from Rust Engine down to UI + DPAPI */}
              <path d="M658 84V99H128V112" stroke="rgba(191,195,202,0.18)" strokeWidth="1.3" />
              <path d="M658 84V99H394V112" stroke="rgba(220,38,38,0.45)" strokeWidth="1.3" strokeDasharray="5 5" className="packet-beam-slow" />

              {/* Bidirectional DPAPI <-> bot_shop.py */}
              <path d="M500 144H542" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="542,140.5 550,144 542,147.5" fill="#10B981" />
              <polygon points="508,140.5 500,144 508,147.5" fill="#10B981" />

              {[
                { node: spec.nodes[0], x: 20, y: 20 },
                { node: spec.nodes[1], x: 286, y: 20 },
                { node: spec.nodes[2], x: 550, y: 20 },
                { node: spec.nodes[3], x: 20, y: 112 },
                { node: spec.nodes[4], x: 286, y: 112 },
                { node: spec.nodes[5], x: 550, y: 112 },
              ].map(({ node, x, y }, i) => {
                const active = activeNode.id === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={y}
                      width="216"
                      height="64"
                      rx="10"
                      fill={active ? "#141013" : "#0B0B0E"}
                      stroke={strokeForAccent(node.accent, active)}
                      strokeWidth={active ? "1.6" : "1.1"}
                    />
                    <text x={x + 16} y={y + 22} fill="#52525B" fontSize="9.5" fontFamily="monospace">
                      {`0${i + 1}`}
                    </text>
                    <text x={x + 16} y={y + 39} fill="#F5F5F7" fontSize="13.5" fontWeight="700" fontFamily="system-ui, sans-serif">
                      {node.label}
                    </text>
                    <text x={x + 16} y={y + 54} fill={node.accent === "crimson" ? "#EF4444" : node.accent === "emerald" ? "#34D399" : "#8E8E93"} fontSize="10" fontFamily="monospace">
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {kind === "bakifs" && (
            <g>
              {/* Left 2 sequential -> Right 2 parallel branch */}
              <path d="M214 83H260" stroke="rgba(191,195,202,0.22)" strokeWidth="1.4" />
              <path d="M214 83H260" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="260,79.5 268,83 260,86.5" fill="#DC2626" />

              <path d="M462 83H494V46H522" stroke="#10B981" strokeWidth="1.4" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="522,42.5 530,46 522,49.5" fill="#10B981" />

              <path d="M462 83H494V120H522" stroke="#DC2626" strokeWidth="1.4" strokeDasharray="5 5" className="packet-beam" />
              <polygon points="522,116.5 530,120 522,123.5" fill="#DC2626" />

              {[
                { node: spec.nodes[0], x: 20, y: 49, w: 194, h: 68 },
                { node: spec.nodes[1], x: 268, y: 49, w: 194, h: 68 },
                { node: spec.nodes[2], x: 530, y: 14, w: 230, h: 64 },
                { node: spec.nodes[3], x: 530, y: 88, w: 230, h: 64 },
              ].map(({ node, x, y, w, h }, i) => {
                const active = activeNode.id === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={h}
                      rx="10"
                      fill={active ? "#141013" : "#0B0B0E"}
                      stroke={strokeForAccent(node.accent, active)}
                      strokeWidth={active ? "1.6" : "1.1"}
                    />
                    <text x={x + 15} y={y + 22} fill="#52525B" fontSize="9.5" fontFamily="monospace">
                      {`0${i + 1}`}
                    </text>
                    <text x={x + 15} y={y + 40} fill="#F5F5F7" fontSize="13.5" fontWeight="700" fontFamily="system-ui, sans-serif">
                      {node.label}
                    </text>
                    <text x={x + 15} y={y + 55} fill={node.accent === "crimson" ? "#EF4444" : node.accent === "emerald" ? "#34D399" : "#8E8E93"} fontSize="10" fontFamily="monospace">
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </g>
          )}
        </svg>
      </div>

      {/* Interactive Node Detail Strip */}
      <div className="flex flex-col gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B0E] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[10.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
            <span className="font-semibold text-[#F5F5F7]">{activeNode.label}</span>
            <span className="text-[#52525B]">{"//"}</span>
            <span className="text-[#BFC3CA]">{activeNode.sub}</span>
          </div>
          <p className="mt-1 text-[12.5px] leading-[1.55] text-[#8E8E93]">
            {activeNode.detail[lang]}
          </p>
        </div>
        <span className="hidden shrink-0 font-mono text-[9.5px] tracking-[0.1em] text-[#52525B] md:inline">
          {lang === "vi" ? "DI CHUỘT / CHỌN NODE" : "HOVER / SELECT NODE"}
        </span>
      </div>
    </div>
  );
}

/** Dedicated System Architecture Showcase embedded between Bento Lab and Project Catalog */
export function ArchitectureShowcase() {
  const { lang } = useLanguage();
  const [active, setActive] = useState<PipelineKind>("vniac");

  const tabs: Array<{ id: PipelineKind; label: string; icon: React.ReactNode }> = [
    { id: "vniac", label: "VNIAC v2.2.0", icon: <Shield className="h-3.5 w-3.5" /> },
    { id: "hyperxdld", label: "HyperXDLD v7.0 Pro", icon: <Cpu className="h-3.5 w-3.5" /> },
    { id: "bakifs", label: "BakiFs Client", icon: <Layers className="h-3.5 w-3.5" /> },
  ];

  const current = PIPELINES[active];

  return (
    <motion.div
      variants={sectionFadeReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      className="mt-5"
    >
      <SpotlightCard variant="crimson" tilt={false} beam className="rounded-2xl p-6 sm:p-7">
        <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.18em] text-[#DC2626]">
              <Activity className="h-3.5 w-3.5" />
              {lang === "vi" ? "SƠ ĐỒ KIẾN TRÚC HỆ THỐNG" : "SYSTEM ARCHITECTURE SHOWCASE"}
            </p>
            <h3 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-[#F5F5F7] sm:text-2xl">
              {lang === "vi" ? "Luồng dữ liệu thời gian thực" : "Flagship data pipelines"}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Architecture pipelines"
            className="flex flex-wrap gap-1 rounded-xl border border-white/[0.09] bg-[#07070A] p-1"
          >
            {tabs.map((tab) => {
              const selected = tab.id === active;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActive(tab.id)}
                  className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors ${
                    selected ? "text-[#F5F5F7]" : "text-[#8E8E93] hover:text-[#F5F5F7]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="arch-pipeline-tab"
                      transition={SPRING_TAB}
                      className="absolute inset-0 -z-0 rounded-lg border border-[#DC2626]/45 bg-[#DC2626]/15"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.icon}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="relative z-10 mt-3 max-w-2xl text-[13.5px] leading-[1.6] text-[#8E8E93]">
          {current.note[lang]}
        </p>

        <div className="relative z-10 mt-5">
          <ArchitectureDiagram key={active} kind={active} />
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
