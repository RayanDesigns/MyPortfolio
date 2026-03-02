"use client";

import { FadeUp } from "@/components/motion";
import type { Project } from "@/data/projects";

export function CaseStudyContent({ project }: { project: Project }) {
  return (
    <>
      {/* Context / Problem / Outcome */}
      <div className="mx-auto max-w-3xl space-y-12 px-6 py-12">
        <FadeUp>
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-tertiary">
              Context
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">
              {project.overview.context}
            </p>
          </div>
        </FadeUp>

        <FadeUp>
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-tertiary">
              The Problem
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">
              {project.problem}
            </p>
          </div>
        </FadeUp>

        <FadeUp>
          <div className="rounded-xl border border-border bg-bg-elevated p-5">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-tertiary">
              The Outcome
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">
              {project.outcomeDetail}
            </p>
            <p className="mt-3 font-display text-[15px] font-semibold">
              <span className="gradient-text">{project.outcome}</span>
            </p>
          </div>
        </FadeUp>
      </div>

      {/* Process */}
      <div className="border-t border-border/40">
        {project.process.map((step, i) => (
          <section
            key={i}
            className={i % 2 !== 0 ? "section-gradient" : ""}
          >
            <div className="mx-auto max-w-3xl px-6 py-12">
              <FadeUp>
                <div className="mb-3 flex items-center gap-3">
                  <span className="gradient-text font-mono text-[12px] font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-lg font-bold text-text-primary">
                    {step.title}
                  </h2>
                </div>
                <p className="text-[15px] leading-[1.7] text-text-secondary">
                  {step.body}
                </p>

                {step.images && step.images.length > 0 && (
                  <div className="mt-8 space-y-5">
                    {step.images.map((img, j) => (
                      <figure key={j}>
                        <div className="relative overflow-hidden rounded-lg border border-border bg-bg-card">
                          <div className="absolute inset-0 bg-gradient-to-br from-text-primary/[0.02] to-transparent" />
                          <div className="flex aspect-[16/9] items-center justify-center text-text-tertiary/15">
                            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                              <rect x="3" y="3" width="18" height="18" rx="2" />
                              <circle cx="8.5" cy="8.5" r="1.5" />
                              <path d="M21 15l-5-5L5 21" />
                            </svg>
                          </div>
                        </div>
                        {img.caption && (
                          <figcaption className="mt-2 text-[12px] leading-relaxed text-text-tertiary">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
              </FadeUp>
            </div>
          </section>
        ))}
      </div>

      {/* Reflection */}
      <section className="section-gradient-alt border-t border-border/40">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <FadeUp>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-tertiary">
              Reflection
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">
              {project.reflection}
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
