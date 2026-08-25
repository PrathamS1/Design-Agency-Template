import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getClients } from "@/data/queries/getClients";
import { getProjects } from "@/data/queries/getProjects";
import { ROUTES } from "@/lib/constants";
import { NewInvoiceForm } from "@/components/invoices/NewInvoiceForm";

export default async function NewInvoicePage() {
  const [clients, projects] = await Promise.all([
    getClients(),
    getProjects(),
  ]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        href={ROUTES.INVOICES}
        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors font-semibold"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Invoices</span>
      </Link>

      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
          Generate New Invoice
        </h1>
        <p className="text-xs text-slate-500 mt-1 font-normal text-pretty">
          Draft a branded invoice for design retainers, milestone deliverables, or sprint completions.
        </p>
      </div>

      <NewInvoiceForm clients={clients} projects={projects} />
    </div>
  );
}
