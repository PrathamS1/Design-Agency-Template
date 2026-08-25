# End-to-End Implementation Plan: Design Agency Platform (Landing + Client Management Portal)

This implementation plan details the full construction of the **Design Agency Platform**, combining a high-converting public marketing site and a client management portal with public token-based onboarding, sharing a single Next.js App Router codebase.

---

## Architecture Overview

```mermaid
graph TD
    RootLayout["app/layout.tsx (Root HTML, Fonts, Global Tokens)"]
    
    subgraph Marketing ["(marketing) Public Marketing Site"]
        MarketingLayout["(marketing)/layout.tsx (Header + Footer)"]
        HomePage["/ (Home)"]
        AboutPage["/about"]
        ServicesPage["/services"]
        ProcessPage["/process"]
        ContactPage["/contact"]
    end

    subgraph AdminPortal ["(admin) Agency Portal"]
        AdminLayout["(admin)/layout.tsx (Sidebar + Topbar)"]
        DashboardPage["/dashboard"]
        ClientsPage["/clients"]
        ClientDetailPage["/clients/[clientId]"]
        ProjectsNewPage["/projects/new"]
        ProjectDetailPage["/projects/[projectId]"]
        InvoicesPage["/invoices"]
        InvoiceNewPage["/invoices/new"]
        EarningsPage["/earnings"]
    end

    subgraph PublicOnboarding ["(public) Client Onboarding & Tracker"]
        PublicLayout["(public)/onboard/[token]/layout.tsx (Minimal Client Shell)"]
        OnboardPage["/onboard/[token] (Stepper Form OR Status Tracker based on status)"]
    end

    RootLayout --> MarketingLayout
    RootLayout --> AdminLayout
    RootLayout --> PublicLayout

    MarketingLayout --> HomePage & AboutPage & ServicesPage & ProcessPage & ContactPage
    AdminLayout --> DashboardPage & ClientsPage & ClientDetailPage & ProjectsNewPage & ProjectDetailPage & InvoicesPage & InvoiceNewPage & EarningsPage
    PublicLayout --> OnboardPage
```

---

## Key Principles & Guardrails

1. **Strict Copy & Data Separation**:
   - Landing page content lives strictly in `content/*.ts` (no hardcoded marketing copy in components).
   - Portal data reads strictly via `data/queries/*` and writes via `data/mutations/*`.
2. **Component Size & Modularity**:
   - Maximum ~150 lines per component file. Complex views split into sub-components.
3. **Domain-Agnostic Primitives**:
   - `components/ui/*` contains generic reusable UI components (Button, Input, Textarea, Select, Modal, Table, Badge, Card, Tabs, Container, SectionHeading, Divider, EmptyState) with zero agency-specific logic.
4. **Isolated Shells**:
   - Marketing, Admin, and Public Onboarding use separate route groups and dedicated layout components.
5. **Interactive Client Mock Store**:
   - In-memory / localStorage state persistence layer for queries & mutations so creating a project, submitting onboarding, or updating invoice status works live across pages without a full backend DB.

---

## Implementation Phases

### Phase 1: Dependencies, Styling & Design Tokens Scaffold
- Install required packages:
  - `lucide-react`
  - `react-hook-form`, `zod`, `@hookform/resolvers`
  - `@tanstack/react-table`
  - `recharts`
  - `clsx`, `tailwind-merge`
- Setup `styles/tokens.css` with CSS custom properties:
  - Color palette: Agency slate, deep midnight navy, rich accent indigo/violet, status semantic colors (emerald for active/paid, amber for pending/draft, rose for overdue, slate for past).
  - Typography scale & spacing variables.
- Configure Tailwind CSS to consume design tokens and provide smooth styling.
- Configure utility `lib/utils.ts` (`cn` helper) and `lib/constants.ts` (all routes, status values, budget brackets).

### Phase 2: TypeScript Data Shapes (`types/`)
Define strong types before building dependent modules:
- `types/content.ts`: Types for site config, hero, services, process steps, testimonials, team members, values, timeline, FAQs, case studies, contact info.
- `types/client.ts`: `Client`, `ClientStatus` (`'Lead' | 'Active' | 'Past'`).
- `types/project.ts`: `Project`, `ProjectStatus` (`'Awaiting Onboarding' | 'Onboarded' | 'In Progress' | 'Review' | 'Completed'`), `OnboardingSubmission`.
- `types/invoice.ts`: `Invoice`, `InvoiceLineItem`, `InvoiceStatus` (`'Draft' | 'Sent' | 'Paid' | 'Overdue'`).
- `types/earnings.ts`: `EarningsSummary`, `MonthlyRevenue`, `ClientRevenue`, `ServiceRevenue`, `EarningsFilterOptions`.
- `types/activity.ts`: `ActivityItem`, `ActivityType`.

