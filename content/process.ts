import { ProcessContent } from "@/types/content";

export const processContent: ProcessContent = {
  hero: {
    eyebrow: "Our Methodology",
    title: "A battle-tested process designed for clarity and speed",
    subtitle:
      "We've eliminated traditional agency fluff in favor of an iterative, transparent 5-stage framework that guarantees momentum and alignment.",
  },
  steps: [
    {
      step: "Phase 01",
      number: "01",
      title: "Discovery & Strategy",
      description:
        "We dive deep into your business model, competitive landscape, target user personas, and technical constraints to establish a bulletproof strategic foundation.",
      deliverables: [
        "Executive alignment workshop",
        "Competitive heuristic audit",
        "Information architecture & product roadmap",
        "Project success metrics & timeline lock",
      ],
      duration: "Week 1",
    },
    {
      step: "Phase 02",
      number: "02",
      title: "UX Architecture & Wireframing",
      description:
        "We map out user flows, navigation hierarchies, and low-fidelity structural wireframes, validating key workflows before touching visual styling.",
      deliverables: [
        "Comprehensive user journey maps",
        "Low-fidelity interactive wireframes",
        "Information hierarchy validation",
        "Client review & direction approval",
      ],
      duration: "Weeks 2-3",
    },
    {
      step: "Phase 03",
      number: "03",
      title: "Visual Design & System Craft",
      description:
        "We transform approved wireframes into stunning, high-fidelity UI designs. Every component, typography choice, and color variable is crafted with mathematical precision.",
      deliverables: [
        "Full high-fidelity Figma screens (desktop & mobile)",
        "Micro-interaction & animation prototypes",
        "Design token library (colors, typography, spacing)",
        "Design system component guidelines",
      ],
      duration: "Weeks 3-5",
    },
    {
      step: "Phase 04",
      number: "04",
      title: "Frontend Prototyping & Code Translation",
      description:
        "Our design engineers translate Figma components into pixel-perfect React / Next.js / Tailwind code with accessible markup and fluid animations.",
      deliverables: [
        "Production-ready Next.js / Tailwind code repository",
        "Interactive component library / Storybook",
        "Responsive cross-browser verification",
        "Performance & Core Web Vitals optimization",
      ],
      duration: "Weeks 5-7",
    },
    {
      step: "Phase 05",
      number: "05",
      title: "Handoff, Launch & Post-Launch Support",
      description:
        "We assist your engineering team with final asset integration, conduct pre-launch design audits, and remain on call to ensure a flawless public launch.",
      deliverables: [
        "Comprehensive developer handoff documentation",
        "All SVG/Vector/3D assets exported and categorized",
        "Pre-launch QA design inspection report",
        "30-day post-launch design support guarantee",
      ],
      duration: "Week 8+",
    },
  ],
  cta: {
    title: "Ready to experience a modern design partnership?",
    subtitle: "Let's plan your first sprint together and bring your product vision to life.",
    buttonText: "Schedule Discovery Call",
  },
};
