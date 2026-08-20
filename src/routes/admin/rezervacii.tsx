import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { adminBookings, type BookingStatus } from "@/lib/admin-data";
import { tours } from "@/lib/tours-data";

export const Route = createFileRoute("/admin/rezervacii")({
  component: AdminBookings,
});

const statusVariant: Record<BookingStatus, "default" | "secondary" | "destructive" | "outline"> = {
  Потвърдена: "default",
  Чакаща: "secondary",
  Отказана: "destructive",
  Приключена: "outline",
};

function AdminBookings() {
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const [tour, setTour] = useState("all");
  const [status, setStatus] = useState("all");

  const rows = adminBookings.filter(
    (b) =>
      (b.customer.toLowerCase().includes(query.toLowerCase()) ||
        b.ref.toLowerCase().includes(query.toLowerCase())) &&
      (!date || b.date === date) &&
      (tour === "all" || b.tour === tour) &&
      (status === "all" || b.status === status),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Резервации</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Всички резервации с текущия им статус и плащане.
          </p>
        </div>
        <Button onClick={() => toast.success("Файлът с резервациите е готов за изтегляне.")}>
          <Download className="mr-2 h-4 w-4" aria-hidden="true" /> Експортирай
        </Button>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Търсене по клиент или номер"
          aria-label="Търсене"
        />
        <Input
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="Дата (дд.мм.гггг)"
          aria-label="Дата"
        />
        <Select value={tour} onValueChange={setTour}>
          <SelectTrigger aria-label="Тур">
            <SelectValue placeholder="Тур" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Всички турове</SelectItem>
            {tours.map((t) => (
              <SelectItem key={t.slug} value={t.name}>
                {t.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger aria-label="Статус">
            <SelectValue placeholder="Статус" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Всички статуси</SelectItem>
            {["Потвърдена", "Чакаща", "Отказана", "Приключена"].map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Номер</TableHead>
              <TableHead>Клиент</TableHead>
              <TableHead>Тур</TableHead>
              <TableHead>Дата</TableHead>
              <TableHead>Час</TableHead>
              <TableHead>Гости</TableHead>
              <TableHead>Сума</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Плащане</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} className="py-12 text-center text-muted-foreground">
                  Няма резервации, които да отговарят на избраните филтри.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((b) => (
                <TableRow key={b.ref}>
                  <TableCell className="font-mono text-xs">{b.ref}</TableCell>
                  <TableCell className="font-medium">{b.customer}</TableCell>
                  <TableCell className="max-w-[220px] truncate">{b.tour}</TableCell>
                  <TableCell>{b.date}</TableCell>
                  <TableCell>{b.time}</TableCell>
                  <TableCell>{b.guests}</TableCell>
                  <TableCell>€{b.amount}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[b.status]}>{b.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{b.payment}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast.info(`Отваряме резервация ${b.ref}.`)}
                    >
                      Детайли
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