### Phase 3: Landing Content Layer (`content/*.ts`)
Populate structured mock copy matching `types/content.ts`:
- `content/site-config.ts`: Agency name ("Vanguard Studio"), tagline, nav links, social links, contact info.
- `content/home.ts`: Hero positioning, stats, marquee brands, CTA text.
- `content/about.ts`: Studio mission, core values, leadership team, agency milestones timeline.
- `content/services.ts`: Brand Identity, Digital Product Design, Design Systems, Web Experience (deliverables, scope, pricing).
- `content/process.ts`: 5-step methodology (01 Discovery, 02 Strategy & Architecture, 03 High-Fidelity Design, 04 Build & Prototype, 05 Launch & Support).
- `content/testimonials.ts`: Client quotes, founders, company names, metrics.

### Phase 4: Portal Mock Data Layer (`data/`)
- `data/mock/`: Realistic datasets (6 clients, 8 projects in varying statuses, 8 invoices, 10 recent activity logs).
- `data/store.ts`: Reactive mock store supporting initial hydration from JSON + localStorage persistence.
- `data/queries/`:
  - `getClients.ts`, `getClientById.ts`
  - `getProjects.ts`, `getProjectById.ts`, `getProjectByToken.ts`
  - `getInvoices.ts`, `getInvoiceById.ts`
  - `getEarningsSummary.ts`
  - `getActivity.ts`
- `data/mutations/`:
  - `createProject.ts` (generates token, saves project)
  - `submitOnboarding.ts` (saves submission, updates status to "Onboarded")
  - `createInvoice.ts`, `updateInvoiceStatus.ts`
  - `updateProjectStatus.ts`

### Phase 5: Domain-Agnostic UI Primitives (`components/ui/`)
- `Button.tsx` (variants: primary, secondary, outline, ghost, danger; sizes: sm, md, lg)
- `Input.tsx`, `Textarea.tsx`, `Select.tsx` (form field styles, error messages)
- `Badge.tsx` (variants: default, success, warning, error, neutral)
- `Card.tsx` (CardHeader, CardTitle, CardContent, CardFooter)
- `Modal.tsx` (accessible dialog overlay, header, close button)
- `Table.tsx` (TanStack table styled container, th, td, pagination controls)
- `Tabs.tsx` (tab bar navigation and active indicators)
- `Container.tsx` (standard responsive padding and max-width)
- `SectionHeading.tsx` (eyebrow, heading, subtitle with alignment options)
- `Divider.tsx` (subtle border/separator)
- `EmptyState.tsx` (icon, title, description, action button)

### Phase 6: Layout Shells (Marketing, Admin, Public)
- **Marketing Shell (`components/layout/`)**:
  - `Header.tsx` & `Navbar.tsx` (Desktop navigation + "Client Portal" entry link)
  - `MobileMenu.tsx` (Accessible slide-out/overlay menu)
  - `Footer.tsx` (Site links, legal, newsletter input, social icons)
  - `Logo.tsx` (Agency branding logo mark)
  - Applied in `app/(marketing)/layout.tsx`
- **Admin Shell (`components/admin/`)**:
  - `Sidebar.tsx` & `NavItem.tsx` (Dashboard, Clients, Invoices, Earnings, New Project CTA, back to site)
  - `Topbar.tsx` & `UserMenu.tsx` (Breadcrumb/search, notification badge, mock agency profile)
  - Applied in `app/(admin)/layout.tsx`
- **Public Onboarding Shell**:
  - Applied in `app/(public)/onboard/[token]/layout.tsx` (minimalist client-facing container with Agency logo, no internal admin links)

### Phase 7: Landing Page Sections & Routes (`app/(marketing)`)
Build 5 marketing pages composing atomized section components:
- **Home (`/`)**:
  - `HeroSection.tsx`, `ClientsMarquee.tsx`, `ServicesPreview.tsx`, `ProcessPreview.tsx`, `FeaturedWork.tsx`, `Testimonials.tsx`, `CTASection.tsx`
- **About (`/about`)**:
  - `AboutHero.tsx`, `MissionValues.tsx`, `TeamGrid.tsx`, `TeamMemberCard.tsx`, `AgencyTimeline.tsx`
- **Services (`/services`)**:
  - `ServicesHero.tsx`, `ServiceCard.tsx`, `ServicesList.tsx`, `ServiceFAQ.tsx`
- **Process (`/process`)**:
  - `ProcessHero.tsx`, `ProcessStep.tsx`, `ProcessTimeline.tsx`, `ProcessCTA.tsx`
- **Contact (`/contact`)**:
  - `ContactHero.tsx`, `ContactForm.tsx` (validated with Zod + React Hook Form, mock submission state), `ContactInfoCard.tsx`, `ContactMap.tsx`

