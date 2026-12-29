"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { useVfx } from "./VfxContext";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "crimson";
  tilt?: boolean;
  beam?: boolean;
  className?: string;
}

/**
 * Dual-layer zero-re-render magnetic spotlight surface:
 * - 1px border beam glow following cursor (--mx / --my)
 * - Optional continuous rotating crimson/silver 1px perimeter laser beam (`beam={true}`)
 * - Internal radial obsidian spotlight + top-edge specular hairline highlight
 * - Optional subtle GPU 3D micro-tilt (max 3deg) on desktop hover
 */
export function SpotlightCard({
  children,
  variant = "default",
  tilt = true,
  beam = false,
  className = "",
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const { vfxEnabled } = useVfx();
  const ref = useRef<HTMLDivElement>(null);
  const canTiltRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    canTiltRef.current = fine && vfxEnabled;
    if (!vfxEnabled && ref.current) {
      ref.current.style.setProperty("--tilt-x", "0deg");
      ref.current.style.setProperty("--tilt-y", "0deg");
    }
  }, [vfxEnabled]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (node && vfxEnabled) {
        const rect = node.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        node.style.setProperty("--mx", `${x}px`);
        node.style.setProperty("--my", `${y}px`);

        if (tilt && canTiltRef.current && rect.width > 0 && rect.height > 0) {
          const px = x / rect.width - 0.5;
          const py = y / rect.height - 0.5;
          node.style.setProperty("--tilt-x", `${(-py * 5.2).toFixed(2)}deg`);
          node.style.setProperty("--tilt-y", `${(px * 5.2).toFixed(2)}deg`);
        }
      }
      onPointerMove?.(e);
    },
    [onPointerMove, tilt, vfxEnabled]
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
      {beam && <span aria-hidden="true" className="flagship-beam-ring" />}
      <span aria-hidden="true" className="spotlight-top-specular" />
      {children}
    </div>
  );
}
