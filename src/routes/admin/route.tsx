import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import {
  CalendarDays,
  CalendarRange,
  Compass,
  LayoutDashboard,
  Settings,
  Ticket,
  Users,
  ClipboardList,
  Map,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Административен панел | Venture Tours" },
      {
        name: "description",
        content:
          "Управление на резервации, наличности, промо кодове и клиенти на Venture Tours.",
      },
      { property: "og:title", content: "Административен панел | Venture Tours" },
      { property: "og:description", content: "Табло за управление на резервациите." },
    ],
  }),
  component: AdminLayout,
});

const items = [
  { to: "/admin", label: "Табло", icon: LayoutDashboard, exact: true },
  { to: "/admin/rezervacii", label: "Резервации", icon: ClipboardList },
  { to: "/admin/turove", label: "Турове", icon: Map },
  { to: "/admin/nalichnosti", label: "Наличности", icon: CalendarRange },
  { to: "/admin/promo-kodove", label: "Промо кодове", icon: Ticket },
  { to: "/admin/klienti", label: "Клиенти", icon: Users },
  { to: "/admin/kalendar", label: "Календар", icon: CalendarDays },
  { to: "/admin/nastroyki", label: "Настройки", icon: Settings },
] as const;

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-64 shrink-0 flex-col bg-sidebar p-4 text-sidebar-foreground lg:flex">
        <Link to="/" className="flex items-center gap-2 px-2 py-3 font-display text-lg font-bold">
          <Compass className="h-5 w-5 text-sidebar-primary" aria-hidden="true" />
          Venture Tours
        </Link>
        <p className="px-2 pb-4 text-xs text-sidebar-foreground/70">Административен панел</p>
        <nav className="flex flex-col gap-1" aria-label="Админ навигация">
          {items.map((i) => (
            <Link
              key={i.to}
              to={i.to}
              activeOptions={{ exact: "exact" in i ? i.exact : false }}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/85 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground [&.active]:bg-sidebar-accent [&.active]:font-semibold [&.active]:text-sidebar-accent-foreground"
            >
              <i.icon className="h-4 w-4" aria-hidden="true" />
              {i.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/"
          className="mt-auto rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground"
        >
          ← Към сайта
        </Link>
      </aside>

      <div className="flex-1">
        <div className="overflow-x-auto border-b border-border bg-sidebar px-3 py-2 lg:hidden">
          <nav className="flex gap-1" aria-label="Админ навигация">
            {items.map((i) => (
              <Link
                key={i.to}
                to={i.to}
                activeOptions={{ exact: "exact" in i ? i.exact : false }}
                className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-sidebar-foreground/85 [&.active]:bg-sidebar-accent [&.active]:text-sidebar-accent-foreground"
              >
                {i.label}
              </Link>
            ))}
          </nav>
        </div>
        <main className="mx-auto max-w-6xl px-4 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
