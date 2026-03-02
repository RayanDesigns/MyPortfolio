export interface TimelineEntry {
  year: string;
  title: string;
  subtitle: string;
  description?: string;
  type: "education" | "work" | "freelance";
}

export const timeline: TimelineEntry[] = [
  {
    year: "Feb 2026 – Present",
    title: "Product Designer",
    subtitle: "بسيطة للبيانات العقارية",
    description:
      "Leading end-to-end product design across core property journeys. Setting design standards through clear principles, a consistent design system, and usability/accessibility best practices.",
    type: "work",
  },
  {
    year: "Jun 2025 – Present",
    title: "Co-Founder & Team Lead",
    subtitle: "Devs",
    description:
      '"Towards a Generation Leading Technology." Building a community-driven initiative empowering the next generation of tech leaders.',
    type: "work",
  },
  {
    year: "Aug 2025 – Feb 2026",
    title: "UX/UI Designer",
    subtitle: "Bites | بايتس",
    description:
      "Designed end-to-end product experiences, translating requirements into user journeys, task flows, and high-fidelity UI screens. Applied usability and accessibility best practices aligned with the design system.",
    type: "work",
  },
  {
    year: "Jun 2025 – Sep 2025",
    title: "Product Designer",
    subtitle: "Desert Suspension",
    description:
      "Designed a full appointment-booking mobile app system for automotive workshops. Led end-to-end process from concept to MVP.",
    type: "freelance",
  },
  {
    year: "Jul 2024 – Aug 2024",
    title: "Software Developer",
    subtitle: "Ulom for Research and Development",
    description:
      "Developed an attendee management program in Java with QR code scanning for sign-in and automated attendance export to Excel.",
    type: "work",
  },
  {
    year: "2022 – 2027",
    title: "B.Sc. Computer Software Engineering",
    subtitle: "King Saud University, Riyadh",
    description:
      "Specializing in product design with coursework in HCI, software architecture, and AI.",
    type: "education",
  },
];
