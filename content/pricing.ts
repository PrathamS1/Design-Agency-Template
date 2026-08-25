export interface SprintPhase {
  phase: string;
  title: string;
}

export interface PricingTier {
  id: string;
  index: string;
  name: string;
  tagline: string;
  badge?: string;
  capacity?: string;
  price: string;
  period: string;
  velocity: string;
  description: string;
  tags: string[];
  deliverables: string[];
  timelineBreakdown: SprintPhase[];
  idealFor: string;
  ctaText: string;
  popular?: boolean;
}

export interface ScopeOption {
  id: string;
  title: string;
  category: string;
  weeks: number;
  price: number;
  description: string;
}

export interface SLAMatrixRow {
  feature: string;
  vanguard: string;
  traditional: string;
  freelancer: string;
}

export interface PricingFAQItem {
  question: string;
  answer: string;
}

export interface PricingContent {
  hero: {
    eyebrow: string;
    headline: string;
    italicHeadline: string;
    subtitle: string;
  };
  tiers: PricingTier[];
  scopeOptions: ScopeOption[];
  slaMatrix: SLAMatrixRow[];
  faqs: PricingFAQItem[];
}

export const pricingContent: PricingContent = {
  hero: {
    eyebrow: "Transparent Capital Allocation",
    headline: "Predictable Investment.",
    italicHeadline: "Zero Agency Overhead.",
    subtitle:
      "We operate on fixed sprint capital allocations and dedicated design engineering retainers. No billable hour bloat, no scope creep, and direct access to studio principals.",
  },
  tiers: [
    {
      id: "tactical-sprint",
      index: "01",
      name: "Tactical Architecture Sprint",
      tagline: "Rapid 0-to-1 Product & Design Foundation",
      badge: "Fixed Scope",
      capacity: "2 Sprints Available This Month",
      price: "$9,500",
      period: "per sprint",
      velocity: "2 – 3 Weeks",
      description:
        "High-velocity architectural sprint designed for 0-to-1 launches, core product pivots, or critical redesigns requiring senior precision.",
      tags: ["Figma Design Tokens", "Interactive Prototype", "Tailwind JSON Specs", "48h Revisions", "100% IP Transfer"],
      deliverables: [
        "Complete Design Token & Component System",
        "Up to 8 high-fidelity application/web views",
        "Interactive desktop & mobile prototypes",
        "Design tokens JSON & typography specs",
        "48-hour async revision iterations",
        "100% intellectual property ownership",
      ],
      timelineBreakdown: [
        { phase: "Week 01", title: "Information Architecture, Wireflows & Design Tokens" },
        { phase: "Week 02", title: "High-Fidelity Component States & Screen Layouts" },
        { phase: "Week 03", title: "Interactive Prototyping, Polish & Engineering Handoff" },
      ],
      idealFor: "Seed & Series A teams needing category-defining product UX on an aggressive timeline.",
      ctaText: "Book Tactical Sprint",
    },
    {
      id: "dedicated-retainer",
      index: "02",
      name: "Dedicated Studio Retainer",
      tagline: "Your Embedded Principal Product Design Partner",
      badge: "Most Selected",
      capacity: "1 Slot Open for Immediate Onboarding",
      price: "$16,500",
      period: "per month",
      velocity: "Continuous Velocity",
      popular: true,
      description:
        "Your dedicated senior product design arm. Continuous sprint delivery, weekly production drops, and direct frontend code handoff.",
      tags: ["Senior Principal Lead", "Weekly Figma Drops", "Next.js / TSX Handoff", "Direct Slack & Loom", "Pause / Cancel Anytime"],
      deliverables: [
        "100% Dedicated Principal Designer",
        "Continuous async sprint requests (1 active at a time)",
        "Direct Slack & Loom collaboration channel",
        "Weekly production Figma & Next.js handoffs",
        "Design system governance & token sync",
        "Pause or cancel anytime with 14-day notice",
      ],
      timelineBreakdown: [
        { phase: "Sprint 01", title: "Core Product Feature & UX Overhaul" },
        { phase: "Sprint 02", title: "Design System Scaling & Token Sync" },
        { phase: "Sprint 03", title: "Frontend Component PRs & Interactive Testing" },
        { phase: "Ongoing", title: "Continuous Feature Velocity & Launch Support" },
      ],
      idealFor: "High-growth tech companies replacing slow $40k/mo legacy agencies with senior execution.",
      ctaText: "Join Retainer Waitlist",
    },
    {
      id: "venture-transformation",
      index: "03",
      name: "Venture & Ecosystem Transformation",
      tagline: "Comprehensive Multi-Platform Design Architecture",
      badge: "Full Architecture",
      capacity: "Booking for Next Quarter",
      price: "$32,000+",
      period: "custom engagement",
      velocity: "6 – 10 Weeks",
      description:
        "Multi-discipline transformation across visual brand identity, cross-platform product UX, design tokens, and production frontend repository PRs.",
      tags: ["Brand Identity System", "Cross-Platform UX", "Production Next.js PRs", "Investor Collateral", "Executive Roadmapping"],
      deliverables: [
        "Category-defining brand identity & motion specs",
        "End-to-end multi-platform application design",
        "Full tokenized design system for engineering",
        "Production-ready Next.js / Tailwind code PRs",
        "Investor deck & launch marketing collateral",
        "Executive design strategy & principal roadmapping",
      ],
      timelineBreakdown: [
        { phase: "Weeks 1–2", title: "Brand Identity Architecture & Visual Language" },
        { phase: "Weeks 3–5", title: "Multi-Screen Web & Mobile Product Design" },
        { phase: "Weeks 6–8", title: "Design System Engineering & Next.js Integration" },
        { phase: "Weeks 9–10", title: "Final Validation, Production QA & Launch Assets" },
      ],
      idealFor: "Ecosystem protocols, enterprise tech brands, and heavily backed venture transformations.",
      ctaText: "Inquire Custom Scope",
    },
  ],
  scopeOptions: [
    {
      id: "brand",
      title: "Brand Architecture & Identity",
      category: "Identity",
      weeks: 1.5,
      price: 4500,
      description: "Visual identity, typography systems, color tokens, and vector mark asset package.",
    },
    {
      id: "app-ux",
      title: "Core Web App UX & Wireframes",
      category: "Product",
      weeks: 2.0,
      price: 6000,
      description: "User journey mapping, high-conversion information architecture, and core views.",
    },
    {
      id: "design-system",
      title: "Tokenized Figma Design System",
      category: "System",
      weeks: 1.5,
      price: 5000,
      description: "Auto-layout components, variant states, dark/light modes, and design token exports.",
    },
    {
      id: "prototype",
      title: "Interactive High-Fidelity Prototype",
      category: "Validation",
      weeks: 1.0,
      price: 3000,
      description: "Clickable motion prototypes for user testing and stakeholder/investor alignment.",
    },
    {
      id: "code-handoff",
      title: "Production Next.js & Tailwind Handoff",
      category: "Engineering",
      weeks: 2.0,
      price: 6500,
      description: "Clean, componentized TypeScript code directly integrated into your GitHub repo.",
    },
  ],
  slaMatrix: [
    {
      feature: "Senior Execution Team",
      vanguard: "100% Senior Principals Only",
      traditional: "Account manager + junior staff",
      freelancer: "Single freelancer, variable quality",
    },
    {
      feature: "Code & Engineering Handoff",
      vanguard: "Production Next.js / Tailwind TSX",
      traditional: "Static Figma or PDF guidelines",
      freelancer: "Design files only",
    },
    {
      feature: "Turnaround & Feedback Cadence",
      vanguard: "48-Hour Async Sprints (Slack/Loom)",
      traditional: "Weekly 2-hour formal meetings",
      freelancer: "Unpredictable communication",
    },
    {
      feature: "Project Milestone Visibility",
      vanguard: "Private Live Token Tracker Link",
      traditional: "Scattered emails & PDF decks",
      freelancer: "Informal chat messages",
    },
    {
      feature: "Pricing Model",
      vanguard: "Predictable Fixed Allocations",
      traditional: "Opaque hourly billing + overages",
      freelancer: "Hourly / prone to scope drift",
    },
    {
      feature: "IP & Asset Ownership",
      vanguard: "100% Full Transfer upon Delivery",
      traditional: "Licensing restrictions & retainers",
      freelancer: "Varies by contract",
    },
  ],
  faqs: [
    {
      question: "Why fixed sprint pricing instead of billable hourly rates?",
      answer:
        "Billable hourly models misalign incentives—penalizing efficiency and creating budget uncertainty. Fixed sprint capital allocations align our focus entirely on output, speed, and design precision. You know exactly what you will receive and precisely what it will cost.",
    },
    {
      question: "How does the dedicated monthly retainer pause/cancel policy work?",
      answer:
        "Our dedicated retainers are month-to-month with no long-term lock-in. If your product cycle slows down or engineering needs time to catch up, you can pause or cancel your retainer with a simple 14-day notice.",
    },
    {
      question: "What does the frontend code handoff include?",
      answer:
        "Unlike agencies that hand over unbuildable Figma files, Vanguard provides production-grade Next.js (App Router), TypeScript, and Tailwind CSS components. We structure components to drop directly into your engineering team's repository.",
    },
    {
      question: "How does the private client live tracker link work?",
      answer:
        "Every project receives a private tokenized link (e.g. /onboard/[token]). Your team can access milestone progress, review sprint deliverables, and track deadlines in real time without needing to manage another platform login.",
    },
  ],
};
