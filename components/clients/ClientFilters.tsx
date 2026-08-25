"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Tabs } from "@/components/ui/Tabs";

export interface ClientFiltersProps {
  search: string;
  onSearchChange: (val: string) => void;
  status: string;
  onStatusChange: (val: string) => void;
  counts: { all: number; active: number; lead: number; past: number };
}

export const ClientFilters: React.FC<ClientFiltersProps> = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  counts,
}) => {
  const tabs = [
    { id: "All", label: "All Clients", count: counts.all },
    { id: "Active", label: "Active", count: counts.active },
    { id: "Lead", label: "Leads", count: counts.lead },
    { id: "Past", label: "Past", count: counts.past },
  ];

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={status} onChange={onStatusChange} />

      {/* Search Bar */}
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Filter by name, company, email..."
          className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-colors shadow-2xs"
        />
      </div>
    </div>
  );
};
