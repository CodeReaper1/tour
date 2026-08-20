import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { todaySchedule } from "@/lib/admin-data";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

const stats = [
  { label: "Резервации днес", value: "14", hint: "+3 спрямо вчера" },
  { label: "Предстоящи резервации", value: "62", hint: "следващите 14 дни" },
  { label: "Приходи", value: "€4 380", hint: "този месец" },
  { label: "Свободен капацитет", value: "32%", hint: "за днес" },
  { label: "Отказани резервации", value: "2", hint: "този месец" },
];

function Dashboard() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Табло</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Обобщение на дейността за днес, 19 август 2026 г.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-2 font-display text-2xl font-bold">{s.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.hint}</p>
          </div>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-display text-xl font-bold">Днешен график</h2>
        <ul className="mt-5 divide-y divide-border">
          {todaySchedule.map((s) => {
            const full = s.booked >= s.capacity;
            return (
              <li key={s.time} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                <span className="w-14 font-semibold">{s.time}</span>
                <span className="flex-1">{s.tour}</span>
                <span className="text-muted-foreground">
                  {s.booked} / {s.capacity}
                </span>
                {full ? (
                  <Badge variant="destructive">ИЗЧЕРПАНО</Badge>
                ) : (
                  <Badge variant="secondary">{s.capacity - s.booked} свободни места</Badge>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
