/**
 * Activity feed item types for dashboard.
 */

export type ActivityType =
  | "project_created"
  | "onboarding_submitted"
  | "invoice_sent"
  | "invoice_paid"
  | "status_changed"
  | "client_created";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  link?: string;
  clientId?: string;
  projectId?: string;
  invoiceId?: string;
}
