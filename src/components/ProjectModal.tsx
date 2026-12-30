"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Play,
  X,
} from "lucide-react";
import { UI_COPY, type ProjectItem, type ProjectStatusBadge } from "@/data/profile";
import { EASE_OBSIDIAN } from "@/lib/motion";
import { useLanguage } from "./LanguageContext";
import { ProjectSchematic } from "./ProjectSchematic";
import { ArchitectureDiagram, type PipelineKind } from "./ArchitectureDiagram";
import { InlineCodeText } from "./InlineCodeText";
import { GitHubIcon } from "./SocialIcons";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
}

function isFlagshipPipeline(id: string): id is PipelineKind {
  return id === "vniac" || id === "hyperxdld" || id === "bakifs";
}

function statusTone(badge: ProjectStatusBadge) {
  switch (badge) {
    case "Commercial":
      return "border-[#DC2626]/60 bg-[#DC2626]/16 text-[#F4F4F5]";
    case "Active R&D":
      return "border-[#DC2626]/45 bg-[#DC2626]/14 text-[#EF4444]";
    case "Shipped":
      return "border-emerald-500/40 bg-emerald-500/12 text-emerald-400";
    case "Open-Source":
      return "border-white/[0.16] bg-white/[0.06] text-[#BFC3CA]";
    case "2027 Launch":
      return "border-dashed border-white/25 bg-white/[0.02] text-[#8E8E93]";
  }
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onNavigate("prev");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNavigate("next");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, onNavigate, project]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Slide-over Technical Case Study Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: EASE_OBSIDIAN }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-white/[0.1] bg-[#070709] shadow-[-24px_0_80px_rgba(0,0,0,0.8)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0A0A0C] px-5 py-5 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] ${statusTone(
                      project.statusBadge
                    )}`}
                  >
                    {project.statusBadge}
                  </span>
                  <span className="font-mono text-[11px] text-[#52525B]">
                    {project.version} • {project.year}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-[#F5F5F7] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 font-mono text-[12px] text-[#8E8E93]">
                  {project.subtitle[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.projects.caseStudyLabels.close[lang]}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-[#8E8E93] transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: EASE_OBSIDIAN }}
              data-lenis-prevent
              className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7"
            >
              {/* Embedded Interactive Architecture Diagram for Flagship Systems */}
              <div>
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.18em] text-[#52525B]">
                  {UI_COPY.projects.caseStudyLabels.schematicLabel[lang]}
                </p>
                {isFlagshipPipeline(project.id) ? (
                  <ArchitectureDiagram kind={project.id} compact />
                ) : (
                  <ProjectSchematic kind={project.schematic} />
                )}
              </div>

              {/* Metrics Strip */}
              <div>
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.18em] text-[#52525B]">
                  {UI_COPY.projects.caseStudyLabels.metrics[lang]}
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label.en}
                      className="rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-3"
                    >
                      <p className="font-mono text-[13px] font-semibold text-[#F5F5F7] tabular-nums">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#52525B]">
                        {metric.label[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenge */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#BFC3CA]">
                  <AlertTriangle className="h-3.5 w-3.5 text-[#DC2626]" />
                  {UI_COPY.projects.caseStudyLabels.challenge[lang].toUpperCase()}
                </div>
                <p className="text-[13.5px] leading-[1.7] text-[#BFC3CA]">
                  <InlineCodeText text={project.challenge[lang]} />
                </p>
              </div>

              {/* Architecture */}
              <div className="rounded-2xl border border-[#DC2626]/25 bg-[#0D090A] p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#DC2626]">
                  <Cpu className="h-3.5 w-3.5" />
                  {UI_COPY.projects.caseStudyLabels.architecture[lang].toUpperCase()}
                </div>
                <p className="text-[13.5px] leading-[1.7] text-[#F5F5F7]">
                  <InlineCodeText text={project.architecture[lang]} />
                </p>
              </div>

              {/* Verified Engineering Highlights */}
              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#8E8E93]">
                  <Layers className="h-3.5 w-3.5 text-[#DC2626]" />
                  {UI_COPY.projects.caseStudyLabels.highlights[lang].toUpperCase()}
                </div>
                <ul className="space-y-2.5">
                  {project.highlights[lang].map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#0B0B0E]/80 px-4 py-3 text-[13.5px] leading-[1.6] text-[#BFC3CA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                      <span>
                        <InlineCodeText text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Badges */}
              <div>
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.18em] text-[#52525B]">
                  {UI_COPY.projects.caseStudyLabels.stack[lang]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.09] bg-[#0B0B0E] px-3 py-1.5 font-mono text-[11px] text-[#BFC3CA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Footer: Links + ←/→ Project Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0A0A0C] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2">
                {project.links.map((link) => {
                  const href = link.url.startsWith("/") ? `${BASE_PATH}${link.url}` : link.url;
                  return (
                    <a
                      key={link.url + link.label.en}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-9 items-center gap-2 rounded-xl px-3.5 text-[12.5px] font-medium transition-colors ${
                        link.primary
                          ? "bg-[#DC2626] text-white hover:bg-[#EF4444]"
                          : "border border-white/[0.12] bg-[#0B0B0E] text-[#F5F5F7] hover:border-white/30"
                      }`}
                    >
                      {link.kind === "github" ? (
                        <GitHubIcon className="h-3.5 w-3.5" />
                      ) : link.kind === "trailer" ? (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <ExternalLink className="h-3.5 w-3.5" />
                      )}
                      <span>{link.label[lang]}</span>
                    </a>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onNavigate("prev")}
                  aria-label={UI_COPY.projects.caseStudyLabels.prevProject[lang]}
                  title="←"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0B0E] text-[#BFC3CA] transition-colors hover:border-[#DC2626]/50 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("next")}
                  aria-label={UI_COPY.projects.caseStudyLabels.nextProject[lang]}
                  title="→"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0B0E] text-[#BFC3CA] transition-colors hover:border-[#DC2626]/50 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
