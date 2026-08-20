import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { customers } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/klienti")({
  component: AdminCustomers,
});

function AdminCustomers() {
  const [query, setQuery] = useState("");
  const rows = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Клиенти</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        История на резервациите и обща стойност на всеки клиент.
      </p>

      <Input
        className="mt-6 max-w-sm"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Търсене по име или имейл"
        aria-label="Търсене на клиенти"
      />

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Клиент</TableHead>
              <TableHead>Имейл</TableHead>
              <TableHead>Телефон</TableHead>
              <TableHead>Резервации</TableHead>
              <TableHead>Общо похарчено</TableHead>
              <TableHead>Последна резервация</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-12 text-center text-muted-foreground">
                  Няма намерени клиенти по това търсене.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((c) => (
                <TableRow key={c.email}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.phone}</TableCell>
                  <TableCell>{c.bookings}</TableCell>
                  <TableCell>€{c.spent}</TableCell>
                  <TableCell>{c.last}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
