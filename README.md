<div align="center">

# Vanguard Studio
### Premier Digital Product & Design Engineering Agency Template

A production-ready, commercial-grade **Next.js 16 (App Router)** and **TypeScript** template engineered for modern design agencies, product studios, and venture collectives. Features an editorial architectural design system, bespoke pricing engine, and a full-featured **Client Management Portal** with tokenized shareable public onboarding workspaces.

[![Next.js](https://img.shields.io/badge/Next.js-16.3.2-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-black?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![Lenis Smooth Scroll](https://img.shields.io/badge/Lenis-Smooth_Scroll-orange?style=flat-square)](https://lenis.darkroom.engineering/)

</div>

---

## 🏛️ Executive Summary & Highlights

Vanguard Studio was built to replace generic, AI-generated agency templates with a **monumental, Swiss-inspired design system** and real, high-utility agency workflow tools.

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│  PUBLIC MARKETING SUITE                                                                          │
│  • Homepage (/)                          • About Studio (/about)                                 │
│  • Capabilities & Services (/services)   • Sprint Methodology (/process)                         │
│  • Architectural Pricing (/pricing)      • Direct Inquiries (/contact)                           │
├──────────────────────────────────────────────────────────────────────────────────────────────────┤
│  AGENCY CLIENT MANAGEMENT PORTAL                                                                 │
│  • Executive Dashboard (/dashboard)      • Client Directory (/clients & /clients/[id])           │
│  • Project Manager (/projects/new & [id])• Invoice Studio (/invoices & /invoices/new)             │
│  • Financial Intelligence (/earnings)                                                            │
├──────────────────────────────────────────────────────────────────────────────────────────────────┤
│  TOKENIZED SHAREABLE CLIENT WORKSPACE (/onboard/[token])                                         │
│  • Pre-Kickoff: 3-Step Frictionless Onboarding Stepper with Sticky Progress Sidebar              │
│  • Post-Kickoff: Live Executive Sprint Hub (Roadmap Phasing, Deliverables Vault, Activity Feed)   │
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## ✨ Core Features & Architectural Innovations

### 1. Dual-Mode Architectural Pricing Engine (`/pricing`)
- **Dossier Showcase View**: Uncapped fluid cards with minimal Swiss/Bauhaus vector artwork on the left, structured deliverable lists, and horizontal sprint phasing on the right.
- **Comparison Matrix Grid**: 3-column side-by-side comparative table with highlighted retainer tier and feature checklists.
- **Right-Aligned Mode Switcher**: Smooth Framer Motion toggle between Dossier and Comparison views.
- **Interactive Sprint Scope Estimator**: Live module selector that calculates sprint duration (weeks) and fixed capital allocation in real time.
- **Design Studio Engineering SLA Matrix**: Principal-led sprint model vs legacy agency and freelance marketplace comparison table.

### 2. Client Management Portal (`/dashboard`)
- **Executive Overview**: Financial metrics, active sprint pipeline, client roster, and quick action accelerators.
- **Project Lifecycle Management**: Create projects with auto-generated secure shareable tokens, update status milestones, and assign client organizations.
- **Invoice & Financial Intelligence**: Create, issue, and track invoices with status badges (`Paid`, `Pending`, `Overdue`), automatic tax/total calculation, and exportable financial summaries.
- **Client CRM**: Manage client profiles, communication channels, assigned contracts, and active deliverables.

### 3. Tokenized Shareable Client Workspace (`/onboard/[token]`)
- **Zero-Barrier Executive Access**: No login barriers for external stakeholders; accessible via a secure tokenized link.
- **State A: Onboarding Stepper (Pre-Kickoff)**:
  - Sticky context sidebar with real-time step checkmarks and assigned Design Director support card.
  - Step 1: Organization Context with 1-click industry chips (*Fintech/DeFi*, *B2B SaaS*, *Dev Tools*, *AI/ML*).
  - Step 2: Creative Objectives with benchmark inspiration pills (*Linear*, *Stripe*, *Raycast*, *Vercel*) and asset links (Figma, Drive, Guidelines).
  - Step 3: Sprint Parameters & SLA Signoff.
- **State B: Live Executive Project Hub (Post-Kickoff)**:
  - **Sprint Phasing Cadence**: Phased timeline breakdown (Weeks 1 to 3) with active sprint badges and 99.4% on-time SLA.
  - **Shared Deliverables Vault**: 4 live channels (Figma System, Next.js GitHub PRs, Slack/Loom, Invoices).
  - **Live Sprint Activity Stream**: Real-time chronological audit trail of design drops and code synchronization.

### 4. Bespoke Editorial Design System
- **Typography**: Paired modern sans-serif (`Rethink_Sans`) with editorial italic serif (`Newsreader`).
- **Subtle Line Grid Canvas**: 40px alternating horizontal and vertical line grid texture for an authentic architectural drawing atmosphere.
- **Monumental Outline Footer**: Signature bottom-anchoring `V A N G U A R D` typography watermark with responsive hairline outline styling.
- **Unified End CTA Section**: 3-column trust guarantees (48h Response SLA, 100% Senior Principals, Full IP Transfer).
- **Pure Smooth Scroll**: Native Lenis smooth scrolling with zero CSS scroll jank.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Framework** | Next.js 16.3.2 (App Router, Turbopack) | High-performance React framework with server and client components |
| **Language** | TypeScript 5.x | Strict end-to-end type safety across data stores and UI primitives |
| **Styling** | Tailwind CSS v4 | Clean utility classes with design tokens and CSS custom properties |
| **Motion** | Framer Motion 12.x | Fluid micro-interactions, layout transitions, and stepped animations |
| **Scrolling** | `@studio-freight/lenis` / `lenis/react` | Luxurious smooth momentum scrolling |
| **Icons** | Lucide React | Crisp, consistent stroke icons |
| **Persistence** | Dual-Layer In-Memory + `localStorage` | Seamless mock data persistence that survives refreshes and restarts |

---

## 📁 Repository Structure

```
├── app/
│   ├── (marketing)/             # Public Marketing Suite
│   │   ├── page.tsx             # Studio Landing Page
│   │   ├── about/page.tsx       # Founding Story, Leadership & Values
│   │   ├── services/page.tsx    # Capabilities, Tech Stack & FAQ
│   │   ├── process/page.tsx     # 5-Phase Sprint Methodology
│   │   ├── pricing/page.tsx     # Dual-Mode Pricing & Scope Calculator
│   │   └── contact/page.tsx     # Project Inquiries & Booking
│   ├── (portal)/                # Agency Client Management Portal
│   │   ├── dashboard/page.tsx   # Portal Executive Overview
│   │   ├── clients/             # Client CRM & Directory
│   │   ├── projects/            # Project Manager & Creator
│   │   ├── invoices/            # Invoice Studio & Generator
│   │   └── earnings/page.tsx    # Financial Intelligence
│   ├── (public)/                # Shareable Client Spaces
│   │   └── onboard/[token]/     # Tokenized Client Onboarding & Status Hub
│   ├── globals.css              # Theme tokens, font variables & line grid
│   └── layout.tsx               # Root layout with fonts & Lenis scroll provider
├── components/
│   ├── layout/                  # Header, Navbar, Logo, Footer
│   ├── portal/                  # Portal Shell, Sidebar, Topbar, StatCards
│   ├── project-onboarding/      # Stepper, Sidebar, DeliverablesVault, Roadmap
│   ├── sections/                # Marketing Sections (Home, Pricing, About, etc.)
│   └── ui/                      # Base Primitives (Button, Card, Input, Badge, etc.)
├── content/                     # Static Content Configurations (Copy, Pricing, FAQs)
├── data/                        # In-memory Store, Queries, Mutations & Initial Seed
├── lib/                         # Constants, Formatters, Route Helpers, Utils
└── types/                       # TypeScript Data Model Interfaces
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: `v18.17.0` or higher
- **Package Manager**: `npm`, `pnpm`, or `yarn`

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/design-agency-template.git
cd design-agency-template
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Run Production Build & Type Check
```bash
npx tsc --noEmit
npm run build
npm start
```

---

## ⚙️ Customization Guide

### 1. Studio Information & Branding
Update studio name, email, socials, and navigation in [`content/site-config.ts`](file:///content/site-config.ts):
```typescript
export const siteConfig = {
  name: "Vanguard Studio",
  description: "High-velocity digital product design studio...",
  location: "San Francisco, CA",
  email: "hello@vanguardstudio.design",
  // ...
};
```

### 2. Pricing Tiers & Deliverables
Update sprint packages, monthly retainers, and SLA items in [`content/pricing.ts`](file:///content/pricing.ts):
```typescript
export const pricingContent = {
  tiers: [
    {
      id: "tactical-sprint",
      name: "Tactical Architecture Sprint",
      price: "$9,500",
      velocity: "2 – 3 Weeks",
      // ...
    },
  ],
};
```

### 3. Design System Primitives & Tokens
- Button padding, heights, and corner radii: [`components/ui/Button.tsx`](file:///components/ui/Button.tsx)
- Grid background sizing and line strokes: [`app/globals.css`](file:///app/globals.css)
- Card surfaces and dot indicators: [`components/ui/Card.tsx`](file:///components/ui/Card.tsx)

---

## 🛡️ Code Quality & Conventions

- **Modular File Length Rule**: Every single `.tsx` component file is kept strictly under ~150 lines through clean modular composition.
- **Accessibility & Focus Ring Standards**: Full keyboard accessibility with high-contrast focus rings and semantic HTML.
- **Responsive Layout**: Zero horizontal scroll overflow across all device viewports (360px mobile to 2560px ultra-wide).
- **Type Safety**: 100% strict TypeScript typing with zero `any` leaks in data models.

---

## 📄 License & Attribution

This project is licensed under the **MIT License** — free for personal and commercial client work.

<div align="center">
  <sub>Crafted with precision for modern software agencies and design leaders.</sub>
</div>
