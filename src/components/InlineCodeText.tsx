import React from "react";

/** Renders backtick-wrapped segments as crisp inline monospace pills. */
export function InlineCodeText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={idx}
              className="rounded border border-white/[0.08] bg-white/[0.05] px-1.5 py-[1px] font-mono text-[0.86em] text-[#f5f5f7]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
