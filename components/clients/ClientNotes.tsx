import * as React from "react";
import { StickyNote } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";

export interface ClientNotesProps {
  notes: string;
}

export const ClientNotes: React.FC<ClientNotesProps> = ({ notes }) => {
  return (
    <Card className="border-slate-200 bg-white">
      <CardHeader className="flex flex-row items-center gap-2 pb-3">
        <StickyNote className="h-4 w-4 text-slate-900" />
        <CardTitle className="text-sm font-bold text-slate-950">Agency Internal Notes</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed font-sans text-pretty">
          {notes || "No internal notes recorded for this client yet."}
        </div>
      </CardContent>
    </Card>
  );
};
