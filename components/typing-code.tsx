"use client";

import { useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface CodeLine {
  indent?: number;
  tokens: { text: string; color: string }[];
}

const lines: CodeLine[] = [
  { tokens: [{ text: "const", color: "text-violet-400" }, { text: " rayan", color: "text-sky-300" }, { text: " = {", color: "text-text-tertiary" }] },
  { indent: 1, tokens: [{ text: "role", color: "text-cyan-300" }, { text: ": ", color: "text-text-tertiary" }, { text: '"Product Designer"', color: "text-amber-300" }, { text: ",", color: "text-text-tertiary" }] },
  { indent: 1, tokens: [{ text: "focus", color: "text-cyan-300" }, { text: ": ", color: "text-text-tertiary" }, { text: '"AI in UX"', color: "text-amber-300" }, { text: ",", color: "text-text-tertiary" }] },
  { indent: 1, tokens: [{ text: "tools", color: "text-cyan-300" }, { text: ": ", color: "text-text-tertiary" }, { text: '"Figma → Code → Ship"', color: "text-emerald-300" }, { text: ",", color: "text-text-tertiary" }] },
  { indent: 1, tokens: [{ text: "location", color: "text-cyan-300" }, { text: ": ", color: "text-text-tertiary" }, { text: '"Riyadh, SA"', color: "text-emerald-300" }, { text: ",", color: "text-text-tertiary" }] },
  { tokens: [{ text: "}", color: "text-text-tertiary" }] },
];

export function TypingCode() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleLines(i);
      if (i >= lines.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <div ref={ref} className="space-y-2 font-mono text-[13px] leading-relaxed">
      {lines.map((line, i) => (
        <div
          key={i}
          className="transition-all duration-300"
          style={{
            opacity: i < visibleLines ? 1 : 0,
            transform: i < visibleLines ? "translateX(0)" : "translateX(-4px)",
            paddingLeft: line.indent ? `${line.indent * 16}px` : undefined,
          }}
        >
          {line.tokens.map((token, j) => (
            <span key={j} className={token.color}>{token.text}</span>
          ))}
        </div>
      ))}

      <div
        className="border-t border-border/30 pt-2 transition-all duration-500"
        style={{
          opacity: visibleLines >= lines.length ? 1 : 0,
          transform: visibleLines >= lines.length ? "translateY(0)" : "translateY(4px)",
        }}
      >
        <span className="text-violet-400">status</span>
        <span className="text-text-tertiary">: </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="text-emerald-300">open_to_opportunities</span>
        </span>
      </div>
    </div>
  );
}
