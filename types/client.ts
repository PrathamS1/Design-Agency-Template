/**
 * Client data model types.
 */

export type ClientStatus = "Lead" | "Active" | "Past";

export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  status: ClientStatus;
  createdAt: string;
  notes: string;
  phone?: string;
  website?: string;
  totalBilled?: number;
  activeProjectsCount?: number;
}
