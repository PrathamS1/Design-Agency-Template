"use client";

import * as React from "react";
import { Client } from "@/types/client";
import { Table, TableHeader, TableRow, TableHead, TableBody } from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { ClientFilters } from "./ClientFilters";
import { ClientRow } from "./ClientRow";

export interface ClientsTableProps {
  initialClients: Client[];
}

export const ClientsTable: React.FC<ClientsTableProps> = ({ initialClients }) => {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("All");

  const counts = React.useMemo(() => {
    return {
      all: initialClients.length,
      active: initialClients.filter((c) => c.status === "Active").length,
      lead: initialClients.filter((c) => c.status === "Lead").length,
      past: initialClients.filter((c) => c.status === "Past").length,
    };
  }, [initialClients]);

  const filteredClients = React.useMemo(() => {
    return initialClients.filter((client) => {
      const matchesStatus = statusFilter === "All" || client.status === statusFilter;
      const query = search.toLowerCase();
      const matchesSearch =
        !search ||
        client.name.toLowerCase().includes(query) ||
        client.company.toLowerCase().includes(query) ||
        client.email.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [initialClients, search, statusFilter]);

  return (
    <div className="space-y-4">
      <ClientFilters
        search={search}
        onSearchChange={setSearch}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        counts={counts}
      />

      {filteredClients.length === 0 ? (
        <EmptyState
          title="No clients match your filter"
          description="Try clearing search keywords or switching client status tabs."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearch("");
            setStatusFilter("All");
          }}
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client & Contact</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Projects</TableHead>
              <TableHead>Total Billed</TableHead>
              <TableHead>Added Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredClients.map((client) => (
              <ClientRow key={client.id} client={client} />
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};
