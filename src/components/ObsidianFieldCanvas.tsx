"use client";

import React, { useEffect, useRef } from "react";
import { useVfx } from "./VfxContext";

interface GridNode {
  x: number;
  y: number;
  col: number;
  row: number;
}

interface TapRipple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  maxRadius: number;
}

/**
 * Interactive devicePixelRatio-aware dot-matrix canvas backdrop:
 * - Desktop fine pointer: proximity brightness elevation + silver/crimson telemetry links + reticle.
 * - Mobile & Desktop taps/clicks: expanding crimson/silver shockwave ripples (passive listener).
 * - Mobile ambient: calm low-CPU pulse wave.
 * - Respects user VFX: OFF toggle cleanly by rendering a crisp static grid.
 */
export function ObsidianFieldCanvas() {
  const { vfxEnabled } = useVfx();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let spacing = 38;
    let nodes: GridNode[] = [];
    const ripples: TapRipple[] = [];
    let rafId = 0;
    let running = vfxEnabled;
    const pointer = { x: -9999, y: -9999, active: false };

    const rebuildGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      spacing = width < 768 ? 44 : 40;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = ((width % spacing) - spacing) / 2;
      const offsetY = ((height % spacing) - spacing) / 2;

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          nodes.push({
            x: offsetX + c * spacing,
            y: offsetY + r * spacing,
            col: c,
            row: r,
          });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const n of nodes) {
        const isMajor = n.col % 4 === 0 && n.row % 4 === 0;
        if (isMajor) {
          ctx.strokeStyle = "rgba(191, 195, 202, 0.11)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x - 3.5, n.y);
          ctx.lineTo(n.x + 3.5, n.y);
          ctx.moveTo(n.x, n.y - 3.5);
          ctx.lineTo(n.x, n.y + 3.5);
          ctx.stroke();
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
          ctx.fillRect(n.x - 0.75, n.y - 0.75, 1.5, 1.5);
        }
      }
    };

    const renderFrame = (time: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      const t = time * 0.0012;
      const linkRadius = 136;
      const linkRadiusSq = linkRadius * linkRadius;
      const nearNodes: Array<{ x: number; y: number; factor: number }> = [];

      // Advance tap ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 4.2;
        rp.alpha = Math.max(0, 1 - rp.radius / rp.maxRadius);
        if (rp.alpha <= 0.01) {
          ripples.splice(i, 1);
        }
      }

      for (const n of nodes) {
        const isMajor = n.col % 4 === 0 && n.row % 4 === 0;
        let alpha = isMajor ? 0.115 : 0.055;
        let radius = isMajor ? 1.55 : 0.92;
        let crimsonMix = 0;

        // Ambient diagonal pulse wave (always gentle on mobile, idle on desktop)
        if (isCoarsePointer || !pointer.active) {
          const wave = Math.sin(t * 1.55 - (n.col * 0.24 + n.row * 0.2));
          if (wave > 0.68) {
            const w = (wave - 0.68) / 0.32;
            alpha += w * 0.12;
            crimsonMix = isMajor ? w * 0.78 : w * 0.22;
          }
        }

        // Expanding tap ripple illumination (both mobile & desktop)
        for (const rp of ripples) {
          const dx = n.x - rp.x;
          const dy = n.y - rp.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const ringDiff = Math.abs(d - rp.radius);
          if (ringDiff < 34) {
            const boost = (1 - ringDiff / 34) * rp.alpha;
            alpha = Math.min(0.88, alpha + boost * 0.62);
            radius += boost * 1.25;
            crimsonMix = Math.max(crimsonMix, boost * 0.92);
          }
        }

        if (!isCoarsePointer && pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkRadiusSq) {
            const factor = 1 - Math.sqrt(distSq) / linkRadius;
            alpha = Math.min(0.85, alpha + factor * 0.58);
            radius += factor * 1.2;
            crimsonMix = Math.max(crimsonMix, factor > 0.5 ? (factor - 0.5) / 0.5 : 0);
            nearNodes.push({ x: n.x, y: n.y, factor });
          }
        }

        if (isMajor) {
          ctx.strokeStyle =
            crimsonMix > 0.18
              ? `rgba(220, 38, 38, ${Math.min(0.8, alpha + 0.1)})`
              : `rgba(191, 195, 202, ${alpha})`;
          ctx.lineWidth = 1;
          const arm = crimsonMix > 0.18 ? 4.8 : 3.2;
          ctx.beginPath();
          ctx.moveTo(n.x - arm, n.y);
          ctx.lineTo(n.x + arm, n.y);
          ctx.moveTo(n.x, n.y - arm);
          ctx.lineTo(n.x, n.y + arm);
          ctx.stroke();
        } else {
          ctx.fillStyle =
            crimsonMix > 0.25
              ? `rgba(220, 38, 38, ${alpha})`
              : `rgba(191, 195, 202, ${alpha})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw crisp expanding ripple rings
      for (const rp of ripples) {
        ctx.strokeStyle = `rgba(220, 38, 38, ${rp.alpha * 0.34})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(191, 195, 202, ${rp.alpha * 0.16})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, Math.max(0, rp.radius - 10), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Desktop proximity links + reticle
      if (nearNodes.length > 0 && pointer.active) {
        const cap = Math.min(nearNodes.length, 16);
        for (let i = 0; i < cap; i++) {
          const a = nearNodes[i];
          ctx.strokeStyle =
            a.factor > 0.55
              ? `rgba(220, 38, 38, ${a.factor * 0.34})`
              : `rgba(191, 195, 202, ${a.factor * 0.18})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(a.x, a.y);
          ctx.stroke();
        }

        ctx.strokeStyle = "rgba(220, 38, 38, 0.28)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!vfxEnabled) return;
      if (ripples.length > 4) ripples.shift();
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.9,
        maxRadius: isCoarsePointer ? 185 : 220,
      });
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(rafId);
      } else if (vfxEnabled) {
        running = true;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rebuildGrid();

    if (!vfxEnabled) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    window.addEventListener("resize", rebuildGrid);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", rebuildGrid);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [vfxEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
}
