"use client";

import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/timeline";
import { SkillGrid } from "@/components/skill-grid";
import { SpotlightCard } from "@/components/spotlight-card";
import { Aurora } from "@/components/aurora";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion";
import { timeline } from "@/data/timeline";
import { skills } from "@/data/skills";
import { siteConfig } from "@/data/site";

export default function AboutPage() {
  return (
    <>
      {/* ── Bio ──────────────────────────────────────────────────────── */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          <FadeUp>
            <div className="relative aspect-[3/4.5] overflow-hidden rounded-xl border border-border bg-bg-card">
              <img
                src="/images/rayan-photo.png"
                alt="Rayan AlOtaibi"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </FadeUp>

          <div>
            <FadeUp>
              <SectionHeader label="About" title="A bit about me" />
            </FadeUp>
            <FadeUp delay={0.05}>
              <div className="space-y-3 text-[15px] leading-[1.7] text-text-secondary">
                <p>
                  I&apos;m Rayan AlOtaibi — a software engineering student at
                  King Saud University specializing in product design. I&apos;m
                  passionate about creating user-centric digital products through
                  strong UX thinking, systems understanding, and prototyping.
                </p>
                <p>
                  I&apos;m skilled in turning real user needs into functional,
                  intuitive solutions with clean design and solid engineering
                  fundamentals. My work spans real estate tech, EdTech, AI-powered
                  tools, and civic platforms — always grounded in research and
                  focused on outcomes.
                </p>
                <p>
                  Currently, I&apos;m leading product design at بسيطة للبيانات
                  العقارية, where I set design standards through clear principles
                  and a consistent design system. I also co-founded Devs — a
                  community initiative working towards a generation leading
                  technology.
                </p>
                <p>
                  I speak Arabic natively and English fluently. Graduating
                  2027, actively seeking product design and software
                  engineering opportunities.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={siteConfig.cvUrl} variant="secondary" external>Download CV</Button>
                <Button href="/contact" variant="ghost">Get in touch</Button>
              </div>
            </FadeUp>
          </div>
        </div>
      </Section>

      {/* ── How I work ───────────────────────────────────────────────── */}
      <section className="noise relative overflow-hidden border-y border-border/40">
        <Aurora className="opacity-30" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <FadeUp>
            <SectionHeader label="How I work" title="My approach" />
          </FadeUp>
          <StaggerContainer className="grid gap-4 sm:grid-cols-3">
            {[
              { num: "01", title: "Research first", body: "Before opening Figma, I invest time understanding users, business context, and constraints. Good research prevents expensive redesigns later." },
              { num: "02", title: "Design & build together", body: "I prototype in both Figma and code. Moving fluidly between design and engineering means fewer hand-off surprises and faster iteration." },
              { num: "03", title: "Ship, measure, learn", body: "I advocate for small, shippable increments. Post-launch, I track the metrics that matter and use data to inform the next iteration." },
            ].map((item) => (
              <StaggerItem key={item.num}>
                <SpotlightCard className="h-full p-5">
                  <span className="gradient-text font-mono text-[12px] font-bold">{item.num}</span>
                  <h3 className="mt-2 font-display text-[14px] font-semibold text-text-primary">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">{item.body}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Timeline ─────────────────────────────────────────────────── */}
      <Section>
        <FadeUp><SectionHeader label="Experience" title="My journey so far" /></FadeUp>
        <FadeUp delay={0.05}><div className="max-w-2xl"><Timeline entries={timeline} /></div></FadeUp>
      </Section>

      {/* ── Skills ───────────────────────────────────────────────────── */}
      <section className="section-gradient-alt border-t border-border/40">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <FadeUp><SectionHeader label="Skills" title="What I bring to the table" /></FadeUp>
          <FadeUp delay={0.05}><SkillGrid skills={skills} /></FadeUp>
        </div>
      </section>
    </>
  );
}
