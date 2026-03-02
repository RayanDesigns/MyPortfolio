import type { TimelineEntry } from "@/data/timeline";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="space-y-0">
      {entries.map((entry, i) => (
        <div
          key={i}
          className="grid gap-1 border-b border-border/40 py-5 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[140px_1fr] sm:gap-6"
        >
          <div className="flex items-baseline gap-2 sm:flex-col sm:gap-1">
            <span className="text-[13px] font-medium tabular-nums text-text-tertiary">
              {entry.year}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary/50">
              {entry.type}
            </span>
          </div>
          <div>
            <h3 className="font-display text-[14px] font-semibold text-text-primary">
              {entry.title}
            </h3>
            <p className="text-[13px] text-text-secondary">{entry.subtitle}</p>
            {entry.description && (
              <p className="mt-1 text-[13px] leading-relaxed text-text-tertiary">
                {entry.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
