/**
 * TypeScript interfaces for marketing landing page copy & structured data.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  iconName: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  navLinks: NavLink[];
  socialLinks: SocialLink[];
  ctaPrimaryText: string;
  ctaSecondaryText: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface ClientLogo {
  name: string;
  logoUrl?: string;
}

export interface HomeContent {
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: MetricItem[];
  };
  marquee: {
    title: string;
    clients: string[];
  };
  servicesTeaser: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  processTeaser: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  featuredWork: {
    eyebrow: string;
    title: string;
    subtitle: string;
    projects: CaseStudyItem[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  cta: {
    headline: string;
    subheadline: string;
    buttonText: string;
    note: string;
  };
}

export interface CaseStudyItem {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  results: string;
  tags: string[];
  imageBg: string;
}

export interface ValueItem {
  title: string;
  description: string;
  iconName: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface AboutContent {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    story: string[];
  };
  values: {
    eyebrow: string;
    title: string;
    items: ValueItem[];
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  timeline: {
    eyebrow: string;
    title: string;
    items: TimelineItem[];
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  deliverables: string[];
  startingPrice: string;
  idealFor: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicesContent {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  services: ServiceItem[];
  faqs: FAQItem[];
  cta: {
    title: string;
    subtitle: string;
    buttonText: string;
  };
}

export interface ProcessStepItem {
  step: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  duration: string;
}

export interface ProcessContent {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  steps: ProcessStepItem[];
  cta: {
    title: string;
    subtitle: string;
    buttonText: string;
  };
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}
