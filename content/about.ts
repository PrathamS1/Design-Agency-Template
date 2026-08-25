import { AboutContent } from "@/types/content";

export const aboutContent: AboutContent = {
  hero: {
    eyebrow: "Our Studio",
    title: "Senior design power without agency bloat.",
    subtitle:
      "Vanguard was founded on a simple conviction: the best digital products are created when talented designers work directly with product visionaries, free from layers of account managers and bureaucratic red tape.",
    story: [
      "We started Vanguard in 2021 as a boutique studio focused entirely on high-stakes product design and brand transformation. Instead of scaling headcounts to win vanity awards, we stayed compact, rigorous, and deeply technical.",
      "Every project at Vanguard is led directly by principal designers who understand code, user psychology, and market strategy. We design systems that engineering teams actually enjoy implementing.",
    ],
  },
  values: {
    eyebrow: "Our Principles",
    title: "How we think, create, and deliver",
    items: [
      {
        title: "Function Drives Aesthetic",
        description:
          "Visual refinement means nothing if it obscures clarity. We design interfaces that accelerate cognitive ease and guide users effortlessly.",
        iconName: "Compass",
      },
      {
        title: "Engineering Alignment",
        description:
          "We speak fluent React, Tailwind, and CSS token architecture. Our design systems ship with clear token hierarchies and developer documentation.",
        iconName: "Code2",
      },
      {
        title: "Transparent Velocity",
        description:
          "No 3-month discovery black holes. You get weekly tangible sprint outputs, interactive prototypes, and direct communication in shared channels.",
        iconName: "Zap",
      },
      {
        title: "Commercial Impact",
        description:
          "We measure success through user conversion, retention uplift, and engineering velocity — not just design awards.",
        iconName: "TrendingUp",
      },
    ],
  },
  team: {
    eyebrow: "Leadership",
    title: "Meet the principals",
    subtitle:
      "A tight-knit collective of product designers, brand strategists, and creative technologists.",
    members: [
      {
        name: "Elena Rostova",
        role: "Founder & Creative Director",
        bio: "Former Lead Product Designer at Figma and Linear. 12+ years shaping interfaces for developer tools and consumer applications.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Marcus Thorne",
        role: "Principal Product Architect",
        bio: "Specialist in enterprise design systems and complex information architecture. Previously Staff Product Designer at Stripe.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Aria Chen",
        role: "Head of Brand & Motion",
        bio: "Award-winning 3D and interaction designer. Crafts identity systems that bridge spatial design with high-performance web craft.",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Julian Vance",
        role: "Director of Design Engineering",
        bio: "Bridges the gap between Figma components and production frontend architecture. Open source contributor to React ecosystem.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      },
    ],
  },
  timeline: {
    eyebrow: "Our Evolution",
    title: "Milestones along the way",
    items: [
      {
        year: "2021",
        title: "Studio Founded in San Francisco",
        description:
          "Launched Vanguard with a focus on seed and Series A tech startups needing zero-to-one design craft.",
      },
      {
        year: "2022",
        title: "Design System Practice Launched",
        description:
          "Expanded into enterprise token architecture, building systems for platforms handling millions of daily queries.",
      },
      {
        year: "2023",
        title: "Client Portal & Digital Workspace",
        description:
          "Built our proprietary client onboarding and real-time sprint tracking system to eliminate email friction.",
      },
      {
        year: "2024+",
        title: "Global Principal Collective",
        description:
          "Expanded our reach to support category leaders across North America, Europe, and Asia-Pacific.",
      },
    ],
  },
};
