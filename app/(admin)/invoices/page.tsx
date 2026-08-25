import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { getInvoices } from "@/data/queries/getInvoices";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { InvoiceTable } from "@/components/invoices/InvoiceTable";

export default async function InvoicesPage() {
  const invoices = await getInvoices();

  return (
    <div className="space-y-6 max-w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
            Invoices & Receivables
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-normal text-pretty">
            Generate printable PDF invoices, record wire transfers, and track client billing history.
          </p>
        </div>

        <Link href={ROUTES.NEW_INVOICE}>
          <Button variant="primary" size="sm" className="gap-2 font-semibold shadow-sm">
            <PlusCircle className="h-4 w-4" />
            <span>Create Invoice</span>
          </Button>
        </Link>
      </div>

      <InvoiceTable initialInvoices={invoices} />
    </div>
  );
}
