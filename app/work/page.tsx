"use client";

import { Section, SectionHeader } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";
import { projects } from "@/data/projects";

export default function WorkPage() {
  return (
    <Section>
      <FadeUp>
        <SectionHeader
          label="Work"
          title="Selected projects"
          description="Each project includes a full case study — from problem and process to outcome and reflection."
        />
      </FadeUp>
      <StaggerContainer className="grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <StaggerItem key={project.slug}>
            <ProjectCard project={project} featured={i === 0} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
