export interface SkillCategory {
  category: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "Design",
    items: [
      "UX/UI Design",
      "Design Thinking",
      "User Research",
      "Wireframing",
      "Prototyping",
      "High-Fidelity Mockups",
      "Usability Testing",
      "UX Auditing",
      "Information Architecture",
      "Design Systems",
      "Product Design",
      "Benchmarking",
    ],
  },
  {
    category: "Development",
    items: [
      "Front-End Development",
      "Java",
      "Python",
      "Agile Methodologies",
      "SDLC",
      "Requirement Analysis",
      "Digital Product Development",
    ],
  },
  {
    category: "Tools",
    items: [
      "Figma",
    ],
  },
  {
    category: "Soft Skills",
    items: [
      "Communication",
      "Teamwork",
      "Problem Analysis",
    ],
  },
];
