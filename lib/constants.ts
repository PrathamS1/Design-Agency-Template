/**
 * Application routes and status constants.
 */
export const ROUTES = {
  // Marketing / Public routes
  HOME: "/",
  ABOUT: "/about",
  SERVICES: "/services",
  PROCESS: "/process",
  PRICING: "/pricing",
  CONTACT: "/contact",

  // Admin Portal routes
  DASHBOARD: "/dashboard",
  CLIENTS: "/clients",
  CLIENT_DETAIL: (id: string) => `/clients/${id}`,
  PROJECTS: "/projects",
  NEW_PROJECT: "/projects/new",
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
  INVOICES: "/invoices",
  NEW_INVOICE: "/invoices/new",
  EARNINGS: "/earnings",

  // Public Client route
  ONBOARD: (token: string) => `/onboard/${token}`,
} as const;

export const CLIENT_STATUS = {
  LEAD: "Lead",
  ACTIVE: "Active",
  PAST: "Past",
} as const;

export const PROJECT_STATUS = {
  AWAITING_ONBOARDING: "Awaiting Onboarding",
  ONBOARDED: "Onboarded",
  IN_PROGRESS: "In Progress",
  REVIEW: "Review",
  COMPLETED: "Completed",
} as const;

export const INVOICE_STATUS = {
  DRAFT: "Draft",
  SENT: "Sent",
  PAID: "Paid",
  OVERDUE: "Overdue",
} as const;

export const BUDGET_RANGES = [
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000+",
] as const;

export const TIMELINE_OPTIONS = [
  "1-2 Weeks (Urgent)",
  "3-4 Weeks (Standard)",
  "1-2 Months (Comprehensive)",
  "Flexible / Ongoing",
] as const;
