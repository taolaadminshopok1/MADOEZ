"use client";

import React, { useCallback, useEffect, useRef } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "crimson";
  tilt?: boolean;
  className?: string;
}

/**
 * Dual-layer zero-re-render magnetic spotlight surface:
 * (a) 1px border beam glow following cursor
 * (b) Internal radial obsidian spotlight
 * (c) Top-edge specular hairline highlight
 * (d) Optional subtle GPU 3D micro-tilt (max 3deg) on desktop hover
 */
export function SpotlightCard({
  children,
  variant = "default",
  tilt = true,
  className = "",
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const canTiltRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canTiltRef.current = fine && !reduced;
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (node) {
        const rect = node.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        node.style.setProperty("--mx", `${x}px`);
        node.style.setProperty("--my", `${y}px`);

        if (tilt && canTiltRef.current && rect.width > 0 && rect.height > 0) {
          const px = x / rect.width - 0.5;
          const py = y / rect.height - 0.5;
          // Max 3 deg micro-tilt
          node.style.setProperty("--tilt-x", `${(-py * 5.2).toFixed(2)}deg`);
          node.style.setProperty("--tilt-y", `${(px * 5.2).toFixed(2)}deg`);
        }
      }
      onPointerMove?.(e);
    },
    [onPointerMove, tilt]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (node && tilt) {
        node.style.setProperty("--tilt-x", "0deg");
        node.style.setProperty("--tilt-y", "0deg");
      }
      onPointerLeave?.(e);
    },
    [onPointerLeave, tilt]
  );

  const styleVars =
    variant === "crimson"
      ? ({
          "--spotlight-color": "rgba(220, 38, 38, 0.125)",
          "--spotlight-border": "rgba(220, 38, 38, 0.65)",
        } as React.CSSProperties)
      : ({
          "--spotlight-color": "rgba(191, 195, 202, 0.075)",
          "--spotlight-border": "rgba(255, 255, 255, 0.3)",
        } as React.CSSProperties);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ ...styleVars, ...rest.style }}
      className={`spotlight-card ${
        variant === "crimson" ? "spotlight-crimson" : ""
      } ${className}`}
      {...rest}
    >
      <span aria-hidden="true" className="spotlight-top-specular" />
      {children}
    </div>
  );
}
