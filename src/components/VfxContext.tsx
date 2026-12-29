"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const VFX_STORAGE_KEY = "bakicode-vfx";

export const SECTION_HUD_MAP: Record<string, string> = {
  overview: "// 01 · OVERVIEW",
  projects: "// 02 · PROJECTS",
  architecture: "// 03 · ARCHITECTURE",
  timeline: "// 04 · TIMELINE",
  contact: "// 05 · CONTACT",
};

export interface TransitionPayload {
  id: number;
  targetId: string;
  label: string;
}

interface VfxContextValue {
  vfxEnabled: boolean;
  setVfxEnabled: (next: boolean) => void;
  toggleVfx: () => void;
  bootRunId: number;
  replayBoot: () => void;
  transition: TransitionPayload | null;
  phase: "idle" | "closing" | "hold" | "opening";
  triggerTransition: (targetId: string, hudLabel?: string) => void;
  registerScroller: (fn: (targetId: string, immediate?: boolean) => void) => void;
}

const VfxContext = createContext<VfxContextValue | null>(null);

export function VfxProvider({ children }: { children: React.ReactNode }) {
  // Always default to true for both desktop and mobile unless explicitly turned OFF by user.
  const [vfxEnabled, setVfxEnabledState] = useState<boolean>(true);
  const [bootRunId, setBootRunId] = useState<number>(0);
  const [transition, setTransition] = useState<TransitionPayload | null>(null);
  const [phase, setPhase] = useState<"idle" | "closing" | "hold" | "opening">("idle");

  const scrollerRef = useRef<((targetId: string, immediate?: boolean) => void) | null>(null);
  const timersRef = useRef<number[]>([]);
  const seqRef = useRef(0);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VFX_STORAGE_KEY);
      if (saved === "off") {
        setVfxEnabledState(false);
        document.documentElement.dataset.vfx = "off";
      } else {
        document.documentElement.dataset.vfx = "on";
      }
    } catch {
      document.documentElement.dataset.vfx = "on";
    }
    return () => clearTimers();
  }, []);

  const setVfxEnabled = useCallback((next: boolean) => {
    setVfxEnabledState(next);
    document.documentElement.dataset.vfx = next ? "on" : "off";
    try {
      window.localStorage.setItem(VFX_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleVfx = useCallback(() => {
    setVfxEnabled(!vfxEnabled);
  }, [setVfxEnabled, vfxEnabled]);

  const replayBoot = useCallback(() => {
    setBootRunId((prev) => prev + 1);
  }, []);

  const registerScroller = useCallback(
    (fn: (targetId: string, immediate?: boolean) => void) => {
      scrollerRef.current = fn;
    },
    []
  );

  const scrollFallback = (targetId: string, immediate?: boolean) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (scrollerRef.current) {
      scrollerRef.current(targetId, immediate);
    } else {
      el.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
    }
  };

  const triggerTransition = useCallback(
    (targetId: string, hudLabel?: string) => {
      if (!vfxEnabled) {
        scrollFallback(targetId, false);
        return;
      }

      clearTimers();
      seqRef.current += 1;
      const label = hudLabel ?? SECTION_HUD_MAP[targetId] ?? `// ${targetId.toUpperCase()}`;
      setTransition({ id: seqRef.current, targetId, label });
      setPhase("closing");

      // Total ~0.74s: close (240ms) -> instant jump behind shutter + hold (160ms) -> open (340ms)
      const tJump = window.setTimeout(() => {
        scrollFallback(targetId, true);
        setPhase("hold");
      }, 240);

      const tOpen = window.setTimeout(() => {
        setPhase("opening");
      }, 400);

      const tDone = window.setTimeout(() => {
        setPhase("idle");
        setTransition(null);
      }, 760);

      timersRef.current = [tJump, tOpen, tDone];
    },
    [vfxEnabled]
  );

  return (
    <VfxContext.Provider
      value={{
        vfxEnabled,
        setVfxEnabled,
        toggleVfx,
        bootRunId,
        replayBoot,
        transition,
        phase,
        triggerTransition,
        registerScroller,
      }}
    >
      {children}
    </VfxContext.Provider>
  );
}

export function useVfx() {
  const ctx = useContext(VfxContext);
  if (!ctx) {
    throw new Error("useVfx must be used within VfxProvider");
  }
  return ctx;
}
