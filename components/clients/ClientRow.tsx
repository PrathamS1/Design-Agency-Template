import * as React from "react";
import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import { Client } from "@/types/client";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { TableRow, TableCell } from "@/components/ui/Table";
import { ClientStatusBadge } from "./ClientStatusBadge";

export interface ClientRowProps {
  client: Client;
}

export const ClientRow: React.FC<ClientRowProps> = ({ client }) => {
  return (
    <TableRow className="group cursor-pointer">
      {/* Name & Email */}
      <TableCell>
        <Link href={ROUTES.CLIENT_DETAIL(client.id)} className="block">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 font-bold text-xs flex items-center justify-center shrink-0 group-hover:bg-slate-950 group-hover:text-white transition-colors">
              {client.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <span className="font-bold text-slate-950 group-hover:text-slate-900 transition-colors block">
                {client.name}
              </span>
              <span className="text-xs text-slate-500 font-normal">{client.email}</span>
            </div>
          </div>
        </Link>
      </TableCell>

      {/* Company */}
      <TableCell>
        <span className="font-semibold text-slate-800">{client.company}</span>
      </TableCell>

      {/* Status */}
      <TableCell>
        <ClientStatusBadge status={client.status} />
      </TableCell>

      {/* Active Projects */}
      <TableCell>
        <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
          <FolderKanban className="h-3.5 w-3.5 text-slate-400" />
          <span className="tabular-nums">{client.activeProjectsCount || 0} active</span>
        </div>
      </TableCell>

      {/* Total Billed */}
      <TableCell>
        <span className="font-bold text-slate-950 tabular-nums">
          {formatCurrency(client.totalBilled || 0)}
        </span>
      </TableCell>

      {/* Date */}
      <TableCell className="text-xs text-slate-500 tabular-nums">
        {formatDate(client.createdAt)}
      </TableCell>

      {/* Arrow Link */}
      <TableCell className="text-right">
        <Link
          href={ROUTES.CLIENT_DETAIL(client.id)}
          className="p-1.5 text-slate-400 group-hover:text-slate-950 rounded-lg hover:bg-slate-100 transition-colors inline-block"
        >
          <ArrowRight className="h-4 w-4" />
        </Link>
      </TableCell>
    </TableRow>
  );
};
