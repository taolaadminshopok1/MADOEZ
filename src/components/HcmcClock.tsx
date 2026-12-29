"use client";

import React, { useEffect, useState } from "react";

/**
 * Hydration-safe live local clock for Ho Chi Minh City (UTC+7 / ICT).
 * Renders blank on SSR to avoid hydration mismatches, then ticks every 30s.
 */
export function HcmcClock({ className = "" }: { className?: string }) {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const fmt = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Ho_Chi_Minh",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setTimeStr(`${formatted} ICT`);
      } catch {
        setTimeStr("UTC+7");
      }
    };

    fmt();
    const id = window.setInterval(fmt, 30_000);
    return () => window.clearInterval(id);
  }, []);

  if (!timeStr) {
    return <span className={`tabular-nums ${className}`}>HCMC • UTC+7</span>;
  }

  return (
    <span className={`inline-flex items-center gap-1.5 tabular-nums ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/90" aria-hidden="true" />
      <span>{timeStr} · HCMC</span>
    </span>
  );
}
