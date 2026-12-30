"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, Play, Shield, Sparkles } from "lucide-react";
import {
  PROJECTS,
  UI_COPY,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatusBadge,
} from "@/data/profile";
import { EASE_OBSIDIAN, SPRING_TAB, maskedHeaderReveal } from "@/lib/motion";
import { useLanguage } from "./LanguageContext";
import { SpotlightCard } from "./SpotlightCard";
import { ProjectSchematic } from "./ProjectSchematic";
import { InlineCodeText } from "./InlineCodeText";
import { ScrambleText } from "./ScrambleText";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function badgeTone(badge: ProjectStatusBadge) {
  switch (badge) {
    case "Commercial":
      return "border-[#DC2626]/60 bg-[#DC2626]/16 text-[#F4F4F5]";
    case "Active R&D":
      return "border-[#DC2626]/45 bg-[#DC2626]/12 text-[#EF4444]";
    case "Shipped":
      return "border-emerald-500/35 bg-emerald-500/10 text-emerald-400";
    case "Open-Source":
      return "border-white/[0.16] bg-white/[0.05] text-[#BFC3CA]";
    case "2027 Launch":
      return "border-dashed border-white/25 bg-white/[0.02] text-[#8E8E93]";
  }
}

function CategoryIcon({ category }: { category: ProjectItem["category"] }) {
  if (category === "flagship") return <Sparkles className="h-3 w-3 text-[#DC2626]" />;
  if (category === "security") return <Shield className="h-3 w-3 text-emerald-400" />;
  return <Layers className="h-3 w-3 text-[#BFC3CA]" />;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
    >
      {/* Header Row with unclipped observer + inner masked clip-path reveal */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="min-w-0"
        >
          <motion.div variants={maskedHeaderReveal}>
            <p className="font-mono text-[10.5px] tracking-[0.18em] text-[#DC2626]">
              <ScrambleText text={UI_COPY.projects.eyebrow[lang]} mode="hover" />
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl">
              {UI_COPY.projects.title[lang]}
            </h2>
            <p className="mt-3 max-w-md text-[14.5px] leading-[1.65] text-[#8E8E93]">
              {UI_COPY.projects.subtitle[lang]}
            </p>
          </motion.div>
        </motion.div>

        {/* Filter Tabs with shared-element pill */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="flex shrink-0 flex-wrap items-center gap-1 rounded-xl border border-white/[0.09] bg-[#0B0B0E] p-1 lg:flex-nowrap"
        >
          {UI_COPY.projects.tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  active ? "text-[#F5F5F7]" : "text-[#8E8E93] hover:text-[#F5F5F7]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={SPRING_TAB}
                    className="absolute inset-0 -z-0 rounded-lg border border-[#DC2626]/40 bg-[#DC2626]/15"
                  />
                )}
                <span className="relative z-10">{tab.label[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Project Grid */}
      <motion.div
        layout
        className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const isHeroSpan = filter === "all" && project.id === "vniac";
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: EASE_OBSIDIAN,
                }}
                className={isHeroSpan ? "md:col-span-2" : ""}
              >
                <SpotlightCard
                  variant={project.category === "flagship" ? "crimson" : "default"}
                  beam={project.category === "flagship"}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  aria-label={`${project.title} — ${UI_COPY.projects.inspectCaseStudy[lang]}`}
                  className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl p-5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DC2626] sm:p-6"
                >
                  <div className="relative z-10">
                    {/* Meta Bar with Live Status Badge */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-[#BFC3CA]">
                          <CategoryIcon category={project.category} />
                          {project.status[lang]}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.06em] ${badgeTone(
                            project.statusBadge
                          )}`}
                        >
                          {project.statusBadge}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#52525B] tabular-nums">
                        {project.year}
                      </span>
                    </div>

                    {isHeroSpan ? (
                      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                        <div className="lg:col-span-6">
                          <h3 className="text-2xl font-bold tracking-[-0.025em] text-[#F5F5F7] transition-colors group-hover:text-white sm:text-[26px]">
                            {project.title}
                          </h3>
                          <p className="mt-1 font-mono text-[12px] text-[#DC2626]">
                            {project.stackTag}
                          </p>
                          <p className="mt-3 text-[14px] leading-[1.68] text-[#8E8E93]">
                            <InlineCodeText text={project.summary[lang]} />
                          </p>
                          <div className="mt-5 flex flex-wrap gap-4 border-t border-white/[0.06] pt-4">
                            {project.metrics.map((m) => (
                              <div key={m.label.en}>
                                <p className="font-mono text-[13px] font-semibold text-[#F5F5F7] tabular-nums">
                                  {m.value}
                                </p>
                                <p className="font-mono text-[10px] text-[#52525B]">
                                  {m.label[lang]}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="lg:col-span-6">
                          <ProjectSchematic kind={project.schematic} />
                        </div>
                      </div>
                    ) : (
                      <>
                        <ProjectSchematic kind={project.schematic} compact />
                        <div className="mt-4">
                          <div className="flex items-baseline justify-between gap-3">
                            <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[#F5F5F7] transition-colors group-hover:text-white">
                              {project.title}
                            </h3>
                            <span className="shrink-0 font-mono text-[10.5px] text-[#52525B]">
                              {project.version}
                            </span>
                          </div>
                          <p className="mt-1 font-mono text-[11px] text-[#DC2626]/95">
                            {project.stackTag}
                          </p>
                          <p className="mt-2.5 text-[13.5px] leading-[1.62] text-[#8E8E93]">
                            <InlineCodeText text={project.summary[lang]} />
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, isHeroSpan ? 4 : 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.07] bg-[#070709] px-2 py-0.5 font-mono text-[10px] text-[#8E8E93]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.id === "vniac" && (
                        <a
                          href={`${BASE_PATH}/vniac-trailer.html`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") e.stopPropagation();
                          }}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DC2626]/60 bg-[#DC2626]/16 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#F4F4F5] transition-colors hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DC2626]"
                        >
                          <Play className="h-3 w-3 fill-current" />
                          <span>{UI_COPY.projects.watchIntro[lang]}</span>
                        </a>
                      )}
                      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-[11px] font-medium text-[#BFC3CA] transition-colors group-hover:text-[#DC2626]">
                        {UI_COPY.projects.inspectCaseStudy[lang]}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
