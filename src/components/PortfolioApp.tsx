"use client";

import React, { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { PROJECTS, type ProjectItem } from "@/data/profile";
import { LanguageProvider } from "./LanguageContext";
import { ToastProvider } from "./ToastContext";
import { VfxProvider } from "./VfxContext";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { ShutterTransition } from "./ShutterTransition";
import { DepthScaleSection } from "./DepthScaleSection";
import { BootPreloader } from "./BootPreloader";
import { ObsidianFieldCanvas } from "./ObsidianFieldCanvas";
import { ScrollProgress } from "./ScrollProgress";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { EngineeringManifesto } from "./EngineeringManifesto";
import { TechMarquee } from "./TechMarquee";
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

  const handleOpenProjectById = useCallback((id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  }, []);

  const handleNavigateProject = useCallback((direction: "prev" | "next") => {
    setSelectedProject((current) => {
      if (!current) return null;
      const idx = PROJECTS.findIndex((p) => p.id === current.id);
      if (idx === -1) return PROJECTS[0];
      const nextIdx =
        direction === "next"
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIdx];
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <VfxProvider>
        <LanguageProvider>
          <ToastProvider>
            <SmoothScrollProvider />
            <BootPreloader />
            <ShutterTransition />

            <div className="relative min-h-screen overflow-x-clip bg-[#050505] text-[#F5F5F7]">
              {/* Fixed GPU-friendly ambient VFX background stack */}
              <ObsidianFieldCanvas />
              <div
                aria-hidden="true"
                className="ambient-spotlight pointer-events-none fixed inset-0 z-0"
              />
              <div
                aria-hidden="true"
                className="obsidian-noise pointer-events-none fixed inset-0 z-0"
              />
              {/* Quiet 1px architectural container guide rails on desktop */}
              <div
                aria-hidden="true"
                className="guide-rails pointer-events-none fixed inset-y-0 left-1/2 z-[1] hidden w-full max-w-6xl -translate-x-1/2 xl:block"
              />

              <ScrollProgress />
              <Navbar onOpenCommand={() => setCommandOpen(true)} />

              <main className="relative z-10">
                <Hero onOpenProjectById={handleOpenProjectById} />
                <EngineeringManifesto />
                <TechMarquee />
                <DepthScaleSection>
                  <BentoGrid />
                </DepthScaleSection>
                <DepthScaleSection>
                  <ProjectsSection onSelectProject={setSelectedProject} />
                </DepthScaleSection>
                <DepthScaleSection>
                  <Timeline />
                </DepthScaleSection>
              </main>

              <div className="relative z-10">
                <ContactFooter />
              </div>

              <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
                onNavigate={handleNavigateProject}
              />

              <CommandPalette
                open={commandOpen}
                onClose={() => setCommandOpen(false)}
                onSelectProject={(project) => setSelectedProject(project)}
              />
            </div>
          </ToastProvider>
        </LanguageProvider>
      </VfxProvider>
    </MotionConfig>
  );
}
