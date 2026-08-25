import * as React from "react";
import {
  FileText,
  CreditCard,
  Send,
  FolderPlus,
  RefreshCw,
  UserPlus,
} from "lucide-react";
import { ActivityItem } from "@/types/activity";
import { formatRelativeTime } from "@/lib/formatters";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";

const iconMap = {
  project_created: FolderPlus,
  onboarding_submitted: FileText,
  invoice_sent: Send,
  invoice_paid: CreditCard,
  status_changed: RefreshCw,
  client_created: UserPlus,
};

export interface RecentActivityFeedProps {
  activities: ActivityItem[];
}

export const RecentActivityFeed: React.FC<RecentActivityFeedProps> = ({ activities }) => {
  return (
    <Card className="border-slate-200 bg-white flex flex-col h-full">
      <CardHeader>
        <CardTitle className="text-sm font-bold text-slate-950">Recent Activity</CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        {activities.length === 0 ? (
          <EmptyState title="No recent activity" description="Activities will show up as projects and invoices update." />
        ) : (
          <div className="space-y-4">
            {activities.map((act) => {
              const Icon = iconMap[act.type] || FileText;
              return (
                <div key={act.id} className="flex items-start gap-3 text-xs pb-3.5 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="h-8 w-8 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 truncate">{act.title}</span>
                      <span className="text-[11px] text-slate-400 shrink-0 font-medium">
                        {formatRelativeTime(act.timestamp)}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs mt-0.5 leading-snug font-normal text-pretty">{act.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
