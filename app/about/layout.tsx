import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Rayan Al‑Otaibi — a product designer and software engineer based in Riyadh, Saudi Arabia.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
