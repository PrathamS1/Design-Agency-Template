import * as React from "react";
import { Client } from "@/types/client";
import { Project } from "@/types/project";
import { Select } from "@/components/ui/Select";

export interface ClientSelectorProps {
  clients: Client[];
  projects: Project[];
  selectedClientId: string;
  onClientChange: (clientId: string) => void;
  selectedProjectId?: string;
  onProjectChange: (projectId: string) => void;
}

export const ClientSelector: React.FC<ClientSelectorProps> = ({
  clients,
  projects,
  selectedClientId,
  onClientChange,
  selectedProjectId,
  onProjectChange,
}) => {
  const filteredProjects = projects.filter((p) => p.clientId === selectedClientId);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Select
        label="Bill To (Client)"
        value={selectedClientId}
        onChange={(e) => onClientChange(e.target.value)}
      >
        {clients.map((c) => (
          <option key={c.id} value={c.id} className="bg-white text-slate-900">
            {c.company} — {c.name}
          </option>
        ))}
      </Select>

      <Select
        label="Associated Project (Optional)"
        value={selectedProjectId || ""}
        onChange={(e) => onProjectChange(e.target.value)}
      >
        <option value="" className="bg-white text-slate-900">
          None / General Retainer
        </option>
        {filteredProjects.map((p) => (
          <option key={p.id} value={p.id} className="bg-white text-slate-900">
            {p.name}
          </option>
        ))}
      </Select>
    </div>
  );
};
