# Landing Page — PRD
**Project:** Design Agency Platform (Template) — Marketing Site
**Scope:** Home, About, Services, Process, Contact

---

## 1. Purpose & Guardrails

This is a **template project** — mock data, no real client, but built to production-grade code standards. The goal isn't "a working page," it's a **reference-quality codebase**: properly atomized, easy to navigate, easy to extend.

Non-negotiables for whoever builds this (human or Claude Code):
- No page-as-one-giant-file. Every page is a composition of small components.
- Copy/content lives in **data files**, never hardcoded inline inside JSX/TSX.
- UI primitives (buttons, inputs, cards) are agnostic of "agency" content — they don't know what a "Service" is.
- Page-specific components know about the domain, but not about each other's internals.
- One component = one job. If a component needs a comment to explain "and it also does X," split it.

---

## 2. Recommended Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) | File-based routing maps 1:1 to the 5 pages; easy SSG for a marketing site |
| Styling | Tailwind CSS | Fast atomization, pairs well with a design-token setup |
| Components | React + TypeScript | Type safety for content shape (props = content schema) |
| Icons | lucide-react | Consistent, tree-shakeable |
| Animation (optional) | Framer Motion | Only if you want scroll reveals / hero motion — keep deliberate, not decorative |
| Forms (Contact) | React Hook Form + Zod | Validation schema separate from UI |

You can swap Next.js for Vite + React Router — the folder logic below still applies, just adjust `app/` → `src/pages/`.

---

## 3. Folder Structure

```
landing/
├── app/                          # Next.js App Router (or src/pages equivalent)
│   ├── layout.tsx                # Root layout — <Header/>, <Footer/>, fonts, metadata
│   ├── page.tsx                  # Home route — composes home sections only
│   ├── about/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── process/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
│
├── components/
│   ├── ui/                       # Pure, dumb, reusable primitives — zero domain knowledge
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Textarea.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Container.tsx         # max-width wrapper, consistent page padding
│   │   ├── SectionHeading.tsx    # eyebrow + title + subtitle pattern
│   │   └── Divider.tsx
│   │
│   ├── layout/                   # Shared across every page
│   │   ├── Header.tsx
│   │   ├── Navbar.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── Footer.tsx
│   │   └── Logo.tsx
│   │
│   └── sections/                 # Page-specific, but still broken into small pieces
│       ├── home/
│       │   ├── HeroSection.tsx
│       │   ├── ClientsMarquee.tsx      # "trusted by" logos strip
│       │   ├── ServicesPreview.tsx     # teaser cards linking to /services
│       │   ├── ProcessPreview.tsx
│       │   ├── FeaturedWork.tsx        # case study / portfolio cards
│       │   ├── Testimonials.tsx
│       │   └── CTASection.tsx
│       │
│       ├── about/
│       │   ├── AboutHero.tsx
│       │   ├── MissionValues.tsx
│       │   ├── TeamGrid.tsx
│       │   ├── TeamMemberCard.tsx
│       │   └── AgencyTimeline.tsx      # founding → milestones
│       │
│       ├── services/
│       │   ├── ServicesHero.tsx
│       │   ├── ServiceCard.tsx
│       │   ├── ServicesList.tsx        # maps over content/services.ts
│       │   └── ServiceFAQ.tsx
│       │
│       ├── process/
│       │   ├── ProcessHero.tsx
│       │   ├── ProcessStep.tsx         # single step (number, title, desc)
│       │   ├── ProcessTimeline.tsx     # maps over content/process.ts
│       │   └── ProcessCTA.tsx
│       │
│       └── contact/
│           ├── ContactHero.tsx
│           ├── ContactForm.tsx         # form logic + validation
│           ├── ContactInfoCard.tsx     # address/email/phone block
│           └── ContactMap.tsx          # optional embedded map/illustration
│
├── content/                      # ALL copy & structured content — no strings in components
│   ├── site-config.ts            # agency name, tagline, nav links, social links, contact info
│   ├── home.ts                   # hero copy, CTA text, section headings
│   ├── about.ts                  # mission, values, team members array
│   ├── services.ts               # array of { title, description, icon, deliverables[] }
│   ├── process.ts                # array of { step, title, description }
│   └── testimonials.ts           # array of { quote, name, role, company }
│
├── lib/
│   ├── constants.ts               # breakpoints, route paths as named constants
│   └── utils.ts                   # cn() classNames helper, formatters
│
├── styles/
│   ├── globals.css
│   └── tokens.css                 # CSS variables: color palette, type scale, spacing
│
├── types/
│   └── content.ts                 # TypeScript types/interfaces for every content shape above
│
└── public/
    └── images/                    # organized by page: images/home/, images/about/, etc.
```

