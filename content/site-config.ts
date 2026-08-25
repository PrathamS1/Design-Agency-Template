import { SiteConfig } from "@/types/content";
import { ROUTES } from "@/lib/constants";

export const siteConfig: SiteConfig = {
  name: "Vanguard Studio",
  tagline: "Strategic Digital Product & Brand Architecture",
  description:
    "We build category-defining digital products, high-conversion web platforms, and precision brand identities for ambitious technology companies.",
  email: "hello@vanguardstudio.design",
  phone: "+1 (415) 890-4321",
  location: "San Francisco, CA & Remote Worldwide",
  navLinks: [
    { label: "Home", href: ROUTES.HOME },
    { label: "About", href: ROUTES.ABOUT },
    { label: "Services", href: ROUTES.SERVICES },
    { label: "Process", href: ROUTES.PROCESS },
    { label: "Pricing", href: ROUTES.PRICING },
    { label: "Contact", href: ROUTES.CONTACT },
  ],
  socialLinks: [
    { platform: "Twitter / X", href: "https://x.com", iconName: "Twitter" },
    { platform: "GitHub", href: "https://github.com", iconName: "Github" },
    { platform: "LinkedIn", href: "https://linkedin.com", iconName: "Linkedin" },
    { platform: "Dribbble", href: "https://dribbble.com", iconName: "Dribbble" },
  ],
  ctaPrimaryText: "Start a Project",
  ctaSecondaryText: "View Our Work",
};
