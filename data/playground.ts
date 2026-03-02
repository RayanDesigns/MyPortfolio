export interface PlaygroundItem {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
  image?: string;
}

export const playgroundItems: PlaygroundItem[] = [
  {
    title: "AI-Powered Flashcard System",
    description:
      "Exploring how AI can generate contextual learning flashcards that adapt to individual understanding levels. Part of the Maab platform research.",
    tags: ["AI/ML", "EdTech", "UX Exploration"],
    link: "#",
    linkLabel: "View concept",
  },
  {
    title: "Arabic Typography in Digital Products",
    description:
      "An exploration of pairing modern Arabic display typefaces with Latin counterparts for bilingual interfaces and RTL-first design patterns.",
    tags: ["Typography", "RTL Design", "Figma"],
    link: "#",
    linkLabel: "View in Figma",
  },
  {
    title: "QR-Based Attendance System",
    description:
      "A Java program with QR code scanning for event sign-in and automated attendance export to Excel. Built during my time at Ulom R&D.",
    tags: ["Java", "QR Code", "Automation"],
    link: "https://github.com/rayanalotaibi",
    linkLabel: "View on GitHub",
  },
  {
    title: "Design System Tokens Explorer",
    description:
      "A mini tool for visualizing and testing design token scales — spacing, typography, and color — before committing to a full system.",
    tags: ["Design Systems", "Tooling", "Figma"],
    link: "#",
    linkLabel: "View prototype",
  },
  {
    title: "Usability Heuristic Checklist",
    description:
      "A structured checklist tool based on Nielsen's heuristics, customized for Arabic-language digital products and RTL interfaces.",
    tags: ["UX Auditing", "Accessibility", "Research"],
    link: "#",
    linkLabel: "View tool",
  },
];
