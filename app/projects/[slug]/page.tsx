import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects, getProjectBySlug } from "@/data/projects";
import { CaseStudyContent } from "./content";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const meta = [
    { label: "Type", value: project.overview.type },
    { label: "Role", value: project.overview.role },
    { label: "Team", value: project.overview.team },
    { label: "Timeline", value: project.overview.timeframe },
    { label: "Tools", value: project.overview.tools.join(", ") },
  ];

  return (
    <article>
      <div className="mx-auto max-w-6xl px-6 pt-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-text-tertiary">
          <Link href="/work" className="transition-colors hover:text-text-primary">Work</Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-text-secondary">{project.title}</span>
        </nav>
      </div>

      <header className="mx-auto max-w-6xl px-6 pb-10 pt-8">
        <div className="max-w-2xl">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="accent">{tag}</Badge>
            ))}
          </div>
          <h1 className="font-display text-[clamp(1.5rem,4vw,2.5rem)] font-bold leading-[1.1] tracking-tight text-text-primary">
            {project.title}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
            {project.description}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6">
        <div className="relative aspect-[2.2/1] overflow-hidden rounded-xl border border-border bg-bg-card">
          <div className="absolute inset-0 bg-gradient-to-br from-text-primary/[0.02] via-transparent to-text-primary/[0.01]" />
          <div className="flex h-full items-center justify-center text-text-tertiary/15">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <dl className="grid gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-text-tertiary">{item.label}</dt>
              <dd className="mt-0.5 text-[13px] text-text-primary">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <hr className="mx-auto max-w-6xl border-border/40" />

      <CaseStudyContent project={project} />

      <div className="mx-auto max-w-6xl px-6 py-10">
        <Button href="/work" variant="secondary">&larr; Back to all work</Button>
      </div>
    </article>
  );
}
