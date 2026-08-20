import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, Compass, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const nav = [
  { to: "/", label: "Начало" },
  { to: "/turove", label: "Турове" },
  { to: "/za-nas", label: "За нас" },
  { to: "/vaprosi", label: "Често задавани въпроси" },
  { to: "/kontakti", label: "Контакти" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("bg");
  const [currency, setCurrency] = useState("eur");

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center gap-6 px-4">
        <Link
          to="/"
          className="font-display text-3xl tracking-tight text-foreground sm:text-4xl"
        >
          Venture Tours
        </Link>

        <nav
          className="ml-6 hidden items-center gap-8 lg:flex"
          aria-label="Основна навигация"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground [&.active]:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden items-center gap-2 md:flex">
            <Select value={lang} onValueChange={setLang}>
              <SelectTrigger className="h-9 w-[92px]" aria-label="Език">
                <SelectValue placeholder="Език" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bg">Български</SelectItem>
                <SelectItem value="en">Английски</SelectItem>
              </SelectContent>
            </Select>
            <Select value={currency} onValueChange={setCurrency}>
              <SelectTrigger className="h-9 w-[86px]" aria-label="Валута">
                <SelectValue placeholder="Валута" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="eur">EUR €</SelectItem>
                <SelectItem value="bgn">BGN лв.</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            asChild
            className="hidden rounded-full px-6 text-xs font-semibold uppercase tracking-widest sm:inline-flex"
          >
            <Link to="/rezervaciya">Резервирай тур</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Затвори менюто" : "Отвори менюто"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 py-3 lg:hidden">
          <nav className="flex flex-col" aria-label="Мобилна навигация">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-foreground hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="mt-2 rounded-full">
              <Link to="/rezervaciya" onClick={() => setOpen(false)}>
                Резервирай тур
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
