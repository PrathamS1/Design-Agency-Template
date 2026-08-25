import * as React from "react";
import { ClientStatus } from "@/types/client";
import { Badge } from "@/components/ui/Badge";

export interface ClientStatusBadgeProps {
  status: ClientStatus;
}

export const ClientStatusBadge: React.FC<ClientStatusBadgeProps> = ({ status }) => {
  switch (status) {
    case "Active":
      return (
        <Badge variant="success" size="sm" dot>
          Active
        </Badge>
      );
    case "Lead":
      return (
        <Badge variant="warning" size="sm" dot>
          Lead
        </Badge>
      );
    case "Past":
      return (
        <Badge variant="neutral" size="sm" dot>
          Past
        </Badge>
      );
    default:
      return <Badge size="sm">{status}</Badge>;
  }
};