**Rule of thumb:** if a component needs copy, it imports from `content/`, never defines strings itself. This means swapping "mock data" for "real client data" later touches only the `content/` folder.

---

## 4. Page-by-Page Breakdown

### Home
Purpose: convert a visitor into a lead in <30 seconds of scanning.
1. **Hero** — one strong positioning statement + primary CTA ("Start a project" → /contact)
2. **Clients/logos strip** — social proof (mock logos fine)
3. **Services preview** — 3–4 teaser cards, links to /services
4. **Process preview** — condensed 3-step version of the full /process page
5. **Featured work / case studies** — 2–3 project highlight cards (mock)
6. **Testimonials**
7. **CTA section** — repeat conversion prompt before footer

### About
Purpose: build trust — who's behind the work.
1. Hero (short mission statement)
2. Mission & values (2–4 value cards)
3. Team grid (mock team members, name/role/photo)
4. Timeline/milestones (agency founding story — optional, only if it's a real sequence)

### Services
Purpose: clearly scope what the agency sells.
1. Hero
2. Services list — each service: title, description, what's included, maybe starting price tier
3. FAQ (pricing/timeline/process questions)
4. CTA → /contact

### Process
Purpose: reduce client anxiety about "what happens after I sign up."
1. Hero
2. Step-by-step timeline (Discovery → Design → Build → Launch → Support, or similar) — this is the one place a numbered sequence (01/02/03) is actually justified, since it's a real ordered process
3. CTA → /contact

### Contact
Purpose: capture a lead and set expectation.
1. Hero
2. Contact form (name, email, company, project budget range, message)
3. Direct contact info card (email, phone, social)
4. On submit (mock): show a success state — no real backend needed, can log to console or write to local mock store

---

## 5. Design System Notes

- Define tokens **before** building components: 4–6 color values, a display + body typeface pairing, a spacing scale. Put these in `styles/tokens.css` as CSS variables and reference them from Tailwind config — don't hardcode hex codes inside components.
- Avoid default AI-generated aesthetic clichés (cream + terracotta serif combo, dark mode + single neon accent, hairline-newspaper grid) unless it's a deliberate choice for this agency's brand identity — pick something that feels specific to "design agency," not generic SaaS.
- Numbered steps belong only on the Process page (real sequence). Don't decorate other sections with fake "01 / 02" markers.
- Copy tone: agency voice — confident, plain, no filler. Buttons say what they do ("Book a call," not "Submit").
- Fully responsive down to mobile; visible focus states on all interactive elements.

---

## 6. Navigation & Shared Elements

- `Header` = `Logo` + `Navbar` (desktop) + `MobileMenu` (hamburger, slide-in) — one shared component tree used in root `layout.tsx`, not duplicated per page.
- `Footer` — nav links repeated, social links, mock newsletter signup (optional), copyright.
- Route paths defined once in `lib/constants.ts` (e.g. `ROUTES.HOME`, `ROUTES.CONTACT`) so nav links and CTAs never hardcode `"/contact"` as a raw string in multiple places.

---

## 7. Build Order (suggested, for Claude Code CLI)

1. Scaffold project + Tailwind + folder structure (empty files with comments)
2. Build `types/content.ts` — define shapes first
3. Populate `content/*.ts` — mock copy, matching the types
4. Build `ui/` primitives
5. Build `layout/` (Header, Footer, Navbar)
6. Build each page's `sections/` components, wired to `content/`
7. Assemble `app/*/page.tsx` files — these should be short, just importing and stacking sections
8. Polish: responsive pass, focus states, animations if desired

---

## 8. Definition of Done

- [ ] No component file exceeds ~150 lines
- [ ] No copy/text string is hardcoded outside `content/`
- [ ] Every page composes from `sections/`, no inline markup blobs in `page.tsx`
- [ ] All 5 pages responsive, keyboard-navigable
- [ ] Shared `Header`/`Footer` render identically across all pages
- [ ] Contact form validates and shows a success/error state (mock submission)
