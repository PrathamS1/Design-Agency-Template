import * as React from "react";
import { InvoiceStatus } from "@/types/invoice";
import { Badge } from "@/components/ui/Badge";

export interface InvoiceStatusBadgeProps {
  status: InvoiceStatus;
}

export const InvoiceStatusBadge: React.FC<InvoiceStatusBadgeProps> = ({ status }) => {
  switch (status) {
    case "Paid":
      return (
        <Badge variant="success" size="sm" dot>
          Paid
        </Badge>
      );
    case "Sent":
      return (
        <Badge variant="warning" size="sm" dot>
          Sent
        </Badge>
      );
    case "Draft":
      return (
        <Badge variant="neutral" size="sm" dot>
          Draft
        </Badge>
      );
    case "Overdue":
      return (
        <Badge variant="error" size="sm" dot>
          Overdue
        </Badge>
      );
    default:
      return <Badge size="sm">{status}</Badge>;
  }
};
