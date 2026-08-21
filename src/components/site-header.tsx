import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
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

  const languageSelect = (
    <Select value={lang} onValueChange={setLang}>
      <SelectTrigger className="h-9 w-[124px]" aria-label="Език">
        <SelectValue placeholder="Език" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="bg">Български</SelectItem>
        <SelectItem value="en">Английски</SelectItem>
      </SelectContent>
    </Select>
  );

  const currencySelect = (
    <Select value={currency} onValueChange={setCurrency}>
      <SelectTrigger className="h-9 w-[96px]" aria-label="Валута">
        <SelectValue placeholder="Валута" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="eur">EUR €</SelectItem>
        <SelectItem value="bgn">BGN лв.</SelectItem>
      </SelectContent>
    </Select>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      {/* Three equal-weight tracks: the 1fr sides balance each other, which is what
          keeps the centre track — the wordmark — optically centred in the bar. */}
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4">
        {/* Always a grid item, even when the nav inside is hidden: `hidden` on the
            <nav> itself would drop it from the grid and land the wordmark in the
            left-hand track instead of the centre one. */}
        <div className="flex min-w-0 items-center justify-start">
          <nav className="hidden items-center gap-4 xl:flex" aria-label="Основна навигация">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground [&.active]:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link
          to="/"
          className="justify-self-center whitespace-nowrap font-display text-2xl tracking-tight text-foreground"
        >
          Venture Tours
        </Link>

        <div className="flex items-center justify-end gap-3">
          {/* Below xl these move into the mobile sheet, so the right-hand track stays
              narrow enough not to shove the wordmark off centre. */}
          <div className="hidden items-center gap-2 xl:flex">
            {languageSelect}
            {currencySelect}
          </div>
          <Button
            asChild
            className="hidden rounded-full px-6 text-xs font-semibold uppercase tracking-widest md:inline-flex"
          >
            <Link to="/rezervaciya">Резервирай тур</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={open ? "Затвори менюто" : "Отвори менюто"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 py-3 xl:hidden">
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
            <div className="mt-3 flex items-center gap-2 px-3">
              {languageSelect}
              {currencySelect}
            </div>
            <Button asChild className="mt-3 rounded-full">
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
