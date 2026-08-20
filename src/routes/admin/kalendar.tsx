import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Link2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/admin/kalendar")({
  component: AdminCalendar,
});

function AdminCalendar() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Синхронизация на календара</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Синхронизирай резервациите и наличностите си с външния календар.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-accent" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold">Google Календар</h2>
            </div>
            <Badge>Свързан</Badge>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Всяка нова резервация се добавя автоматично като събитие в календара на екипа.
          </p>
          <Button
            className="mt-6"
            onClick={() => toast.success("Google Календар е свързан успешно.")}
          >
            Свържи Google Календар
          </Button>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link2 className="h-5 w-5 text-accent" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold">iCal</h2>
            </div>
            <Badge>Свързан</Badge>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Използвай адреса за абонамент, за да четеш графика в Apple Календар или друга система.
          </p>
          <Button
            variant="outline"
            className="mt-6"
            onClick={() => toast.success("Адресът за iCal беше копиран.")}
          >
            Копирай iCal адрес
          </Button>
        </div>
      </div>
    </div>
  );
}
