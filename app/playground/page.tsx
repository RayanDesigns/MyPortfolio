"use client";

import { Section, SectionHeader } from "@/components/section";
import { PlaygroundCard } from "@/components/playground-card";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";
import { playgroundItems } from "@/data/playground";

export default function PlaygroundPage() {
  return (
    <Section>
      <FadeUp>
        <SectionHeader
          label="Playground"
          title="Experiments & side projects"
          description="Not everything needs a case study. This is where I explore ideas, learn new tools, and build for fun."
        />
      </FadeUp>

      <div className="relative">
        {/* Blurred content */}
        <div className="pointer-events-none select-none blur-[6px]">
          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {playgroundItems.map((item) => (
              <StaggerItem key={item.title}>
                <PlaygroundCard item={item} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Overlay label */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-xl border border-border bg-bg-card/80 px-8 py-5 text-center shadow-2xl backdrop-blur-sm">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 text-text-tertiary">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
            <p className="font-display text-lg font-semibold text-text-primary">Coming Soon</p>
            <p className="mt-1 text-[13px] text-text-secondary">Experiments & side projects for the future.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
