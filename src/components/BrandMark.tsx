import React from "react";

interface BrandMarkProps {
  className?: string;
}

/** Minimalist geometric B / Shield-V monogram emblem */
export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill="#0B0B0E"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
      />
      {/* Tactical outer shield contour */}
      <path
        d="M18 5.5L28.5 9.8V17.4C28.5 23.9 24 28.4 18 30.6C12 28.4 7.5 23.9 7.5 17.4V9.8L18 5.5Z"
        stroke="#F5F5F7"
        strokeOpacity="0.92"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      {/* Angular B geometry */}
      <path
        d="M13.5 12.2H18.9C20.9 12.2 22.1 13.3 22.1 14.8C22.1 16.05 21.3 16.85 20.1 17.15C21.6 17.45 22.7 18.45 22.7 20C22.7 21.85 21.2 23 18.95 23H13.5V12.2Z"
        stroke="#F5F5F7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M13.5 17.15H19.4" stroke="#F5F5F7" strokeWidth="1.25" />
      {/* Crimson Shield-V accent chevron */}
      <path
        d="M13.2 25.8L18 28.5L22.8 25.8"
        stroke="#E11D48"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
