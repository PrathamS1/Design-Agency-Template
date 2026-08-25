import { Client } from "@/types/client";
import { Project } from "@/types/project";
import { Invoice } from "@/types/invoice";
import { ActivityItem } from "@/types/activity";

import initialClients from "./mock/clients.json";
import initialProjects from "./mock/projects.json";
import initialInvoices from "./mock/invoices.json";
import initialActivity from "./mock/activity.json";

// Persistent global store across SSR and dev server module reloads
interface GlobalStore {
  clients: Client[];
  projects: Project[];
  invoices: Invoice[];
  activity: ActivityItem[];
  initialized: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var __vanguardGlobalStore: GlobalStore | undefined;
}

if (!globalThis.__vanguardGlobalStore) {
  globalThis.__vanguardGlobalStore = {
    clients: initialClients as unknown as Client[],
    projects: initialProjects as unknown as Project[],
    invoices: initialInvoices as unknown as Invoice[],
    activity: initialActivity as unknown as ActivityItem[],
    initialized: false,
  };
}

const STORAGE_KEYS = {
  CLIENTS: "vanguard_clients_store",
  PROJECTS: "vanguard_projects_store",
  INVOICES: "vanguard_invoices_store",
  ACTIVITY: "vanguard_activity_store",
};

function isClient(): boolean {
  return typeof window !== "undefined";
}

export function initStore(): void {
  if (!isClient()) return;

  try {
    const storedClients = localStorage.getItem(STORAGE_KEYS.CLIENTS);
    if (storedClients) {
      globalThis.__vanguardGlobalStore!.clients = JSON.parse(storedClients);
    } else {
      localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(globalThis.__vanguardGlobalStore!.clients));
    }

    const storedProjects = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    if (storedProjects) {
      globalThis.__vanguardGlobalStore!.projects = JSON.parse(storedProjects);
    } else {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(globalThis.__vanguardGlobalStore!.projects));
    }

    const storedInvoices = localStorage.getItem(STORAGE_KEYS.INVOICES);
    if (storedInvoices) {
      globalThis.__vanguardGlobalStore!.invoices = JSON.parse(storedInvoices);
    } else {
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(globalThis.__vanguardGlobalStore!.invoices));
    }

    const storedActivity = localStorage.getItem(STORAGE_KEYS.ACTIVITY);
    if (storedActivity) {
      globalThis.__vanguardGlobalStore!.activity = JSON.parse(storedActivity);
    } else {
      localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(globalThis.__vanguardGlobalStore!.activity));
    }
  } catch (e) {
    console.warn("Storage sync fallback to global memory", e);
  }
}

export function getStoreClients(): Client[] {
  initStore();
  return [...globalThis.__vanguardGlobalStore!.clients];
}

export function setStoreClients(clients: Client[]): void {
  globalThis.__vanguardGlobalStore!.clients = clients;
  if (isClient()) {
    try {
      localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(clients));
    } catch {}
  }
}

export function getStoreProjects(): Project[] {
  initStore();
  return [...globalThis.__vanguardGlobalStore!.projects];
}

export function setStoreProjects(projects: Project[]): void {
  globalThis.__vanguardGlobalStore!.projects = projects;
  if (isClient()) {
    try {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    } catch {}
  }
}

export function getStoreInvoices(): Invoice[] {
  initStore();
  return [...globalThis.__vanguardGlobalStore!.invoices];
}

export function setStoreInvoices(invoices: Invoice[]): void {
  globalThis.__vanguardGlobalStore!.invoices = invoices;
  if (isClient()) {
    try {
      localStorage.setItem(STORAGE_KEYS.INVOICES, JSON.stringify(invoices));
    } catch {}
  }
}

export function getStoreActivity(): ActivityItem[] {
  initStore();
  return [...globalThis.__vanguardGlobalStore!.activity];
}

export function setStoreActivity(activity: ActivityItem[]): void {
  globalThis.__vanguardGlobalStore!.activity = activity;
  if (isClient()) {
    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(activity));
    } catch {}
  }
}
