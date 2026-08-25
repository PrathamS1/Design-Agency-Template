"use client";

import * as React from "react";
import { Project, ProjectStatus } from "@/types/project";
import { PROJECT_STATUS } from "@/lib/constants";
import { updateProjectStatus } from "@/data/mutations/updateProjectStatus";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";

export interface ProjectStatusUpdaterProps {
  project: Project;
}

export const ProjectStatusUpdater: React.FC<ProjectStatusUpdaterProps> = ({ project }) => {
  const [currentStatus, setCurrentStatus] = React.useState<ProjectStatus>(project.status);
  const [isUpdating, setIsUpdating] = React.useState(false);

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as ProjectStatus;
    setCurrentStatus(newStatus);
    setIsUpdating(true);
    await updateProjectStatus(project.id, newStatus);
    setIsUpdating(false);
  };

  const getStatusBadgeVariant = (status: ProjectStatus) => {
    switch (status) {
      case "In Progress":
        return "warning";
      case "Review":
        return "purple";
      case "Onboarded":
        return "success";
      case "Completed":
        return "neutral";
      default:
        return "default";
    }
  };

  return (
    <div className="flex items-center gap-3">
      <Badge variant={getStatusBadgeVariant(currentStatus)} size="md" dot>
        {currentStatus}
      </Badge>

      <div className="w-48">
        <Select
          value={currentStatus}
          onChange={handleStatusChange}
          disabled={isUpdating}
          className="text-xs py-1.5"
        >
          {Object.values(PROJECT_STATUS).map((status) => (
            <option key={status} value={status} className="bg-white text-slate-900">
              {status}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
};
