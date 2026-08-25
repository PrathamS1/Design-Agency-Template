import { HomeContent } from "@/types/content";

export const homeContent: HomeContent = {
  hero: {
    eyebrow: "Independent Digital Design Agency",
    headline: "We engineer digital interfaces that command market authority.",
    subheadline:
      "From zero-to-one product design to scalable enterprise brand architectures, we partner with visionary teams to turn complex technology into intuitive, high-converting digital realities.",
    primaryCta: "Start a Project",
    secondaryCta: "Explore Capabilities",
    metrics: [
      { value: "48+", label: "Global Products Launched" },
      { value: "$180M+", label: "Client Capital Raised" },
      { value: "99.4%", label: "On-Time Sprint Delivery" },
      { value: "14", label: "International Design Honors" },
    ],
  },
  marquee: {
    title: "Trusted by founders and product leaders across modern tech",
    clients: [
      "Aether Systems",
      "Kinetics AI",
      "Hyperion Cloud",
      "Synthesis Health",
      "Loom Protocol",
      "Prism Robotics",
      "Vektor Capital",
    ],
  },
  servicesTeaser: {
    eyebrow: "What We Deliver",
    title: "Full-spectrum digital craftsmanship",
    subtitle:
      "We replace bloated team overhead with agile, senior design precision across four core disciplines.",
    ctaText: "View all capabilities & pricing",
  },
  processTeaser: {
    eyebrow: "How We Partner",
    title: "A clear, predictable roadmap from day one",
    subtitle:
      "No mystery timelines or endless review loops. Every sprint produces tangible, production-ready deliverables.",
    ctaText: "Read our full 5-step methodology",
  },
  featuredWork: {
    eyebrow: "Featured Case Studies",
    title: "Proven impact across scale and complexity",
    subtitle:
      "A selection of recent design systems, web platforms, and mobile products built for high-growth tech ventures.",
    projects: [
      {
        id: "aether-cloud",
        title: "Aether Cloud Platform",
        client: "Aether Systems",
        category: "Product Design & Design System",
        description:
          "End-to-end UX overhaul and modular design system for an enterprise Kubernetes monitoring platform, cutting onboarding time by 42%.",
        results: "+42% user activation, 3.8x faster feature rollouts",
        tags: ["Design System", "Enterprise SaaS", "Web App"],
        imageBg: "from-blue-950 via-slate-900 to-indigo-950",
      },
      {
        id: "kinetics-ai",
        title: "Kinetics Neural Workspace",
        client: "Kinetics AI",
        category: "Web Experience & Motion",
        description:
          "High-conversion product marketing site and interactive model playground for a developer-first LLM orchestration engine.",
        results: "280% increase in developer signups in 60 days",
        tags: ["Web Architecture", "Brand Identity", "Figma to Next.js"],
        imageBg: "from-purple-950 via-slate-900 to-violet-950",
      },
      {
        id: "synthesis-health",
        title: "Synthesis Clinical Portal",
        client: "Synthesis Health",
        category: "Mobile & Web Application",
        description:
          "Zero-to-one design of an intuitive diagnostic telemetry dashboard for clinical researchers and patient onboarding.",
        results: "FDA compliance UX certification & $24M Series A",
        tags: ["HealthTech", "Mobile Design", "Prototyping"],
        imageBg: "from-emerald-950 via-slate-900 to-teal-950",
      },
    ],
  },
  testimonials: {
    eyebrow: "Client Endorsements",
    title: "Partners who built their future with Vanguard",
    subtitle:
      "Hear directly from founders, VPs of Product, and engineering leaders who rely on our work.",
  },
  cta: {
    headline: "Have an ambitious project in mind?",
    subheadline:
      "We are currently booking select product sprints and rebrands for the upcoming quarter. Let's discuss your timeline and scope.",
    buttonText: "Schedule Discovery Call",
    note: "Response guaranteed within 24 business hours. Direct access to principals.",
  },
};
