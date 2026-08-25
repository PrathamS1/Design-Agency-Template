import { notFound } from "next/navigation";
import { getClientById } from "@/data/queries/getClientById";
import { getProjects } from "@/data/queries/getProjects";
import { ClientDetailHeader } from "@/components/clients/ClientDetailHeader";
import { ClientProjectsList } from "@/components/clients/ClientProjectsList";
import { ClientNotes } from "@/components/clients/ClientNotes";

interface ClientPageProps {
  params: Promise<{ clientId: string }>;
}

export default async function ClientDetailPage({ params }: ClientPageProps) {
  const { clientId } = await params;
  const [client, projects] = await Promise.all([
    getClientById(clientId),
    getProjects({ clientId }),
  ]);

  if (!client) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <ClientDetailHeader client={client} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2">
          <ClientProjectsList projects={projects} />
        </div>
        <div className="lg:col-span-1">
          <ClientNotes notes={client.notes} />
        </div>
      </div>
    </div>
  );
}
