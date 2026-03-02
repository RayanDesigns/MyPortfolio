"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/spotlight-card";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className=""
    >
      <SpotlightCard className="h-full transition-colors duration-300">
        <div className="relative overflow-hidden bg-bg-elevated aspect-[16/10]">
          {project.thumbnail && project.thumbnail !== "" ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              className="h-full w-full object-contain"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-text-primary/[0.02] via-transparent to-text-primary/[0.01]" />
              <div className="flex h-full items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-text-tertiary/20">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="M21 15l-5-5L5 21" />
                </svg>
              </div>
            </>
          )}
        </div>

        <div className="group flex flex-col justify-center p-5">
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <h3 className="font-display text-[15px] font-semibold leading-snug text-text-primary">
            {project.title}
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary line-clamp-2">
            {project.description}
          </p>
          {project.outcome && (
            <p className="mt-3 text-[12px] font-medium">
              <span className="gradient-text">{project.outcome}</span>
            </p>
          )}
          <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-text-tertiary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
            View Soon
          </span>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
