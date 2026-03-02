"use client";

import { Section, SectionHeader } from "@/components/section";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/spotlight-card";
import { FadeUp } from "@/components/motion";
import { siteConfig } from "@/data/site";

export default function ContactPage() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <FadeUp>
            <SectionHeader
              label="Contact"
              title="Let's talk"
              description="Whether you have a role, a project, or just want to say hello — I'd love to hear from you."
            />
          </FadeUp>
          <FadeUp delay={0.05}>
            <dl className="space-y-4 text-[13px]">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Email</dt>
                <dd className="mt-0.5">
                  <a href={`mailto:${siteConfig.email}`} className="text-text-primary transition-colors hover:text-text-secondary">{siteConfig.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Elsewhere</dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  <Button href={siteConfig.linkedin} variant="secondary" size="sm" external>LinkedIn</Button>
                  <Button href={siteConfig.github} variant="secondary" size="sm" external>GitHub</Button>
                  <Button href={siteConfig.cvUrl} variant="secondary" size="sm" external>CV</Button>
                </dd>
              </div>
            </dl>
          </FadeUp>
        </div>
        <FadeUp delay={0.1}>
          <SpotlightCard className="p-5 sm:p-6">
            <ContactForm />
          </SpotlightCard>
        </FadeUp>
      </div>
    </Section>
  );
}
