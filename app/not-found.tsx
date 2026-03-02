import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section>
      <div className="mx-auto max-w-sm text-center">
        <span className="gradient-text font-display text-6xl font-bold">404</span>
        <h1 className="mt-3 font-display text-lg font-bold text-text-primary">Page not found</h1>
        <p className="mt-1 text-[14px] text-text-secondary">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-5">
          <Button href="/">Go home</Button>
        </div>
      </div>
    </Section>
  );
}
