import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
import { adminPromoCodes } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/promo-kodove")({
  component: AdminPromo,
});

function AdminPromo() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Промо кодове</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Отстъпки за партньорски хотели, гидове и нови клиенти.
          </p>
        </div>
        <Button onClick={() => setOpen((v) => !v)}>Създай промо код</Button>
      </div>

      {open && (
        <form
          className="mt-6 grid gap-5 rounded-2xl border border-border bg-card p-6 md:grid-cols-3"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
            toast.success("Промо кодът беше създаден успешно.");
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="code">Код</Label>
            <Input id="code" placeholder="HOTEL10" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="type">Тип отстъпка</Label>
            <Select defaultValue="percent">
              <SelectTrigger id="type">
                <SelectValue placeholder="Избери тип" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percent">Процент</SelectItem>
                <SelectItem value="fixed">Фиксирана сума</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="amount">Размер на отстъпката</Label>
            <Input id="amount" placeholder="10" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="expires">Дата на изтичане</Label>
            <Input id="expires" placeholder="31.12.2026" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="max">Максимален брой използвания</Label>
            <Input id="max" placeholder="200" />
          </div>
          <div className="flex items-center gap-3 self-end pb-2">
            <Switch id="active" defaultChecked />
            <Label htmlFor="active">Активен</Label>
          </div>
          <div className="md:col-span-3">
            <Button type="submit">Запази промо кода</Button>
          </div>
        </form>
      )}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Код</TableHead>
              <TableHead>Отстъпка</TableHead>
              <TableHead>Използвания</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead>Валидност</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adminPromoCodes.map((p) => (
              <TableRow key={p.code}>
                <TableCell className="font-mono">{p.code}</TableCell>
                <TableCell>{p.discount}</TableCell>
                <TableCell>{p.uses}</TableCell>
                <TableCell>
                  <Badge variant={p.status === "Активен" ? "default" : "secondary"}>
                    {p.status}
                  </Badge>
                </TableCell>
                <TableCell>{p.valid}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toast.info(`Редактиране на код ${p.code}.`)}
                  >
                    Редактирай
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
