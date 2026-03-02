"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-bg/60 backdrop-blur-xl backdrop-saturate-150">
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6"
        aria-label="Main navigation"
      >
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Home">
          <img src="/images/ra-logo.png" alt="RA" className="h-8 w-8 rounded-lg" />
          <span className="hidden font-display text-[14px] font-semibold tracking-tight text-text-primary sm:inline">
            Rayan Al&#8209;Otaibi
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                  active ? "text-text-primary bg-bg-elevated" : "text-text-tertiary hover:text-text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="ml-1.5 h-4 w-px bg-border" aria-hidden="true" />
          <Link
            href="/contact"
            className="gradient-btn ml-2 rounded-lg px-4 py-1.5 text-[13px] font-medium"
          >
            Get in touch
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-text-secondary transition-colors hover:text-text-primary"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              {open ? (
                <><line x1="3" y1="3" x2="13" y2="13" /><line x1="13" y1="3" x2="3" y2="13" /></>
              ) : (
                <><line x1="2" y1="4.5" x2="14" y2="4.5" /><line x1="2" y1="8" x2="14" y2="8" /><line x1="2" y1="11.5" x2="14" y2="11.5" /></>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border/40 bg-bg/90 px-6 pb-4 pt-2 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                    pathname === link.href ? "bg-bg-elevated text-text-primary" : "text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-1">
              <Link href="/contact" onClick={() => setOpen(false)} className="gradient-btn block rounded-lg px-3 py-2 text-center text-[13px] font-medium">
                Get in touch
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
