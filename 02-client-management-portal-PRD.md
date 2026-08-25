# Client Management Portal — PRD
**Project:** Design Agency Platform (Template) — Internal Portal
**Scope:** Dashboard, Client Onboarding Flow, Clients Page, Invoice Generation, Earnings Analysis

---

## 1. Purpose & Guardrails

Same discipline as the landing page: mock data, but production-grade structure. This app has **two distinct audiences sharing one codebase**:

1. **Agency (admin) side** — authenticated-feeling area (mock auth is fine) where the agency manages clients, projects, invoices, earnings.
2. **Public client-facing side** — no login; a client accesses their project only via a unique shareable link (`/onboard/[token]` or `/project/[token]`). This must be visually distinct from the admin UI — it's a client-facing surface, not an internal tool.

Keep these two experiences in **separate route groups and separate component trees**. They can share `ui/` primitives, but not page-level components.

---

## 2. Recommended Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) | Route groups `(admin)` and `(public)` map cleanly to the two audiences |
| Styling | Tailwind CSS | Consistent with landing page, shared design tokens |
| State | React state + Context, or Zustand | Portal has more cross-page state (selected client, current invoice draft) than the landing page |
| Data (mock) | Local JSON / in-memory store, or SQLite via Prisma if you want it to feel "real" | Template can start with a mock `data/` layer, structured so swapping to a real DB later only touches the data layer |
| Charts | Recharts | Earnings analysis page |
| Tables | TanStack Table | Clients list, invoice history — sortable/filterable |
| Forms | React Hook Form + Zod | Onboarding form, invoice form |
| PDF (optional) | react-pdf or a simple print-to-PDF view | Invoice export |

---

## 3. Folder Structure

