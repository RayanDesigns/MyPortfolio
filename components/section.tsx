interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
  gradient?: boolean;
}

export function Section({
  id,
  children,
  className = "",
  narrow,
  gradient,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 ${gradient ? "section-gradient" : ""} ${className}`}
    >
      <div className={`mx-auto px-6 ${narrow ? "max-w-3xl" : "max-w-6xl"}`}>
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  center?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  center,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${center ? "mx-auto max-w-xl text-center" : "max-w-xl"}`}>
      {label && (
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-text-tertiary">
          {label}
        </p>
      )}
      <h2 className="font-display text-2xl font-bold text-text-primary sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
