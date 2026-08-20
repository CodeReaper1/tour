import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { availability } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/nalichnosti")({
  component: AdminAvailability,
});

function AdminAvailability() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Управление на наличностите</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Капацитет и свободни места по дати и часове.
          </p>
        </div>
        <Button onClick={() => toast.success("Нов час беше добавен в графика.")}>Добави час</Button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Дата</TableHead>
              <TableHead>Час</TableHead>
              <TableHead>Капацитет</TableHead>
              <TableHead>Резервирани</TableHead>
              <TableHead>Свободни</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {availability.map((a) => {
              const free = a.capacity - a.booked;
              return (
                <TableRow key={`${a.date}-${a.time}`}>
                  <TableCell>{a.date}</TableCell>
                  <TableCell className="font-semibold">{a.time}</TableCell>
                  <TableCell>{a.capacity}</TableCell>
                  <TableCell>{a.booked}</TableCell>
                  <TableCell>{free}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        a.status === "Изчерпано"
                          ? "destructive"
                          : a.status === "Блокиран"
                            ? "secondary"
                            : "default"
                      }
                    >
                      {a.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="space-x-1 text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast.info("Редактиране на часа.")}
                    >
                      Редактирай
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast.success("Часът беше блокиран за резервации.")}
                    >
                      Блокирай часа
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast.success("Капацитетът беше променен.")}
                    >
                      Промени капацитета
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