```
portal/
├── app/
│   ├── (admin)/                        # Agency-only surface
│   │   ├── layout.tsx                  # Admin shell: Sidebar + Topbar
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── clients/
│   │   │   ├── page.tsx                # Clients list
│   │   │   └── [clientId]/
│   │   │       └── page.tsx            # Single client detail view
│   │   ├── projects/
│   │   │   ├── new/
│   │   │   │   └── page.tsx            # Agency creates project → generates link
│   │   │   └── [projectId]/
│   │   │       └── page.tsx            # Agency-side project detail/status
│   │   ├── invoices/
│   │   │   ├── page.tsx                # Invoice history/list
│   │   │   └── new/
│   │   │       └── page.tsx            # Generate invoice flow
│   │   └── earnings/
│   │       └── page.tsx                # Earnings analysis
│   │
│   ├── (public)/                       # Client-facing, no auth, token-based
│   │   └── onboard/
│   │       └── [token]/
│   │           ├── layout.tsx          # Minimal client-facing shell (no sidebar)
│   │           └── page.tsx            # Onboarding form OR status tracker,
│   │                                    # depending on project.status
│   │
│   └── layout.tsx                      # Root layout — fonts, metadata only
│
├── components/
│   ├── ui/                             # Shared dumb primitives (can reuse from landing)
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   ├── Table.tsx
│   │   ├── Badge.tsx                   # status pills: Pending / Active / Completed
│   │   ├── Card.tsx
│   │   ├── Tabs.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── admin/                          # Agency-side shared shell
│   │   ├── Sidebar.tsx
│   │   ├── Topbar.tsx
│   │   ├── NavItem.tsx
│   │   └── UserMenu.tsx                # mock logged-in agency user
│   │
│   ├── dashboard/
│   │   ├── StatCard.tsx                # e.g. "Active Clients: 12"
│   │   ├── RecentActivityFeed.tsx
│   │   ├── UpcomingDeadlines.tsx
│   │   └── QuickActions.tsx            # "New Project", "New Invoice" shortcuts
│   │
│   ├── clients/
│   │   ├── ClientsTable.tsx
│   │   ├── ClientRow.tsx
│   │   ├── ClientStatusBadge.tsx
│   │   ├── ClientFilters.tsx           # filter by status/date
│   │   ├── ClientDetailHeader.tsx
│   │   ├── ClientProjectsList.tsx      # projects under one client
│   │   └── ClientNotes.tsx
│   │
│   ├── project-onboarding/
│   │   ├── NewProjectForm.tsx          # agency fills project name, client info, scope
│   │   ├── ShareableLinkCard.tsx       # shows generated link + copy button
│   │   ├── OnboardingStepper.tsx       # client-facing multi-step form
│   │   ├── OnboardingStep1_ClientInfo.tsx
│   │   ├── OnboardingStep2_ProjectDetails.tsx
│   │   ├── OnboardingStep3_Confirmation.tsx
│   │   └── ProjectStatusTracker.tsx    # client-facing: shows status after onboarding is done
│   │
│   ├── invoices/
│   │   ├── InvoiceTable.tsx
│   │   ├── InvoiceRow.tsx
│   │   ├── InvoiceStatusBadge.tsx      # Draft / Sent / Paid / Overdue
│   │   ├── ClientSelector.tsx          # dropdown/search to pick client for new invoice
│   │   ├── InvoiceLineItemsEditor.tsx  # add/remove line items
│   │   ├── InvoiceSummary.tsx          # subtotal, tax, total
│   │   ├── InvoicePreview.tsx          # printable/PDF-style preview
│   │   └── InvoiceActions.tsx          # Send / Mark Paid / Download
│   │
│   └── earnings/
│       ├── EarningsOverview.tsx
│       ├── RevenueChart.tsx            # monthly/quarterly trend
│       ├── RevenueByClientChart.tsx
│       ├── RevenueByServiceChart.tsx
│       └── EarningsFilters.tsx         # date range picker
│
├── data/                                # Mock data layer — swap-friendly
│   ├── mock/
│   │   ├── clients.json
│   │   ├── projects.json
│   │   ├── invoices.json
│   │   └── activity.json
│   ├── queries/                         # functions that "fetch" data (from mock now, DB later)
│   │   ├── getClients.ts
│   │   ├── getClientById.ts
│   │   ├── getProjects.ts
│   │   ├── getInvoices.ts
│   │   └── getEarningsSummary.ts
│   └── mutations/                       # functions that "write" data
│       ├── createProject.ts
│       ├── submitOnboarding.ts
│       ├── createInvoice.ts
│       └── updateInvoiceStatus.ts
│
├── lib/
│   ├── constants.ts                     # route paths, status enums
│   ├── tokens.ts                        # shareable-link token generation/validation
│   ├── formatters.ts                    # currency, date formatting
│   └── utils.ts
│
├── types/
│   ├── client.ts
│   ├── project.ts
│   ├── invoice.ts
│   └── earnings.ts
│
├── styles/
│   ├── globals.css
│   └── tokens.css                       # shared with landing page if monorepo
│
└── public/
    └── images/
```

---

## 4. Core Data Model (mock, but define types properly)

Keep these in `types/`, and mock JSON in `data/mock/` should conform exactly to these shapes.

**Client**
`id, name, email, company, status (Lead/Active/Past), createdAt, notes`

**Project**
`id, clientId, name, scope, status (Awaiting Onboarding / Onboarded / In Progress / Review / Completed), shareToken, createdAt, deadline`

**Invoice**
`id, clientId, projectId, invoiceNumber, issueDate, dueDate, lineItems[{description, qty, rate}], status (Draft/Sent/Paid/Overdue), total`

**Onboarding Submission** (what the client fills at the public link)
`projectId, businessInfo, goals, brandAssetsLinks, budgetConfirmation, timelinePreference, submittedAt`

This model is the backbone — build it first, before any UI.

---

## 5. Flow-by-Flow Breakdown

### A. Client Onboarding Flow (the core loop)
1. Agency talks to a client offline, then goes to **Projects → New Project** (admin side).
2. Fills `NewProjectForm` — client name/email, project name, scope notes.
3. System generates a unique `shareToken` and shows `ShareableLinkCard` with a copy-to-clipboard link, e.g. `/onboard/{token}`.
4. Agency sends that link to the client manually (outside the platform — this is a template, no email sending needed, just make the link copyable).
5. Client opens `/onboard/[token]` (public, no login):
   - If project status = "Awaiting Onboarding" → show `OnboardingStepper` (multi-step form: client info → project details/goals → confirmation).
   - On submit → project status flips to "Onboarded," submission is saved.
