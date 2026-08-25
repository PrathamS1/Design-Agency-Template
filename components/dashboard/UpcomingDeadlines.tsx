import * as React from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { Project } from "@/types/project";
import { formatDate } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";

export interface UpcomingDeadlinesProps {
  projects: Project[];
}

export const UpcomingDeadlines: React.FC<UpcomingDeadlinesProps> = ({ projects }) => {
  const activeProjects = projects
    .filter((p) => p.status !== "Completed")
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5);

  const getStatusVariant = (status: Project["status"]) => {
    switch (status) {
      case "In Progress":
        return "warning";
      case "Review":
        return "purple";
      case "Onboarded":
        return "success";
      case "Awaiting Onboarding":
        return "neutral";
      default:
        return "default";
    }
  };

  return (
    <Card className="border-slate-200 bg-white flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-bold text-slate-950">Upcoming Sprint Milestones</CardTitle>
        <Link href={ROUTES.CLIENTS} className="text-xs text-slate-600 hover:text-slate-950 font-semibold">
          View all
        </Link>
      </CardHeader>

      <CardContent className="flex-1">
        {activeProjects.length === 0 ? (
          <EmptyState title="No active deadlines" description="All current projects are completed." />
        ) : (
          <div className="space-y-3">
            {activeProjects.map((prj) => (
              <div
                key={prj.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-colors flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-950 truncate">{prj.name}</span>
                    <Badge variant={getStatusVariant(prj.status)} size="sm">
                      {prj.status}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-slate-500 block truncate font-medium">
                    {prj.clientCompany}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-right shrink-0">
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    <span className="tabular-nums">{formatDate(prj.deadline)}</span>
                  </div>
                  <Link
                    href={ROUTES.PROJECT_DETAIL(prj.id)}
                    className="p-1 text-slate-400 hover:text-slate-950 rounded hover:bg-slate-200/70 transition-colors"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
