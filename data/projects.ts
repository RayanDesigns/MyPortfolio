export interface ProjectProcess {
  title: string;
  body: string;
  images?: { src: string; alt: string; caption?: string }[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  outcome: string;
  thumbnail: string;
  featured: boolean;
  overview: {
    type: string;
    context: string;
    role: string;
    team: string;
    timeframe: string;
    tools: string[];
  };
  problem: string;
  outcomeDetail: string;
  process: ProjectProcess[];
  reflection: string;
}

export const projects: Project[] = [
  {
    slug: "maab-platform",
    title: "Maab — AI-Powered Quran Learning",
    description:
      "Interactive digital platform simplifying Quranic verse understanding via AI-powered flashcards and gamified learning experiences.",
    tags: ["UX Design", "AI/ML", "EdTech", "Gamification"],
    outcome: "AI-driven flashcards · gamified retention",
    thumbnail: "/images/projects/maab-thumb.png",
    featured: true,
    overview: {
      type: "Digital learning platform",
      context:
        "Traditional Quran study methods lack interactivity and personalization. The Maab platform set out to make verse understanding more engaging through AI-powered flashcards and game mechanics.",
      role: "UX Designer",
      team: "Cross-functional product team",
      timeframe: "2025",
      tools: ["Figma", "AI/ML APIs", "Prototyping"],
    },
    problem:
      "Learners struggle with retention and context when studying Quranic verses using traditional methods. There was no interactive, personalized tool that adapted to individual learning pace and understanding level.",
    outcomeDetail:
      "Delivered an interactive platform that uses AI to generate contextual flashcards, track learning progress, and adapt difficulty. Gamification elements increased daily engagement and verse retention rates.",
    process: [
      {
        title: "Discovery & Research",
        body: "Conducted user interviews with Quran students and teachers to understand pain points in traditional study methods. Mapped learning journeys and identified where technology could augment — not replace — the human experience.",
        images: [
          {
            src: "/images/projects/maab-research.jpg",
            alt: "User research findings and learning journey map",
            caption: "Key insight: learners wanted context and connections between verses, not just memorization.",
          },
        ],
      },
      {
        title: "Information Architecture & Flows",
        body: "Designed the core learning flow: verse selection → AI-generated flashcard → spaced repetition review → progress tracking. Structured gamification layers (streaks, mastery badges) to drive retention without trivializing the content.",
      },
      {
        title: "UI Design & Prototyping",
        body: "Created a clean, respectful visual language appropriate for religious content while keeping the interface modern and engaging. Designed card interactions, progress dashboards, and the AI explanation overlay.",
        images: [
          {
            src: "/images/projects/maab-ui.jpg",
            alt: "Maab platform key screens",
            caption: "Flashcard interface with AI-generated explanations and spaced repetition scheduling.",
          },
        ],
      },
      {
        title: "Usability Testing",
        body: "Tested prototypes with target users, iterating on the flashcard interaction model and the balance between gamification and content reverence. Refined the AI explanation tone to be educational without being oversimplified.",
      },
    ],
    reflection:
      "Designing for religious content taught me that tone and respect are design variables just as important as usability. The AI component required careful calibration — helpful without overstepping.",
  },
  {
    slug: "sabala-website",
    title: "Sabala — University Endowments Platform",
    description:
      "Transforming the university endowments (Awqaf) landscape in Saudi Arabia through a modern digital experience.",
    tags: ["UX Design", "Web Platform", "Civic Tech"],
    outcome: "Modernized endowment management",
    thumbnail: "/images/projects/sabala-thumb.png",
    featured: true,
    overview: {
      type: "Web platform",
      context:
        "Saudi university endowments (Awqaf) needed a digital transformation to improve transparency, donor engagement, and fund management.",
      role: "UX Designer",
      team: "Product design team",
      timeframe: "2025",
      tools: ["Figma", "User Research", "Prototyping"],
    },
    problem:
      "Existing endowment processes were opaque and paper-heavy. Donors lacked visibility into how their contributions were used, and university administrators had no unified platform for managing multiple endowment funds.",
    outcomeDetail:
      "Designed a transparent, donor-facing platform with real-time fund tracking, impact reporting, and streamlined administrative workflows for endowment management.",
    process: [
      {
        title: "Discovery & Stakeholder Research",
        body: "Interviewed university administrators, donors, and beneficiaries to map the endowment lifecycle. Identified key pain points: lack of transparency, slow reporting, and fragmented communication channels.",
        images: [
          {
            src: "/images/projects/sabala-research.jpg",
            alt: "Stakeholder mapping and pain point analysis",
            caption: "Three distinct user groups with overlapping but different needs around transparency and control.",
          },
        ],
      },
      {
        title: "Information Architecture",
        body: "Structured the platform around three core pillars: donor dashboard (contributions, impact), admin portal (fund management, reporting), and public transparency page (aggregate impact data).",
      },
      {
        title: "UI Design",
        body: "Designed a trustworthy, institutional visual language that balanced authority with approachability. Real-time fund tracking and impact metrics were surfaced prominently to build donor confidence.",
        images: [
          {
            src: "/images/projects/sabala-ui.jpg",
            alt: "Sabala platform donor dashboard and impact reporting",
            caption: "Donor dashboard showing real-time fund allocation and impact metrics.",
          },
        ],
      },
      {
        title: "Testing & Iteration",
        body: "Validated designs with both donors and administrators. Key iteration: simplified the donation flow from 5 steps to 3, and added a visual impact timeline that donors cited as the most compelling feature.",
      },
    ],
    reflection:
      "This project reinforced that 'trust' in digital products is built through transparency of information, not just visual polish. Showing donors exactly where their money goes changed the entire relationship dynamic.",
  },
  {
    slug: "resumind",
    title: "Resumind — AI Resume Optimizer",
    description:
      "AI-powered tool that helps job seekers optimize their resumes for specific job descriptions, improving application success rates.",
    tags: ["UX Design", "AI/ML", "SaaS", "Career Tech"],
    outcome: "AI-powered resume optimization",
    thumbnail: "/images/projects/resumind-thumb.png",
    featured: true,
    overview: {
      type: "SaaS web application",
      context:
        "Job seekers struggle to tailor resumes for each application. Resumind uses AI to analyze job descriptions and suggest targeted resume improvements.",
      role: "UX Designer",
      team: "Product team",
      timeframe: "2025",
      tools: ["Figma", "AI/ML", "Prototyping"],
    },
    problem:
      "Applicants send the same generic resume to every job, resulting in low response rates. Manually tailoring a resume for each position is time-consuming and most people don't know what ATS systems look for.",
    outcomeDetail:
      "Designed an intuitive flow where users paste a job description, upload their resume, and receive actionable, section-by-section optimization suggestions powered by AI analysis.",
    process: [
      {
        title: "User Research",
        body: "Interviewed recent graduates and mid-career job seekers to understand their application process. Found that 80% never customized their resume per application, primarily due to time constraints and uncertainty about what to change.",
        images: [
          {
            src: "/images/projects/resumind-research.jpg",
            alt: "User interview synthesis",
            caption: "Most users knew they should tailor resumes but didn't know how or where to start.",
          },
        ],
      },
      {
        title: "Flow Design",
        body: "Designed a 3-step core flow: upload resume → paste job description → receive AI suggestions. Each suggestion is categorized (keywords, experience framing, skills gap) with one-click apply actions.",
      },
      {
        title: "Interface Design",
        body: "Created a split-screen interface showing the original resume alongside AI suggestions. Color-coded recommendation cards (add, modify, remove) make it scannable. Added a match score that updates in real-time as users apply suggestions.",
        images: [
          {
            src: "/images/projects/resumind-ui.jpg",
            alt: "Resumind optimization interface",
            caption: "Split-screen view with real-time match score and categorized AI suggestions.",
          },
        ],
      },
      {
        title: "Validation",
        body: "Tested with 12 job seekers. Iterated on the suggestion confidence levels (adding 'high/medium/low impact' labels) after users felt overwhelmed by the initial suggestion volume.",
      },
    ],
    reflection:
      "Designing AI-assisted tools requires careful calibration of autonomy vs. control. Users wanted AI help but not AI takeover — the split-screen 'suggestion' model struck the right balance.",
  },
  {
    slug: "desert-suspension",
    title: "Desert Suspension — Workshop Booking App",
    description:
      "Full appointment-booking mobile app for an automotive suspension workshop. End-to-end design from concept to MVP.",
    tags: ["Product Design", "Mobile App", "Automotive"],
    outcome: "Concept to MVP in 3 months",
    thumbnail: "/images/projects/desert-thumb.png",
    featured: true,
    overview: {
      type: "Mobile application",
      context:
        "Desert Suspension, a specialized automotive workshop in Saudi Arabia, relied on phone calls and WhatsApp for appointment scheduling — leading to missed bookings, double-bookings, and no visibility into daily capacity.",
      role: "Product Designer",
      team: "Contract engagement — solo designer with workshop owner",
      timeframe: "Jun 2025 – Sep 2025 (3 months)",
      tools: ["Figma", "Prototyping", "User Research"],
    },
    problem:
      "The workshop had no digital booking system. Customers called or messaged on WhatsApp to book, leading to scheduling conflicts, long wait times, and lost business. The owner had no way to manage daily capacity or track upcoming appointments.",
    outcomeDetail:
      "Delivered a full MVP-ready mobile app design with appointment booking, service selection, real-time availability, and a workshop admin dashboard. The streamlined booking flow reduced scheduling friction from multiple back-and-forth messages to a 3-tap process.",
    process: [
      {
        title: "Discovery & Research",
        body: "Spent time at the workshop observing the booking process firsthand. Interviewed the owner, mechanics, and regular customers to understand pain points. Mapped the existing workflow — from first customer contact to completed service.",
        images: [
          {
            src: "/images/projects/desert-research.jpg",
            alt: "Workshop observation and user journey mapping",
            caption: "The average booking required 4+ WhatsApp messages and often resulted in scheduling conflicts.",
          },
        ],
      },
      {
        title: "Information Architecture & Flows",
        body: "Designed two parallel experiences: the customer-facing booking app (browse services → select time → confirm) and the workshop admin view (daily calendar, capacity management, customer history). Kept flows minimal to match the technical comfort level of both users.",
      },
      {
        title: "UI Design & Prototyping",
        body: "Created a clean, automotive-themed interface that feels professional yet approachable. The booking flow is 3 steps: pick service → choose date/time from available slots → confirm. Admin dashboard shows the day's appointments at a glance with status indicators.",
        images: [
          {
            src: "/images/projects/desert-ui.jpg",
            alt: "Desert Suspension app key screens",
            caption: "Customer booking flow and workshop admin calendar view.",
          },
        ],
      },
      {
        title: "Validation & Handoff",
        body: "Tested the prototype with regular customers and the workshop team. Simplified the service selection after users found the initial category-based approach confusing — switched to a flat list with icons and estimated duration. Delivered dev-ready specs for MVP.",
      },
    ],
    reflection:
      "Designing for a small business taught me the importance of simplicity over sophistication. The users aren't tech-savvy — every extra step is a potential drop-off. The best feature was the one we removed.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
