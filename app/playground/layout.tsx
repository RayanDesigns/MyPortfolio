import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Experiments, side projects, and explorations by Rayan Al‑Otaibi — from AI demos to typography studies.",
};

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return children;
}