6. After submission, if the client revisits the **same link**, they now see `ProjectStatusTracker` instead of the form — a read-only view of current project status/stage, not the form again. This is the "keep track of the project via that public link only" requirement.
7. Agency can update project status from the admin `[projectId]` page as work progresses; client's tracker view reflects it live (or on refresh, since this is a template).

**Key design point:** the public page is a single route that conditionally renders form vs. tracker based on project state — not two different links.

### B. Clients Page
- `ClientsTable`: name, company, status badge, number of active projects, last activity date.
- `ClientFilters`: filter by status, search by name.
- Row click → `/clients/[clientId]` detail page: contact info, list of their projects (`ClientProjectsList`), notes (`ClientNotes`), and a shortcut to "Generate Invoice" for that client.

### C. Invoice Generation
1. Agency goes to **Invoices → New Invoice**.
2. `ClientSelector` — pick client (and optionally which project it's billing for).
3. `InvoiceLineItemsEditor` — add line items (description, qty, rate), auto-calculates via `InvoiceSummary`.
4. `InvoicePreview` — clean printable layout (this is the one place worth extra visual polish, it's client-facing output).
5. `InvoiceActions` — Save as Draft / Mark as Sent / Download (mock PDF or print view) / Mark Paid.
6. Saved invoices show up in `Invoices` list with status badges.

### D. Dashboard
- `StatCard`s: total active clients, projects in progress, outstanding invoices, this month's revenue.
- `RecentActivityFeed`: latest onboarding submissions, invoice payments, new projects.
- `UpcomingDeadlines`: projects nearing their deadline.
- `QuickActions`: shortcuts to New Project / New Invoice.

### E. Earnings Analysis
- `EarningsOverview`: total revenue, this month vs last month, average invoice value.
- `RevenueChart`: trend over time (monthly).
- `RevenueByClientChart`: which clients contribute most.
- `RevenueByServiceChart`: if services are tagged, revenue split by service type.
- `EarningsFilters`: date range selection.

---

## 6. Admin Shell vs Public Shell

Two separate layouts — do not let them share a Sidebar/Topbar:

- **Admin layout** (`app/(admin)/layout.tsx`): `Sidebar` (Dashboard/Clients/Invoices/Earnings nav) + `Topbar` (mock user, search). Assume "logged in" — a real auth system is out of scope for this template, but structure `UserMenu`/route grouping so real auth could be dropped in later without restructuring.
- **Public onboarding layout** (`app/(public)/onboard/[token]/layout.tsx`): minimal — agency logo, no nav, no internal links. It should not be possible for a client to accidentally navigate into the admin area from this shell.

---

## 7. State & Data Access Pattern

- All admin pages read through `data/queries/*` functions — never import mock JSON directly inside a component. This is what makes swapping mock data for a real API/DB later a one-folder change.
- Same for writes: `NewProjectForm` calls `createProject()` from `data/mutations/`, not a raw state update.
- Cross-page state (e.g., "which client is currently selected for invoicing") can live in a small Context or Zustand store in `lib/` — don't prop-drill across route boundaries.

---

## 8. Build Order (suggested, for Claude Code CLI)

1. Define `types/` for Client, Project, Invoice, Onboarding submission
2. Build `data/mock/*.json` conforming to those types
3. Build `data/queries/` and `data/mutations/` functions
4. Build `ui/` primitives (or reuse from landing page if monorepo)
5. Build `admin/` shell (Sidebar, Topbar) + root admin layout
6. Build Dashboard page
7. Build Clients page + detail view
8. Build Project creation + shareable link generation
9. Build the public onboarding route (form + tracker states)
10. Build Invoice generation flow
11. Build Earnings analysis page
12. Polish: status badge consistency, empty states, responsive pass

---

## 9. Definition of Done

- [ ] Admin and public experiences use fully separate layouts/components
- [ ] No component imports mock JSON directly — all data access goes through `data/queries` or `data/mutations`
- [ ] Project status drives which view the public link shows (form vs. tracker) — single route, conditional render
- [ ] Every list/table page (Clients, Invoices) supports filtering
- [ ] Invoice preview is print/PDF-friendly
- [ ] Earnings page renders at least 2 distinct chart types from mock data
- [ ] No component file exceeds ~150 lines
- [ ] Status enums (client status, project status, invoice status) defined once in `types/` and reused everywhere — no magic strings
