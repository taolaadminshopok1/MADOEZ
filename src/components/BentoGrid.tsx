"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Box,
  Code2,
  Coffee,
  Cpu,
  Crosshair,
  Gamepad2,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  Monitor,
  Network,
  Radio,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
} from "lucide-react";
import { TECH_CATEGORIES, UI_COPY } from "@/data/profile";
import { SPRING_TAB, bentoStagger, bentoTile } from "@/lib/motion";
import { useLanguage } from "./LanguageContext";
import { SpotlightCard } from "./SpotlightCard";
import { MusicWidget } from "./MusicWidget";
import { ArchitectureShowcase } from "./ArchitectureDiagram";
import { CountUpMetric } from "./CountUpMetric";

function renderTechIcon(name: string) {
  const cls = "h-3.5 w-3.5 text-[#DC2626]";
  switch (name) {
    case "cpu":
      return <Cpu className={cls} />;
    case "network":
      return <Network className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "lock":
      return <Lock className={cls} />;
    case "coffee":
      return <Coffee className={cls} />;
    case "radio":
      return <Radio className={cls} />;
    case "server":
      return <Server className={cls} />;
    case "shield":
      return <Shield className={cls} />;
    case "crosshair":
      return <Crosshair className={cls} />;
    case "key":
      return <KeyRound className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "box":
      return <Box className={cls} />;
    case "monitor":
      return <Monitor className={cls} />;
    case "terminal":
      return <Terminal className={cls} />;
    case "bot":
      return <Bot className={cls} />;
    case "webhook":
      return <Webhook className={cls} />;
    case "workflow":
      return <Workflow className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

export function BentoGrid() {
  const { lang } = useLanguage();
  const [stackTab, setStackTab] = useState(TECH_CATEGORIES[0].id);
  const [setupTab, setSetupTab] = useState<"hardware" | "gaming">("hardware");

  const activeCategory =
    TECH_CATEGORIES.find((cat) => cat.id === stackTab) ?? TECH_CATEGORIES[0];

  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <motion.div
        variants={bentoStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5"
      >
        {/* Tile A: Engineering Philosophy & Stats (7 cols) */}
        <motion.div variants={bentoTile} className="lg:col-span-7">
          <SpotlightCard
            variant="crimson"
            className="flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
          >
            <div className="relative z-10">
              <p className="font-mono text-[10.5px] tracking-[0.18em] text-[#DC2626]">
                {UI_COPY.metrics.eyebrow[lang]}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#F5F5F7] sm:text-[28px]">
                {UI_COPY.metrics.title[lang]}
              </h2>
              <p className="mt-3 max-w-xl text-[14px] leading-[1.65] text-[#8E8E93]">
                {UI_COPY.metrics.philosophy[lang]}
              </p>
            </div>

            {/* 2x2 Precision KPI Matrix */}
            <div className="relative z-10 mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
              {UI_COPY.metrics.items.map((metric) => (
                <div
                  key={metric.value}
                  className="bg-[#08080B] p-5 transition-colors hover:bg-[#0E0E13]"
                >
                  <div className="font-mono text-3xl font-bold tracking-[-0.03em] text-[#FFFFFF] tabular-nums sm:text-[34px]">
                    <CountUpMetric value={metric.value} />
                  </div>
                  <div className="mt-1.5 text-[13px] font-medium text-[#BFC3CA]">
                    {metric.label[lang]}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#52525B]">
                    {metric.detail[lang]}
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Tile D: Interactive Vibe / Music Player Widget (5 cols) */}
        <motion.div variants={bentoTile} className="lg:col-span-5">
          <MusicWidget />
        </motion.div>

        {/* Tile B: Tech Stack Architecture Matrix (7 cols) */}
        <motion.div variants={bentoTile} className="lg:col-span-7">
          <SpotlightCard className="flex h-full flex-col rounded-2xl p-6 sm:p-7">
            <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10.5px] tracking-[0.18em] text-[#52525B]">
                  {UI_COPY.stack.eyebrow[lang]}
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#F5F5F7]">
                  {UI_COPY.stack.title[lang]}
                </h3>
              </div>
              <span className="font-mono text-[10.5px] text-[#8E8E93]">
                {activeCategory.items.length} MODULES
              </span>
            </div>

            {/* Category Tabs with shared layoutId pill */}
            <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
              {TECH_CATEGORIES.map((category) => {
                const selected = category.id === stackTab;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setStackTab(category.id)}
                    className={`relative rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      selected
                        ? "border-transparent text-[#F5F5F7]"
                        : "border-white/[0.08] bg-white/[0.02] text-[#8E8E93] hover:border-white/20 hover:text-[#F5F5F7]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="stack-active-pill"
                        transition={SPRING_TAB}
                        className="absolute inset-0 -z-0 rounded-lg border border-[#DC2626]/50 bg-[#DC2626]/14"
                      />
                    )}
                    <span className="relative z-10">{category.label[lang]}</span>
                  </button>
                );
              })}
            </div>

            <p className="relative z-10 mt-4 text-[13px] text-[#8E8E93]">
              {activeCategory.description[lang]}
            </p>

            {/* Matrix Items */}
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {activeCategory.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#070709] p-3.5 transition-colors hover:border-white/[0.16]"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0E0E13]">
                    {renderTechIcon(item.icon)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#F5F5F7]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#8E8E93]">
                      {item.detail[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </SpotlightCard>
        </motion.div>

        {/* Tile C: Battle-Tested Setup & Competitive Gaming Card (5 cols) */}
        <motion.div variants={bentoTile} className="lg:col-span-5">
          <SpotlightCard className="flex h-full flex-col rounded-2xl p-6 sm:p-7">
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10.5px] tracking-[0.18em] text-[#52525B]">
                  {UI_COPY.setup.eyebrow[lang]}
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#F5F5F7]">
                  {UI_COPY.setup.title[lang]}
                </h3>
              </div>
            </div>

            {/* Hardware / Gaming Switcher */}
            <div className="relative z-10 mt-5 inline-flex w-fit items-center rounded-lg border border-white/[0.09] bg-[#070709] p-1">
              <button
                type="button"
                onClick={() => setSetupTab("hardware")}
                className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  setupTab === "hardware"
                    ? "text-[#F5F5F7]"
                    : "text-[#8E8E93] hover:text-[#F5F5F7]"
                }`}
              >
                {setupTab === "hardware" && (
                  <motion.span
                    layoutId="setup-tab-pill"
                    transition={SPRING_TAB}
                    className="absolute inset-0 -z-10 rounded-md bg-white/[0.09]"
                  />
                )}
                <HardDrive className="h-3 w-3" />
                {UI_COPY.setup.hardwareTab[lang]}
              </button>
              <button
                type="button"
                onClick={() => setSetupTab("gaming")}
                className={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  setupTab === "gaming"
                    ? "text-[#F5F5F7]"
                    : "text-[#8E8E93] hover:text-[#F5F5F7]"
                }`}
              >
                {setupTab === "gaming" && (
                  <motion.span
                    layoutId="setup-tab-pill"
                    transition={SPRING_TAB}
                    className="absolute inset-0 -z-10 rounded-md bg-white/[0.09]"
                  />
                )}
                <Gamepad2 className="h-3 w-3" />
                {UI_COPY.setup.gamingTab[lang]}
              </button>
            </div>

            {setupTab === "hardware" ? (
              <motion.ul
                key="hardware-list"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="relative z-10 mt-5 space-y-2.5"
              >
                {UI_COPY.setup.hardware.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-xl border border-white/[0.07] bg-[#070709] px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-[#F5F5F7]">
                        {item.name}
                      </span>
                      <span className="shrink-0 font-mono text-[9.5px] tracking-[0.12em] text-[#DC2626]">
                        {item.slot}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#8E8E93]">
                      {item.spec[lang]}
                    </p>
                  </li>
                ))}
              </motion.ul>
            ) : (
              <motion.ul
                key="gaming-list"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="relative z-10 mt-5 space-y-2.5"
              >
                {UI_COPY.setup.gaming.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-xl border border-white/[0.07] bg-[#070709] px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-[#F5F5F7]">
                        {item.title}
                      </span>
                      <span className="shrink-0 rounded-md border border-white/[0.09] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#BFC3CA]">
                        {item.role}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#8E8E93]">
                      {item.note[lang]}
                    </p>
                  </li>
                ))}
              </motion.ul>
            )}
          </SpotlightCard>
        </motion.div>
      </motion.div>

      {/* Dedicated Animated SVG System Architecture Showcase */}
      <ArchitectureShowcase />
    </section>
  );
}
