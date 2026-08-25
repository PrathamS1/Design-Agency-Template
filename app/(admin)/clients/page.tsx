import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { getClients } from "@/data/queries/getClients";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { ClientsTable } from "@/components/clients/ClientsTable";

export default async function ClientsPage() {
  const clients = await getClients();

  return (
    <div className="space-y-6 max-w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
            Client Directory
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-normal text-pretty">
            Manage your partner relationships, sprint accounts, and active engagements.
          </p>
        </div>

        <Link href={ROUTES.NEW_PROJECT}>
          <Button variant="primary" size="sm" className="gap-2 font-semibold shadow-sm">
            <PlusCircle className="h-4 w-4" />
            <span>Onboard New Client</span>
          </Button>
        </Link>
      </div>

      <ClientsTable initialClients={clients} />
    </div>
  );
}
