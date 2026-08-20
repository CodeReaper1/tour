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
import { tours } from "@/lib/tours-data";

export const Route = createFileRoute("/admin/turove")({
  component: AdminTours,
});

function AdminTours() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Турове</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Цени, продължителност и капацитет на предлаганите преживявания.
          </p>
        </div>
        <Button onClick={() => toast.info("Формата за нов тур ще се отвори тук.")}>
          Добави тур
        </Button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Тур</TableHead>
              <TableHead>Категория</TableHead>
              <TableHead>Цена</TableHead>
              <TableHead>Продължителност</TableHead>
              <TableHead>Капацитет</TableHead>
              <TableHead>Оценка</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tours.map((t) => (
              <TableRow key={t.slug}>
                <TableCell className="font-medium">{t.name}</TableCell>
                <TableCell>{t.category}</TableCell>
                <TableCell>От €{t.priceFrom}</TableCell>
                <TableCell>{t.duration}</TableCell>
                <TableCell>{t.capacity} гости</TableCell>
                <TableCell>
                  {t.rating.toFixed(1)} · {t.reviews} отзива
                </TableCell>
                <TableCell>
                  <Badge>Активен</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toast.info(`Редактиране на „${t.name}“.`)}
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
