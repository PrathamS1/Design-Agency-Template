import * as React from "react";
import Link from "next/link";
import { PlusCircle, FilePlus2, Users } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const QuickActions: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link href={ROUTES.NEW_PROJECT}>
        <Button variant="primary" size="sm" className="gap-2 font-semibold shadow-sm">
          <PlusCircle className="h-4 w-4" />
          <span>New Project & Link</span>
        </Button>
      </Link>

      <Link href={ROUTES.NEW_INVOICE}>
        <Button variant="secondary" size="sm" className="gap-2 font-semibold">
          <FilePlus2 className="h-4 w-4" />
          <span>Create Invoice</span>
        </Button>
      </Link>

      <Link href={ROUTES.CLIENTS}>
        <Button variant="outline" size="sm" className="gap-2 font-semibold">
          <Users className="h-4 w-4" />
          <span>View Clients</span>
        </Button>
      </Link>
    </div>
  );
};
