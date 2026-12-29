"use client";

import React from "react";

const MARQUEE_ITEMS = [
  "RUST #![NO_STD]",
  "JAVA 21",
  "PACKETEVENTS 2.X",
  "WINDIVERT",
  "TAURI V2",
  "NEXT.JS 15",
  "TYPESCRIPT",
  "THREE.JS",
  "WINDOWS DPAPI",
  "PYTHON DISCORD.PY",
  "SEPAY / VIETQR",
  "VOXELDDA RAYTRACING",
  "AES-GCM TOTP 2FA",
  "ASYNC BCRYPT",
  "GITHUB ACTIONS CI/CD",
] as const;

/**
 * Quiet monochrome seamless infinite marquee with left/right fade masks
 * (MotionSites layout-and-ui.md). Pauses cleanly on hover & stops under reduced motion.
 */
export function TechMarquee() {
  const row = MARQUEE_ITEMS;

  return (
    <div
      aria-label="Core technology index"
      className="marquee-wrap relative mx-auto max-w-6xl overflow-hidden py-5"
    >
      <div className="marquee-track flex w-max items-center gap-8">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-8"
          >
            {row.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex shrink-0 items-center gap-8 font-mono text-[10.5px] tracking-[0.2em] text-[#BFC3CA]/45 transition-colors hover:text-[#F5F5F7]"
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[#DC2626]/65" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
