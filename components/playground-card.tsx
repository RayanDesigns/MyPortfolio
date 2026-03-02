"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/spotlight-card";
import type { PlaygroundItem } from "@/data/playground";

export function PlaygroundCard({ item }: { item: PlaygroundItem }) {
  const Wrapper = item.link ? "a" : "div";
  const linkProps = item.link
    ? { href: item.link, target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2, ease: "easeOut" }}>
      <Wrapper {...linkProps} className="block h-full">
        <SpotlightCard className="flex h-full flex-col p-5">
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="accent">{tag}</Badge>
            ))}
          </div>
          <h3 className="group font-display text-[14px] font-semibold text-text-primary transition-colors duration-150 hover:text-text-primary">
            {item.title}
          </h3>
          <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-text-secondary">
            {item.description}
          </p>
          {item.linkLabel && (
            <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-text-tertiary transition-colors hover:text-text-primary">
              {item.linkLabel}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 group-hover:translate-x-0.5">
                <path d="M7 17L17 7" /><path d="M7 7h10v10" />
              </svg>
            </span>
          )}
        </SpotlightCard>
      </Wrapper>
    </motion.div>
  );
}
