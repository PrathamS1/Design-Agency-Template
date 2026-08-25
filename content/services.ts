import { ServicesContent } from "@/types/content";

export const servicesContent: ServicesContent = {
  hero: {
    eyebrow: "Our Capabilities",
    title: "Tailored design engagements designed for scale",
    subtitle:
      "Whether you're launching a disruptive new platform or modernizing a legacy enterprise interface, we offer clear scopes, fixed timelines, and high-velocity execution.",
  },
  services: [
    {
      id: "product-design",
      title: "Digital Product & UI/UX Design",
      description:
        "Comprehensive user research, interactive wireframing, high-fidelity UI design, and production prototyping for complex SaaS and consumer applications.",
      iconName: "LayoutGrid",
      deliverables: [
        "User journey mapping & information architecture",
        "High-fidelity Figma UI design (all breakpoints)",
        "Interactive prototypes for user testing",
        "Micro-interaction & motion specifications",
        "Developer handoff documentation & assets",
      ],
      startingPrice: "From $12,500 / sprint",
      idealFor: "SaaS platforms, developer tools, fintech, healthtech portals",
    },
    {
      id: "design-systems",
      title: "Scalable Design Systems & Token Architecture",
      description:
        "Modular, accessible component libraries built for engineering scale, aligned 1:1 between Figma variables and code tokens.",
      iconName: "Component",
      deliverables: [
        "Figma component library with auto-layout and variants",
        "Semantic design tokens (colors, typography, spacing, elevations)",
        "Accessibility (WCAG AA/AAA) compliant color contrast",
        "Design system documentation & contribution guidelines",
        "Tailwind CSS / React code component pairings",
      ],
      startingPrice: "From $15,000 / project",
      idealFor: "Scaling engineering teams needing cross-platform consistency",
    },
    {
      id: "brand-identity",
      title: "Brand Strategy & Visual Identity",
      description:
        "Distinctive brand identities that establish immediate category authority and translate seamlessly into modern digital environments.",
      iconName: "Sparkles",
      deliverables: [
        "Brand positioning & core narrative",
        "Logo mark, typography suite & color system",
        "3D/2D visual language & custom iconography",
        "Comprehensive brand guidelines book (PDF + web)",
        "Social media, pitch deck & collateral templates",
      ],
      startingPrice: "From $10,000 / project",
      idealFor: "Startups preparing for funding or legacy companies rebranding",
    },
    {
      id: "web-experience",
      title: "High-Conversion Web Architecture",
      description:
        "Marketing websites and interactive product launch experiences engineered with Next.js, Tailwind, and high-performance animations.",
      iconName: "Globe",
      deliverables: [
        "Conversion-focused wireframing & copy structure",
        "Responsive web design (desktop, tablet, mobile)",
        "Custom 3D/canvas and motion interactions",
        "SEO optimization & Core Web Vitals audit",
        "Complete Next.js / Tailwind frontend code repository",
      ],
      startingPrice: "From $14,000 / project",
      idealFor: "Product launches, venture-backed tech marketing sites",
    },
  ],
  faqs: [
    {
      question: "How do your sprint cycles work?",
      answer:
        "We operate in dedicated 2-week sprints. Each sprint begins with clear milestone definitions and ends with an interactive demo and asset delivery. You have direct Slack access to the designers working on your project.",
    },
    {
      question: "How do we track progress during the project?",
      answer:
        "Every client receives a dedicated, private link to our Client Management Portal where you can view live project milestones, complete onboarding inputs, review invoices, and track deliverable statuses without any login hassle.",
    },
    {
      question: "Do you provide frontend development along with design?",
      answer:
        "Yes. Our design engineering team builds production-ready React / Next.js / Tailwind CSS codebases matching your design system precisely.",
    },
    {
      question: "What is your typical project timeline?",
      answer:
        "Most product design and rebrand sprints take between 3 to 8 weeks depending on scope complexity. Fast-track 2-week MVP sprints are also available for seed-stage teams.",
    },
  ],
  cta: {
    title: "Need a tailored scope for your team?",
    subtitle: "Tell us about your product goals and we will prepare a detailed sprint proposal.",
    buttonText: "Request a Proposal",
  },
};
