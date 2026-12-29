"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useVfx } from "./VfxContext";

interface DepthScaleSectionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Unclipped scroll-driven depth staging (scale 0.94 -> 1) inspired by Motionsites scroll choreography.
 * Never applies clipPath to the observed wrapper so IntersectionObserver remains reliable everywhere.
 */
export function DepthScaleSection({
  children,
  className = "",
}: DepthScaleSectionProps) {
  const { vfxEnabled } = useVfx();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 94%", "start 34%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.945, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [24, 0]);

  if (!vfxEnabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y }} className="origin-center will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
