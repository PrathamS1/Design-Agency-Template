import * as React from "react";
import Link from "next/link";
import { Mail, Phone, Globe, Calendar, FilePlus2, FolderPlus, ArrowLeft } from "lucide-react";
import { Client } from "@/types/client";
import { formatDate } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { ClientStatusBadge } from "./ClientStatusBadge";

export interface ClientDetailHeaderProps {
  client: Client;
}

export const ClientDetailHeader: React.FC<ClientDetailHeaderProps> = ({ client }) => {
  return (
    <div className="space-y-6 pb-6 border-b border-slate-200">
      <Link
        href={ROUTES.CLIENTS}
        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors font-semibold"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to all clients</span>
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="h-14 w-14 rounded-2xl bg-slate-950 text-white font-bold text-xl flex items-center justify-center shrink-0 shadow-sm">
            {client.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-950 tracking-tight">{client.name}</h1>
              <ClientStatusBadge status={client.status} />
            </div>
            <p className="text-sm font-semibold text-slate-600 mt-0.5">{client.company}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-3 font-normal">
              <a
                href={`mailto:${client.email}`}
                className="flex items-center gap-1.5 hover:text-slate-950 transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{client.email}</span>
              </a>

              {client.phone && (
                <div className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" />
                  <span>{client.phone}</span>
                </div>
              )}

              {client.website && (
                <a
                  href={client.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-slate-950 transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{client.website.replace("https://", "")}</span>
                </a>
              )}

              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span className="tabular-nums">Client since {formatDate(client.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href={ROUTES.NEW_PROJECT}>
            <Button variant="outline" size="sm" className="gap-1.5 font-semibold">
              <FolderPlus className="h-4 w-4" />
              <span>New Sprint</span>
            </Button>
          </Link>

          <Link href={ROUTES.NEW_INVOICE}>
            <Button variant="primary" size="sm" className="gap-1.5 font-semibold shadow-sm">
              <FilePlus2 className="h-4 w-4" />
              <span>Generate Invoice</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
