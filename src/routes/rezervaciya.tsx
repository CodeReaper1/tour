import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { bg } from "date-fns/locale";
import { format } from "date-fns";
import {
  CalendarDays,
  Check,
  CreditCard,
  Download,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import { toast } from "sonner";
import { PublicLayout } from "@/components/public-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { tours, slotsForDate, freeSeatsLabel, promoCodes, getTour } from "@/lib/tours-data";

type BookingSearch = { tur?: string };

export const Route = createFileRoute("/rezervaciya")({
  validateSearch: (search: Record<string, unknown>): BookingSearch =>
    typeof search["tur"] === "string" ? { tur: search["tur"] as string } : {},
  head: () => ({
    meta: [
      { title: "Резервирай тур | Venture Tours" },
      {
        name: "description",
        content:
          "Избери дата, час и брой гости, приложи промо код и плати сигурно онлайн за под две минути.",
      },
      { property: "og:title", content: "Резервирай тур | Venture Tours" },
      { property: "og:description", content: "Онлайн резервация с моментално потвърждение." },
    ],
  }),
  component: Booking,
});

const steps = ["Дата и гости", "Данни за клиента", "Плащане", "Потвърждение"];

function Booking() {
  const { tur } = Route.useSearch();
  const [tourSlug, setTourSlug] = useState(tur && getTour(tur) ? tur : tours[0]!.slug);
  const tour = getTour(tourSlug)!;

  const [step, setStep] = useState(0);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | null>(null);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<{ code: string; percent: number } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "България",
    notes: "",
    hotel: "",
    terms: false,
  });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [paying, setPaying] = useState(false);
  const [reference] = useState(
    () => `VT-${Math.floor(10000 + Math.random() * 89999).toString()}`,
  );

  const slots = useMemo(() => slotsForDate(date), [date]);
  const selectedSlot = slots.find((s) => s.time === time) ?? null;
  const guests = adults + children;

  const subtotal = adults * tour.priceFrom + children * tour.childPrice;
  const discount = promo ? (subtotal * promo.percent) / 100 : 0;
  const total = Math.max(0, subtotal - discount);
  const money = (n: number) => `€${n.toFixed(2).replace(/\.00$/, "")}`;

  function applyPromo() {
    const code = promoInput.trim().toUpperCase();
    const percent = promoCodes[code];
    if (!percent) {
      setPromo(null);
      setPromoError("Промо кодът е невалиден или е изтекъл.");
      return;
    }
    setPromo({ code, percent });
    setPromoError(null);
    toast.success(`Промо кодът е приложен — получаваш ${percent}% отстъпка.`);
  }

  function nextFromStep1() {
    if (!date) {
      toast.error("Моля, избери дата за твоето преживяване.");
      return;
    }
    if (!time || !selectedSlot) {
      toast.error("Моля, избери час за твоето преживяване.");
      return;
    }
    const free = selectedSlot.capacity - selectedSlot.booked;
    if (free <= 0) {
      toast.error("Този час вече не е наличен. Моля, избери друг час.");
      return;
    }
    if (guests > free) {
      toast.error("Наличността се промени. Моля, провери избраната резервация.");
      return;
    }
    setStep(1);
  }

  function nextFromStep2() {
    const next: Record<string, string | undefined> = {};
    if (!form.firstName.trim()) next["firstName"] = "Моля, попълни всички задължителни полета.";
    if (!form.lastName.trim()) next["lastName"] = "Моля, попълни всички задължителни полета.";
    if (!form.email.trim()) next["email"] = "Моля, попълни всички задължителни полета.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next["email"] = "Моля, въведи валиден имейл адрес.";
    if (!form.phone.trim()) next["phone"] = "Моля, попълни всички задължителни полета.";
    if (!form.terms)
      next["terms"] = "Моля, приеми общите условия и политиката за анулации, за да продължиш.";

    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      toast.error("Моля, попълни всички задължителни полета.");
      return;
    }
    setStep(2);
  }

  function pay() {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setStep(3);
      toast.success("Резервацията е потвърдена!");
    }, 1200);
  }

  return (
    <PublicLayout>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="font-display text-3xl font-bold md:text-4xl">Резервация</h1>

        <ol className="mt-6 grid gap-2 sm:grid-cols-4" aria-label="Стъпки на резервацията">
          {steps.map((label, i) => (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                i === step
                  ? "border-primary bg-primary text-primary-foreground"
                  : i < step
                    ? "border-success/40 bg-success/10 text-foreground"
                    : "border-border bg-card text-muted-foreground"
              }`}
              aria-current={i === step ? "step" : undefined}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold">
                {i < step ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>

        {step === 3 ? (
          <Confirmation
            reference={reference}
            tourName={tour.name}
            date={date}
            time={time}
            guests={guests}
            total={money(total)}
            firstName={form.firstName || "Гост"}
          />
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <div className="space-y-6">
              {step === 0 && (
                <>
                  <section className="rounded-2xl border border-border bg-card p-6">
                    <Label htmlFor="tour-select" className="text-sm">
                      Избери тур
                    </Label>
                    <Select
                      value={tourSlug}
                      onValueChange={(v) => {
                        setTourSlug(v);
                        setTime(null);
                      }}
                    >
                      <SelectTrigger id="tour-select" className="mt-2">
                        <SelectValue placeholder="Избери тур" />
                      </SelectTrigger>
                      <SelectContent>
                        {tours.map((t) => (
                          <SelectItem key={t.slug} value={t.slug}>
                            {t.name} — от €{t.priceFrom}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </section>

                  <section className="rounded-2xl border border-border bg-card p-6">
                    <h2 className="font-display text-xl font-bold">Избери дата</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Избери удобна дата и час за твоето преживяване.
                    </p>
                    <div className="mt-5 grid gap-8 md:grid-cols-[auto_1fr]">
                      <Calendar
                        mode="single"
                        locale={bg}
                        selected={date}
                        onSelect={(d) => {
                          setDate(d);
                          setTime(null);
                        }}
                        disabled={{ before: new Date() }}
                        className="rounded-xl border border-border p-3"
                      />
                      <div>
                        <h3 className="font-display text-base font-bold">Налични часове</h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Максимален капацитет: {tour.capacity} гости
                        </p>
                        <div className="mt-4 grid gap-3">
                          {slots.map((s) => {
                            const free = s.capacity - s.booked;
                            const soldOut = free <= 0;
                            return (
                              <button
                                key={s.time}
                                type="button"
                                disabled={soldOut}
                                onClick={() => setTime(s.time)}
                                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                                  time === s.time
                                    ? "border-primary bg-primary/5"
                                    : "border-border hover:bg-secondary"
                                } ${soldOut ? "cursor-not-allowed opacity-55" : ""}`}
                              >
                                <span className="font-semibold">{s.time}</span>
                                <span
                                  className={
                                    soldOut
                                      ? "text-destructive"
                                      : free < 3
                                        ? "text-warning-foreground"
                                        : "text-muted-foreground"
                                  }
                                >
                                  {freeSeatsLabel(free)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-2xl border border-border bg-card p-6">
                    <h2 className="font-display text-xl font-bold">Брой гости</h2>
                    <div className="mt-5 space-y-4">
                      <Counter
                        label="Възрастни"
                        hint={`€${tour.priceFrom} на гост`}
                        value={adults}
                        min={1}
                        onChange={setAdults}
                      />
                      <Counter
                        label="Деца"
                        hint={`€${tour.childPrice} на дете (2–12 г.)`}
                        value={children}
                        min={0}
                        onChange={setChildren}
                      />
                      <Counter
                        label="Бебета"
                        hint="Безплатно (до 2 г.)"
                        value={infants}
                        min={0}
                        onChange={setInfants}
                      />
                    </div>
                  </section>

                  <section className="rounded-2xl border border-border bg-card p-6">
                    <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                      <Ticket className="h-5 w-5 text-accent" aria-hidden="true" />
                      Имаш промо код?
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Input
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Въведи промо код"
                        className="max-w-xs"
                        aria-label="Промо код"
                      />
                      <Button type="button" variant="secondary" onClick={applyPromo}>
                        Приложи
                      </Button>
                    </div>
                    {promo && (
                      <p className="mt-3 text-sm text-success">
                        Промо кодът е приложен — получаваш {promo.percent}% отстъпка.
                      </p>
                    )}
                    {promoError && <p className="mt-3 text-sm text-destructive">{promoError}</p>}
                    <p className="mt-4 text-xs text-muted-foreground">
                      Демо кодове: HOTEL10 — 10% отстъпка · GUIDE15 — 15% отстъпка · WELCOME5 — 5%
                      отстъпка
                    </p>
                  </section>

                  <Button size="lg" onClick={nextFromStep1}>
                    Продължи към данните
                  </Button>
                </>
              )}

              {step === 1 && (
                <section className="rounded-2xl border border-border bg-card p-6">
                  <h2 className="font-display text-xl font-bold">Твоите данни</h2>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <Field
                      id="firstName"
                      label="Име"
                      value={form.firstName}
                      error={errors["firstName"]}
                      onChange={(v) => setForm({ ...form, firstName: v })}
                      placeholder="Иван"
                    />
                    <Field
                      id="lastName"
                      label="Фамилия"
                      value={form.lastName}
                      error={errors["lastName"]}
                      onChange={(v) => setForm({ ...form, lastName: v })}
                      placeholder="Петров"
                    />
                    <Field
                      id="email"
                      label="Имейл"
                      type="email"
                      value={form.email}
                      error={errors["email"]}
                      onChange={(v) => setForm({ ...form, email: v })}
                      placeholder="ivan@primer.bg"
                    />
                    <Field
                      id="phone"
                      label="Телефон"
                      value={form.phone}
                      error={errors["phone"]}
                      onChange={(v) => setForm({ ...form, phone: v })}
                      placeholder="+359 88 123 4567"
                    />
                    <div className="grid gap-2">
                      <Label htmlFor="country">Държава</Label>
                      <Select
                        value={form.country}
                        onValueChange={(v) => setForm({ ...form, country: v })}
                      >
                        <SelectTrigger id="country">
                          <SelectValue placeholder="Избери държава" />
                        </SelectTrigger>
                        <SelectContent>
                          {["България", "Испания", "Германия", "Великобритания", "Друга"].map(
                            (c) => (
                              <SelectItem key={c} value={c}>
                                {c}
                              </SelectItem>
                            ),
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="guests">Брой гости</Label>
                      <Input
                        id="guests"
                        readOnly
                        value={`${adults} възрастни · ${children} деца · ${infants} бебета`}
                      />
                    </div>
                    <div className="grid gap-2 sm:col-span-2">
                      <Label htmlFor="hotel">Хотел / място за настаняване — по желание</Label>
                      <Input
                        id="hotel"
                        value={form.hotel}
                        onChange={(e) => setForm({ ...form, hotel: e.target.value })}
                        placeholder="Име на хотела и адрес за вземане"
                      />
                    </div>
                    <div className="grid gap-2 sm:col-span-2">
                      <Label htmlFor="notes">Специални изисквания</Label>
                      <Textarea
                        id="notes"
                        rows={4}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Алергии, детско столче, рожден ден и други."
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex items-start gap-3">
                    <Checkbox
                      id="terms"
                      checked={form.terms}
                      onCheckedChange={(v) => setForm({ ...form, terms: v === true })}
                    />
                    <Label htmlFor="terms" className="text-sm font-normal leading-relaxed">
                      Съгласявам се с общите условия и политиката за анулации.
                    </Label>
                  </div>
                  {errors["terms"] && (
                    <p className="mt-2 text-sm text-destructive">{errors["terms"]}</p>
                  )}

                  <div className="mt-7 flex gap-3">
                    <Button variant="outline" onClick={() => setStep(0)}>
                      Назад
                    </Button>
                    <Button onClick={nextFromStep2}>Продължи към плащане</Button>
                  </div>
                </section>
              )}

              {step === 2 && (
                <section className="rounded-2xl border border-border bg-card p-6">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                    <Lock className="h-5 w-5 text-accent" aria-hidden="true" />
                    Сигурно плащане
                  </h2>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {["Apple Pay", "Google Pay", "Revolut Pay"].map((m) => (
                      <Button key={m} type="button" variant="outline" onClick={pay}>
                        {m}
                      </Button>
                    ))}
                  </div>

                  <div className="my-6 flex items-center gap-4 text-xs text-muted-foreground">
                    <Separator className="flex-1" />
                    или плати с банкова карта
                    <Separator className="flex-1" />
                  </div>

                  <div className="rounded-xl border border-border p-5">
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <CreditCard className="h-4 w-4" aria-hidden="true" /> Банкова карта
                    </p>
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div className="grid gap-2 sm:col-span-2">
                        <Label htmlFor="card">Номер на картата</Label>
                        <Input id="card" inputMode="numeric" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="exp">Валидна до</Label>
                        <Input id="exp" placeholder="ММ / ГГ" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" />
                      </div>
                      <div className="grid gap-2 sm:col-span-2">
                        <Label htmlFor="holder">Име на картодържателя</Label>
                        <Input id="holder" placeholder="IVAN PETROV" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3 rounded-xl bg-secondary/70 p-4 text-sm">
                    <ShieldCheck className="mt-0.5 h-4 w-4 text-success" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Защитено плащане</p>
                      <p className="text-muted-foreground">
                        Данните ти са криптирани и защитени.
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex gap-3">
                    <Button variant="outline" onClick={() => setStep(1)} disabled={paying}>
                      Назад
                    </Button>
                    <Button onClick={pay} disabled={paying}>
                      {paying ? "Обработваме плащането…" : `Плати ${money(total)}`}
                    </Button>
                  </div>
                </section>
              )}
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h2 className="font-display text-lg font-bold">Обобщение на резервацията</h2>
                <p className="mt-3 text-sm font-semibold">{tour.name}</p>
                <p className="text-sm text-muted-foreground">
                  {tour.category} · {tour.duration}
                </p>
                <Separator className="my-4" />
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Дата</dt>
                    <dd>{date ? format(date, "d MMMM yyyy 'г.'", { locale: bg }) : "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Час</dt>
                    <dd>{time ?? "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Гости</dt>
                    <dd>
                      {adults} възрастни{children > 0 ? `, ${children} деца` : ""}
                      {infants > 0 ? `, ${infants} бебета` : ""}
                    </dd>
                  </div>
                </dl>
                <Separator className="my-4" />
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt>
                      {adults} възрастни × €{tour.priceFrom}
                    </dt>
                    <dd>{money(adults * tour.priceFrom)}</dd>
                  </div>
                  {children > 0 && (
                    <div className="flex justify-between gap-4">
                      <dt>
                        {children} дете × €{tour.childPrice}
                      </dt>
                      <dd>{money(children * tour.childPrice)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 text-muted-foreground">
                    <dt>Междинна сума</dt>
                    <dd>{money(subtotal)}</dd>
                  </div>
                  {promo && (
                    <div className="flex justify-between gap-4 text-success">
                      <dt>Отстъпка ({promo.code})</dt>
                      <dd>−{money(discount)}</dd>
                    </div>
                  )}
                </dl>
                <Separator className="my-4" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Обща сума</span>
                  <span className="font-display text-2xl font-bold">{money(total)}</span>
                </div>
                {selectedSlot && (
                  <Badge variant="secondary" className="mt-4">
                    {freeSeatsLabel(selectedSlot.capacity - selectedSlot.booked)}
                  </Badge>
                )}
              </div>
            </aside>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}

function Counter({
  label,
  hint,
  value,
  min,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold">{label}</p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label={`Намали ${label.toLowerCase()}`}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-6 text-center text-sm font-semibold">{value}</span>
        <Button
          type="button"
          size="icon"
          variant="outline"
          aria-label={`Увеличи ${label.toLowerCase()}`}
          onClick={() => onChange(Math.min(10, value + 1))}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | undefined;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Confirmation({
  reference,
  tourName,
  date,
  time,
  guests,
  total,
  firstName,
}: {
  reference: string;
  tourName: string;
  date: Date | undefined;
  time: string | null;
  guests: number;
  total: string;
  firstName: string;
}) {
  return (
    <section className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-card p-8 text-center shadow-soft">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15">
        <Check className="h-7 w-7 text-success" aria-hidden="true" />
      </div>
      <h2 className="mt-5 font-display text-3xl font-bold">Резервацията е потвърдена!</h2>
      <p className="mt-3 text-muted-foreground">
        Благодарим ти, {firstName}. Твоята резервация беше успешно потвърдена.
      </p>
      <p className="mt-5 inline-flex rounded-lg bg-secondary px-4 py-2 font-mono text-sm">
        Номер на резервация: {reference}
      </p>

      <dl className="mt-8 grid gap-3 text-left text-sm">
        {[
          ["Тур", tourName],
          ["Дата", date ? format(date, "d MMMM yyyy 'г.'", { locale: bg }) : "—"],
          ["Час", time ?? "—"],
          ["Гости", `${guests}`],
          ["Обща сума", total],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-border pb-2">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="font-semibold">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="outline" onClick={() => toast.success("Събитието е добавено в календара.")}>
          <CalendarDays className="mr-2 h-4 w-4" aria-hidden="true" />
          Добави в Google Календар
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.success("Потвърждението е изтеглено като PDF.")}
        >
          <Download className="mr-2 h-4 w-4" aria-hidden="true" />
          Изтегли потвърждението
        </Button>
        <Button asChild>
          <Link to="/">Към началната страница</Link>
        </Button>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Изпратихме потвърждение на твоя имейл. Твоят гид беше уведомен за резервацията.
      </p>
    </section>
  );
}
