"use client";

import React, { useId } from "react";

interface BakicodeLogoProps {
  variant?: "mark" | "lockup";
  size?: number;
  showSubtag?: boolean;
  className?: string;
}

export function BakicodeLogo({
  variant = "lockup",
  size = 36,
  showSubtag = true,
  className = "",
}: BakicodeLogoProps) {
  const uid = useId().replace(/:/g, "");
  const bgGradId = `bk-bg-${uid}`;
  const rimGradId = `bk-rim-${uid}`;
  const metalGradId = `bk-metal-${uid}`;
  const crimsonGradId = `bk-crimson-${uid}`;

  const shieldMark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Bakicode Shield Emblem"
      className="shrink-0 select-none"
    >
      <defs>
        <linearGradient id={bgGradId} x1="32" y1="3" x2="32" y2="61" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16161B" />
          <stop offset="55%" stopColor="#0A0A0C" />
          <stop offset="100%" stopColor="#050506" />
        </linearGradient>
        <linearGradient id={rimGradId} x1="32" y1="3" x2="32" y2="61" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BFC3CA" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#3F3F46" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#DC2626" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={metalGradId} x1="21" y1="17" x2="43" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F4F4F5" />
          <stop offset="100%" stopColor="#BFC3CA" />
        </linearGradient>
        <linearGradient id={crimsonGradId} x1="21" y1="30" x2="41" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#DC2626" />
        </linearGradient>
      </defs>

      <path
        d="M32 3L55 11.5V33.5L44.5 49.5L32 61L19.5 49.5L9 33.5V11.5L32 3Z"
        fill={`url(#${bgGradId})`}
        stroke={`url(#${rimGradId})`}
        strokeWidth="1.75"
        strokeLinejoin="miter"
      />
      <path
        d="M32 7.5L51 14.5V32.5L41.5 46.8L32 55.8L22.5 46.8L13 32.5V14.5L32 7.5Z"
        stroke="#FFFFFF"
        strokeOpacity="0.09"
        strokeWidth="1"
      />
      <path
        d="M13 14.5L32 7.5L51 14.5"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeLinecap="square"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21 17H37L41.5 21.5V26L38 29.5L43 34.5V41L38 46H21V17ZM26.5 21.5V27.5H34.5L36 26V23L34.5 21.5H26.5ZM26.5 32.5V41.5H35.5L37.5 39.5V34.5L35.5 32.5H26.5Z"
        fill={`url(#${metalGradId})`}
      />
      <path d="M21 28.6H34.2L35.8 30L34.2 31.4H21V28.6Z" fill={`url(#${crimsonGradId})`} />
      <path d="M23.2 47.6L32 56L40.8 47.6H38L32 53.3L26 47.6H23.2Z" fill={`url(#${crimsonGradId})`} />
    </svg>
  );

  if (variant === "mark") {
    return <span className={`inline-flex items-center ${className}`}>{shieldMark}</span>;
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {shieldMark}
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span className="font-bold tracking-[0.14em] text-[15px] text-[#F5F5F7]">
            BAKI<span className="text-[#BFC3CA]">CODE</span>
          </span>
          <span className="inline-block h-1.5 w-1.5 bg-[#DC2626]" aria-hidden="true" />
        </div>
        {showSubtag && (
          <div className="mt-1 flex items-center gap-1.5">
            <span className="h-[1.5px] w-3 bg-[#DC2626]" aria-hidden="true" />
            <span className="font-mono text-[9.5px] tracking-[0.22em] text-[#8E8E93] uppercase">
              MADOEZVN LAB
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
