"use client";

import React, { useEffect, useRef } from "react";

interface GridNode {
  x: number;
  y: number;
  col: number;
  row: number;
}

/**
 * Lightweight devicePixelRatio-aware interactive telemetry dot-matrix canvas.
 * - Desktop fine pointer: proximity brightness elevation + silver/crimson links + subtle reticle.
 * - Touch / mobile: calm low-CPU ambient pulse wave.
 * - Respects prefers-reduced-motion and pauses when the document tab is hidden.
 */
export function ObsidianFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let spacing = 38;
    let nodes: GridNode[] = [];
    let rafId = 0;
    let running = true;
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
          ctx.strokeStyle = "rgba(191, 195, 202, 0.12)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x - 3.5, n.y);
          ctx.lineTo(n.x + 3.5, n.y);
          ctx.moveTo(n.x, n.y - 3.5);
          ctx.lineTo(n.x, n.y + 3.5);
          ctx.stroke();
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.065)";
          ctx.fillRect(n.x - 0.75, n.y - 0.75, 1.5, 1.5);
        }
      }
    };

    const renderFrame = (time: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      const t = time * 0.0011;
      const linkRadius = 132;
      const linkRadiusSq = linkRadius * linkRadius;
      const nearNodes: Array<{ x: number; y: number; factor: number }> = [];

      for (const n of nodes) {
        const isMajor = n.col % 4 === 0 && n.row % 4 === 0;

        // Calm ambient pulse wave for mobile/idle state
        let alpha = isMajor ? 0.11 : 0.055;
        let radius = isMajor ? 1.5 : 0.9;
        let crimsonMix = 0;

        if (isCoarsePointer || !pointer.active) {
          const wave = Math.sin(t * 1.4 - (n.col * 0.24 + n.row * 0.2));
          if (wave > 0.72) {
            const w = (wave - 0.72) / 0.28;
            alpha += w * 0.09;
            crimsonMix = isMajor ? w * 0.65 : 0;
          }
        }

        if (!isCoarsePointer && pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkRadiusSq) {
            const factor = 1 - Math.sqrt(distSq) / linkRadius;
            alpha = Math.min(0.82, alpha + factor * 0.56);
            radius += factor * 1.15;
            crimsonMix = Math.max(crimsonMix, factor > 0.52 ? (factor - 0.52) / 0.48 : 0);
            nearNodes.push({ x: n.x, y: n.y, factor });
          }
        }

        if (isMajor) {
          ctx.strokeStyle =
            crimsonMix > 0.18
              ? `rgba(220, 38, 38, ${Math.min(0.75, alpha + 0.1)})`
              : `rgba(191, 195, 202, ${alpha})`;
          ctx.lineWidth = 1;
          const arm = crimsonMix > 0.18 ? 4.5 : 3.2;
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

      // Draw subtle telemetry connections around desktop cursor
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

        // Faint precision reticle ring
        ctx.strokeStyle = "rgba(220, 38, 38, 0.26)";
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

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(rafId);
      } else if (!prefersReduced) {
        running = true;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rebuildGrid();

    if (prefersReduced) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    window.addEventListener("resize", rebuildGrid);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", rebuildGrid);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
