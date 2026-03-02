"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  reverse?: boolean;
}

export function Marquee({
  children,
  className,
  speed = 30,
  reverse = false,
}: MarqueeProps) {
  return (
    <div className={cn("marquee-container overflow-hidden", className)}>
      <div
        className="marquee-track flex w-max gap-8"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
