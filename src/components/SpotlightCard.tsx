"use client";

import React, { useCallback, useRef } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "crimson";
  className?: string;
}

/**
 * Obsidian bento surface with pointer-tracking radial glow and 1px hairline border.
 * Updates CSS custom properties directly on the DOM node to avoid React re-renders.
 */
export function SpotlightCard({
  children,
  variant = "default",
  className = "",
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const node = ref.current;
      if (node) {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        node.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      }
      onMouseMove?.(e);
    },
    [onMouseMove]
  );

  const styleVars =
    variant === "crimson"
      ? ({
          "--spotlight-color": "rgba(220, 38, 38, 0.13)",
          "--spotlight-border": "rgba(220, 38, 38, 0.62)",
        } as React.CSSProperties)
      : ({
          "--spotlight-color": "rgba(255, 255, 255, 0.065)",
          "--spotlight-border": "rgba(255, 255, 255, 0.28)",
        } as React.CSSProperties);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{ ...styleVars, ...rest.style }}
      className={`spotlight-card ${
        variant === "crimson" ? "spotlight-crimson" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
