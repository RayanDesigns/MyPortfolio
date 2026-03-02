import Link from "next/link";
import { siteConfig, navLinks } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/50 bg-bg-secondary/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <img src="/images/ra-logo.png" alt="RA" className="h-7 w-7 rounded-md" />
            <span className="font-display text-[13px] font-semibold text-text-primary">
              {siteConfig.name}
            </span>
          </div>
          <p className="mt-2.5 text-[13px] leading-relaxed text-text-tertiary">
            Product designer &amp; software engineer
            <br />
            based in Riyadh, Saudi Arabia.
          </p>
        </div>

        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
            Navigation
          </span>
          <ul className="mt-3 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] text-text-secondary transition-colors duration-150 hover:text-text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
            Connect
          </span>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="text-[13px] text-text-secondary transition-colors duration-150 hover:text-text-primary">
                LinkedIn
              </Link>
            </li>
            <li>
              <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-[13px] text-text-secondary transition-colors duration-150 hover:text-text-primary">
                GitHub
              </Link>
            </li>
            <li>
              <Link href={`mailto:${siteConfig.email}`} className="text-[13px] text-text-secondary transition-colors duration-150 hover:text-text-primary">
                {siteConfig.email}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/30">
        <p className="mx-auto max-w-6xl px-6 py-5 text-[12px] text-text-tertiary">
          &copy; {year} {siteConfig.name}. Built with Next.js &amp; Tailwind.
        </p>
      </div>
    </footer>
  );
}
