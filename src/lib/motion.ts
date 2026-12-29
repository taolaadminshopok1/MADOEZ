import type { Transition, Variants } from "framer-motion";

export const EASE_OBSIDIAN: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 28,
};

export const SPRING_TAB: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 32,
};

/**
 * Outer container reveal (zero clipPath on observed element so IntersectionObserver
 * always detects geometry cleanly in Chromium/Safari/Firefox).
 */
export const sectionFadeReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OBSIDIAN,
    },
  },
};

/**
 * Masked clip-path reveal meant for INNER child elements inside an unclipped
 * whileInView wrapper so IntersectionObserver never sees a 0x0 clipped box.
 */
export const maskedHeaderReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    clipPath: "inset(0 0 100% 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.54,
      ease: EASE_OBSIDIAN,
    },
  },
};

export const bentoStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const bentoTile: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.48,
      ease: EASE_OBSIDIAN,
    },
  },
};

/** Safe clipboard write helper with textarea fallback for older contexts. */
export async function copyText(value: string): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }

  try {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
