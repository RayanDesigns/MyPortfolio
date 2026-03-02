import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rayan Al‑Otaibi — open to product design, UX, and front-end engineering opportunities.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
