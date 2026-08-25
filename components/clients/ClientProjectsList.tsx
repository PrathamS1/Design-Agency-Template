import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Project } from "@/types/project";
import { formatDate, formatCurrency } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";

export interface ClientProjectsListProps {
  projects: Project[];
}

export const ClientProjectsList: React.FC<ClientProjectsListProps> = ({ projects }) => {
  return (
    <Card className="border-slate-200 bg-white">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-bold text-slate-950">Associated Projects & Sprints</CardTitle>
        <Badge variant="neutral" size="sm" className="tabular-nums">{projects.length} Total</Badge>
      </CardHeader>

      <CardContent>
        {projects.length === 0 ? (
          <EmptyState title="No projects found" description="Create a project to generate a client onboarding link." />
        ) : (
          <div className="space-y-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-bold text-slate-950 truncate">{project.name}</h4>
                    <Badge variant={project.status === "Completed" ? "neutral" : "default"} size="sm">
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1 font-normal">{project.scope}</p>
                </div>

                <div className="flex items-center gap-4 text-xs shrink-0">
                  {project.budget && (
                    <span className="font-bold text-slate-950 tabular-nums">
                      {formatCurrency(project.budget)}
                    </span>
                  )}
                  <div className="flex items-center gap-1 text-slate-500 font-medium">
                    <Calendar className="h-3.5 w-3.5" />
                    <span className="tabular-nums">Due {formatDate(project.deadline)}</span>
                  </div>

                  <Link
                    href={ROUTES.PROJECT_DETAIL(project.id)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-950 hover:text-white text-slate-700 transition-colors shadow-2xs"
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
