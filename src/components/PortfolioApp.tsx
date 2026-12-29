"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ProjectItem } from "@/data/profile";
import { LanguageProvider } from "./LanguageContext";
import { ToastProvider } from "./ToastContext";
import { ScrollProgress } from "./ScrollProgress";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { BentoGrid } from "./BentoGrid";
import { ProjectsSection } from "./ProjectsSection";
import { Timeline } from "./Timeline";
import { ContactFooter } from "./ContactFooter";
import { ProjectModal } from "./ProjectModal";
import { CommandPalette } from "./CommandPalette";

export function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ToastProvider>
          <div className="relative min-h-screen overflow-x-clip bg-[#050505] text-[#f5f5f7]">
            {/* Fixed obsidian technical background layers */}
            <div
              aria-hidden="true"
              className="obsidian-dot-grid pointer-events-none fixed inset-0 z-0"
            />
            <div
              aria-hidden="true"
              className="ambient-spotlight pointer-events-none fixed inset-0 z-0"
            />
            <div
              aria-hidden="true"
              className="obsidian-noise pointer-events-none fixed inset-0 z-0"
            />

            <ScrollProgress />
            <Navbar onOpenCommand={() => setCommandOpen(true)} />

            <main className="relative z-10">
              <Hero />
              <BentoGrid />
              <ProjectsSection onSelectProject={setSelectedProject} />
              <Timeline />
            </main>

            <div className="relative z-10">
              <ContactFooter />
            </div>

            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />

            <CommandPalette
              open={commandOpen}
              onClose={() => setCommandOpen(false)}
              onSelectProject={(project) => setSelectedProject(project)}
            />
          </div>
        </ToastProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