### Phase 8: Portal Admin Pages (`app/(admin)`)
- **Dashboard (`/dashboard`)**:
  - `StatCard.tsx` (Active clients, In-progress projects, Outstanding invoices, Monthly revenue)
  - `QuickActions.tsx` (Buttons: New Project, New Invoice)
  - `RecentActivityFeed.tsx` (Timeline of payments, onboarding submissions, project updates)
  - `UpcomingDeadlines.tsx` (Target delivery dates with progress badges)
- **Clients (`/clients` and `/clients/[clientId]`)**:
  - `ClientsTable.tsx`, `ClientRow.tsx`, `ClientStatusBadge.tsx`, `ClientFilters.tsx` (search + status filter)
  - `ClientDetailHeader.tsx`, `ClientProjectsList.tsx`, `ClientNotes.tsx`, quick action to create invoice
- **Projects (`/projects/new` and `/projects/[projectId]`)**:
  - `NewProjectForm.tsx` (Client selector, project name, scope notes, budget, target deadline)
  - `ShareableLinkCard.tsx` (Displays generated `/onboard/{token}` link with one-click copy and quick test button)
  - Project detail page: displays project status, scope, onboarding submission details (if submitted), and status update dropdown.
- **Invoices (`/invoices` and `/invoices/new`)**:
  - `InvoiceTable.tsx`, `InvoiceStatusBadge.tsx`, filtering by status and client
  - `ClientSelector.tsx`, `InvoiceLineItemsEditor.tsx` (dynamic add/remove items), `InvoiceSummary.tsx` (subtotal, tax, total calculation)
  - `InvoicePreview.tsx` (clean invoice document layout with print-to-PDF support)
  - `InvoiceActions.tsx` (Mark Sent, Mark Paid, Print / Download)
- **Earnings Analysis (`/earnings`)**:
  - `EarningsOverview.tsx` (Total revenue, average deal size, invoice collection rate)
  - `RevenueChart.tsx` (Recharts Area/Bar monthly trend)
  - `RevenueByClientChart.tsx` (Recharts Bar chart by client contribution)
  - `RevenueByServiceChart.tsx` (Recharts Pie/Donut chart by service category)
  - `EarningsFilters.tsx` (Period filter: Year-to-Date, Last 6 Months, Last Quarter)

### Phase 9: Public Client Route (`/onboard/[token]`)
- Single route with dynamic token parameter `app/(public)/onboard/[token]/page.tsx`
- Fetches project via `getProjectByToken(token)`
- **Conditional Rendering**:
  - If status === `'Awaiting Onboarding'`:
    - Renders `OnboardingStepper.tsx` (Step 1: Business info & contact confirmation -> Step 2: Project details, brand asset links, deliverables -> Step 3: Confirmation & sign-off)
    - Form submission calls `submitOnboarding(token, data)` -> changes project status to `'Onboarded'`
  - If status !== `'Awaiting Onboarding'` (`'Onboarded'`, `'In Progress'`, `'Review'`, `'Completed'`):
    - Renders `ProjectStatusTracker.tsx` (Progress visualizer, current milestone, scope summary, agency contact details)
- Validated with instant live re-rendering upon submission and on subsequent visits.

### Phase 10: Navigation Wiring & End-to-End Verification
- Ensure seamless transitions between marketing pages, admin dashboard, project creation, and token-based public onboarding.
- Test responsive layouts on mobile, tablet, and desktop.
- Run `npm run build` and TypeScript check (`tsc --noEmit`).

---

## Verification Plan

### Automated Verification
1. **TypeScript Typecheck**:
   ```bash
   npx tsc --noEmit
   ```
2. **Next.js Production Build**:
   ```bash
   npm run build
   ```
3. **ESLint / Code Quality Check**:
   ```bash
   npm run lint
   ```

### Manual Verification Checklist
1. **Marketing Site**:
   - [ ] Navigate through Home, About, Services, Process, Contact.
   - [ ] Verify no hardcoded strings exist inside section component files.
   - [ ] Test Contact Form validation (empty inputs, invalid email) and success state.
   - [ ] Test Mobile Menu open/close behavior.
2. **Admin Portal**:
   - [ ] Check Dashboard metrics, activity feed, and deadline indicators.
   - [ ] In Clients list, search and filter by status; click through to Client Detail.
   - [ ] Create a New Project -> verify generated share token & copyable link.
   - [ ] Create a New Invoice -> add line items, test calculation, preview printable invoice, toggle status (Sent/Paid).
   - [ ] Check Earnings charts (Revenue trend, client split, service distribution).
3. **Public Onboarding Link**:
   - [ ] Open newly created project's `/onboard/[token]` link.
   - [ ] Complete the 3-step onboarding form and submit.
   - [ ] Verify it immediately transitions to the `ProjectStatusTracker` view.
   - [ ] Refresh the page and confirm it remains in the tracker view.
   - [ ] Check admin project view to verify status updated to "Onboarded" with submission data visible.
