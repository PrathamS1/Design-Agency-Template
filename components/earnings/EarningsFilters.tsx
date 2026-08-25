"use client";

import * as React from "react";
import { Tabs } from "@/components/ui/Tabs";

export interface EarningsFiltersProps {
  period: string;
  onPeriodChange: (period: string) => void;
}

export const EarningsFilters: React.FC<EarningsFiltersProps> = ({
  period,
  onPeriodChange,
}) => {
  const tabs = [
    { id: "ytd", label: "Year to Date (2024)" },
    { id: "last_6_months", label: "Last 6 Months" },
    { id: "last_quarter", label: "Q4 2023" },
    { id: "all_time", label: "All Time" },
  ];

  return (
    <div className="flex items-center justify-between">
      <Tabs tabs={tabs} activeTab={period} onChange={onPeriodChange} />
    </div>
  );
};
