"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { UI_COPY, type ProjectItem } from "@/data/profile";
import { useLanguage } from "./LanguageContext";
import { ProjectSchematic } from "./ProjectSchematic";
import { InlineCodeText } from "./InlineCodeText";
import { GitHubIcon } from "./SocialIcons";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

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
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-over Technical Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-white/[0.1] bg-[#070709] shadow-[-24px_0_80px_rgba(0,0,0,0.75)]"
          >
            {/* Top Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#09090d] px-5 py-5 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#e11d48]/40 bg-[#e11d48]/12 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#f43f5e]">
                    {project.status[lang]}
                  </span>
                  <span className="font-mono text-[11px] text-[#52525b]">
                    {project.version} • {project.year}
                  </span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-[#f5f5f7] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 font-mono text-[12px] text-[#8e8e93]">
                  {project.subtitle[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.projects.caseStudyLabels.close[lang]}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-[#8e8e93] transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-[#f5f5f7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
              {/* System Schematic */}
              <div>
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.18em] text-[#52525b]">
                  {UI_COPY.projects.caseStudyLabels.schematicLabel[lang]}
                </p>
                <ProjectSchematic kind={project.schematic} />
              </div>

              {/* Metrics Strip */}
              <div>
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.18em] text-[#52525b]">
                  {UI_COPY.projects.caseStudyLabels.metrics[lang]}
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label.en}
                      className="rounded-xl border border-white/[0.08] bg-[#0b0b0e] p-3"
                    >
                      <p className="font-mono text-[13px] font-semibold text-[#f5f5f7] tabular-nums">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-[#52525b]">
                        {metric.label[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Overview */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#0b0b0e] p-5">
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#e11d48]">
                  <Cpu className="h-3.5 w-3.5" />
                  {UI_COPY.projects.caseStudyLabels.architecture[lang].toUpperCase()}
                </div>
                <p className="text-[14px] leading-[1.72] text-[#d4d4d8]">
                  <InlineCodeText text={project.architectureOverview[lang]} />
                </p>
              </div>

              {/* Engineering Highlights */}
              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-[#8e8e93]">
                  <Layers className="h-3.5 w-3.5 text-[#e11d48]" />
                  {UI_COPY.projects.caseStudyLabels.highlights[lang].toUpperCase()}
                </div>
                <ul className="space-y-2.5">
                  {project.highlights[lang].map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#0b0b0e]/70 px-4 py-3 text-[13.5px] leading-[1.6] text-[#d4d4d8]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e11d48]" />
                      <span>
                        <InlineCodeText text={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Badges */}
              <div>
                <p className="mb-2.5 font-mono text-[10px] tracking-[0.18em] text-[#52525b]">
                  {UI_COPY.projects.caseStudyLabels.stack[lang]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.09] bg-[#0b0b0e] px-3 py-1.5 font-mono text-[11px] text-[#d4d4d8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#09090d] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.links.map((link) => (
                  <a
                    key={link.url + link.label.en}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-[13px] font-medium transition-colors ${
                      link.primary
                        ? "bg-[#e11d48] text-white hover:bg-[#f43f5e]"
                        : "border border-white/[0.12] bg-[#0b0b0e] text-[#f5f5f7] hover:border-white/30"
                    }`}
                  >
                    {link.kind === "github" ? (
                      <GitHubIcon className="h-4 w-4" />
                    ) : (
                      <ExternalLink className="h-4 w-4" />
                    )}
                    <span>{link.label[lang]}</span>
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[11px] text-[#8e8e93] transition-colors hover:text-[#f5f5f7]"
              >
                ESC
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
