"use client";

import { SpotlightCard } from "@/components/spotlight-card";
import type { SkillCategory } from "@/data/skills";

export function SkillGrid({ skills }: { skills: SkillCategory[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {skills.map((cat) => (
        <SpotlightCard key={cat.category} className="p-5">
          <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-text-tertiary">
            {cat.category}
          </h3>
          <ul className="flex flex-wrap gap-1.5">
            {cat.items.map((item) => (
              <li
                key={item}
                className="rounded-md border border-border bg-bg-elevated px-2.5 py-0.5 text-[12px] text-text-secondary"
              >
                {item}
              </li>
            ))}
          </ul>
        </SpotlightCard>
      ))}
    </div>
  );
}
