import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getClients } from "@/data/queries/getClients";
import { ROUTES } from "@/lib/constants";
import { NewProjectForm } from "@/components/project-onboarding/NewProjectForm";

export default async function NewProjectPage() {
  const clients = await getClients();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        href={ROUTES.DASHBOARD}
        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors font-semibold"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Dashboard</span>
      </Link>

      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
          Create New Project
        </h1>
        <p className="text-xs text-slate-500 mt-1 font-normal text-pretty">
          Set up a client sprint and generate a private token-based link for onboarding & milestone tracking.
        </p>
      </div>

      <NewProjectForm clients={clients} />
    </div>
  );
}
