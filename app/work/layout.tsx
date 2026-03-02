import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected design and engineering projects by Rayan Al‑Otaibi — case studies in product design, UX research, and front-end development.",
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
