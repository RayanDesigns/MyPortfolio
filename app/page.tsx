"use client";

import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectCard } from "@/components/project-card";
import { Aurora } from "@/components/aurora";
import { SpotlightCard } from "@/components/spotlight-card";
import { AnimatedCounter } from "@/components/animated-counter";
import { Marquee } from "@/components/marquee";
import { TypingCode } from "@/components/typing-code";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";
import { TiltCard } from "@/components/tilt-card";
import { getFeaturedProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";

const pillars = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
    title: "Product & UX Design",
    body: "End-to-end design from user research and wireframing through high-fidelity UI and usability testing.",
    color: "rgba(212, 212, 216, 0.05)",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    title: "Software Engineering",
    body: "Front-end development with Java, Python, and modern web technologies. Solid engineering fundamentals.",
    color: "rgba(212, 212, 216, 0.05)",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    title: "Design Systems",
    body: "Building consistent design languages with tokens, component libraries, and accessibility standards.",
    color: "rgba(161, 161, 170, 0.04)",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
    title: "AI in UX",
    body: "Exploring how AI can enhance user experiences — from smart content to adaptive interfaces.",
    color: "rgba(161, 161, 170, 0.04)",
  },
];

const metrics = [
  { value: 4, suffix: "+", label: "UX projects shipped" },
  { value: 4, suffix: "", label: "Companies worked with" },
  { value: 2027, suffix: "", label: "Graduating" },
];

const sectors = [
  "Real Estate Tech",
  "EdTech",
  "AI in UX",
  "Civic Tech",
  "Career Tech",
  "Design Systems",
  "Automotive",
  "Mobile Apps",
  "SaaS Products",
];

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="noise relative overflow-hidden py-14 md:py-20">
        <Aurora />
        <div className="grid-pattern absolute inset-0" />

        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 lg:grid lg:grid-cols-2 lg:gap-10">
          {/* Code mockup — shows on top for mobile, right side on desktop */}
          <FadeUp className="mx-auto w-full max-w-sm lg:order-2 lg:mx-0 lg:max-w-none lg:pt-1">
            <TiltCard className="relative" tiltMax={14} scale={1.02}>
              <div className="absolute -inset-8 rounded-2xl bg-text-primary/[0.02] blur-3xl transition-opacity duration-300" />
              <div className="relative overflow-hidden rounded-xl border border-border bg-bg-card shadow-2xl shadow-black/20 transition-[border-color,box-shadow] duration-300 hover:border-border/80 hover:shadow-[0_8px_40px_-12px_rgba(212,212,216,0.1)]">
                <div className="flex items-center gap-1.5 border-b border-border/50 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
                  <span className="ml-3 font-mono text-[11px] text-text-tertiary">
                    rayan.config.ts
                  </span>
                </div>
                <div className="p-5">
                  <TypingCode />
                </div>
              </div>
            </TiltCard>
          </FadeUp>

          <div className="lg:order-1">
            <FadeUp>
              <div className="mb-4 flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[12px] font-medium text-text-secondary">
                  Open to opportunities — Graduating 2027
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.05}>
              <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-[1.08] tracking-tight">
                <span className="text-text-primary">Turning real needs</span>
                <br />
                <span className="text-text-primary">into intuitive</span>
                <br />
                <span className="gradient-text">digital products.</span>
              </h1>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-text-secondary">
                I&apos;m Rayan — a product designer and software engineer in
                Riyadh. I turn user needs into functional, intuitive solutions
                with clean design and solid engineering.
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button href="#work" size="lg">
                  View selected work
                </Button>
                <Button href={siteConfig.cvUrl} variant="secondary" size="lg" external>
                  Download CV
                </Button>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="mt-5 flex flex-wrap gap-1.5">
                <Badge className="border-pink-500/20 bg-pink-500/[0.07] text-pink-400">Figma</Badge>
                <Badge className="border-sky-500/20 bg-sky-500/[0.07] text-sky-400">UX Design</Badge>
                <Badge className="border-amber-500/20 bg-amber-500/[0.07] text-amber-400">Product Design</Badge>
                <Badge className="border-violet-500/20 bg-violet-500/[0.07] text-violet-400">AI in UX</Badge>
                <Badge className="border-emerald-500/20 bg-emerald-500/[0.07] text-emerald-400">Front-End Dev</Badge>
              </div>
            </FadeUp>
          </div>

        </div>
      </section>

      {/* ── Metrics ──────────────────────────────────────────────────── */}
      <section className="border-y border-border/50 bg-bg-secondary/30">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-8 px-6 py-10">
          {metrics.map((m) => (
            <FadeUp key={m.label} className="text-center min-w-[100px]">
              <span className="gradient-text font-display text-3xl font-bold sm:text-4xl">
                <AnimatedCounter value={m.value} suffix={m.suffix} />
              </span>
              <p className="mt-0.5 text-[12px] text-text-tertiary">{m.label}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── Pillars ──────────────────────────────────────────────────── */}
      <Section gradient>
        <FadeUp>
          <SectionHeader
            label="What I do"
            title="Design and build, end to end"
            description="I bring together product thinking, user-centric design, and engineering to ship real products."
          />
        </FadeUp>

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <StaggerItem key={p.title}>
              <SpotlightCard className="h-full" spotlightColor={p.color}>
                <div className="p-5">
                  <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-text-primary/5 text-text-secondary">
                    {p.icon}
                  </span>
                  <h3 className="font-display text-[14px] font-semibold text-text-primary">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">
                    {p.body}
                  </p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* ── Selected Work ────────────────────────────────────────────── */}
      <Section id="work">
        <FadeUp>
          <SectionHeader
            label="Selected Work"
            title="Projects I'm proud of"
            description="Each project tells a story — from understanding users to shipping real products."
          />
        </FadeUp>

        <StaggerContainer className="grid gap-5 md:grid-cols-2">
          {featured.map((project, i) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} featured={i === 0} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp className="mt-10 text-center">
          <Button href="/work" variant="secondary">
            See all work
          </Button>
        </FadeUp>
      </Section>

      {/* ── Trust marquee ────────────────────────────────────────────── */}
      <section className="border-y border-border/40 bg-bg-secondary/20 py-10">
        <FadeUp>
          <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.15em] text-text-tertiary">
            Experience across
          </p>
        </FadeUp>
        <Marquee speed={35}>
          {sectors.map((s) => (
            <span
              key={s}
              className="whitespace-nowrap rounded-full border border-border/60 bg-bg-elevated px-4 py-1.5 text-[13px] font-medium text-text-secondary"
            >
              {s}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ── Now ──────────────────────────────────────────────────────── */}
      <Section>
        <FadeUp className="mx-auto max-w-lg text-center">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-text-tertiary">
            Right now
          </p>
          <h2 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
            What I&apos;m focused on
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">
            Leading product design at بسيطة للبيانات العقارية, co-founding Devs
            to empower the next generation of tech leaders, and finishing my
            senior year at King Saud University. Actively exploring how AI can
            enhance everyday user experiences.
          </p>
          <div className="mt-5">
            <Button href="/contact">Let&apos;s connect</Button>
          </div>
        </FadeUp>
      </Section>
    </>
  );
}
