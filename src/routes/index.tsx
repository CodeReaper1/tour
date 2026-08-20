import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Users, MapPinned, ShieldCheck, CalendarCheck, Quote } from "lucide-react";
import heroImg from "@/assets/hero-coast.jpg";
import { Button } from "@/components/ui/button";
import { PublicLayout } from "@/components/public-layout";
import { TourCard } from "@/components/tour-card";
import { tours } from "@/lib/tours-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Venture Tours — Открий незабравими преживявания" },
      {
        name: "description",
        content:
          "Резервирай тур с местни гидове: разходки с лодка, културни преживявания и планински приключения. Сигурно онлайн плащане.",
      },
      { property: "og:title", content: "Venture Tours — Открий повече. Преживей всичко." },
      {
        property: "og:description",
        content: "Подбрани преживявания с местни гидове и лесна онлайн резервация.",
      },
    ],
  }),
  component: Index,
});

const trust = [
  { icon: Star, text: "★★★★★ 4.9/5 средна оценка" },
  { icon: Users, text: "Над 10 000 доволни пътешественици" },
  { icon: MapPinned, text: "Местен туроператор" },
  { icon: ShieldCheck, text: "Сигурно онлайн плащане" },
];

const reasons = [
  {
    icon: MapPinned,
    title: "Местни експерти",
    text: "Опитни гидове, които познават дестинацията отвъд популярните туристически места.",
  },
  {
    icon: Users,
    title: "Малки групи",
    text: "По-лично и спокойно преживяване без претъпкани туристически групи.",
  },
  {
    icon: CalendarCheck,
    title: "Гъвкави резервации",
    text: "Лесна онлайн резервация с ясна информация за наличните места.",
  },
  {
    icon: ShieldCheck,
    title: "Сигурни плащания",
    text: "Плащай сигурно онлайн чрез надеждни платежни методи.",
  },
];

const testimonials = [
  {
    text: "Цялото преживяване беше перфектно организирано от началото до края. Нашият гид беше невероятен.",
    author: "Софи М., Великобритания",
  },
  {
    text: "Малка група, спокойно темпо и места, които никога нямаше да открием сами. Ще се върнем отново.",
    author: "Мартин и Ива, България",
  },
  {
    text: "Резервирахме за два дни предварително и всичко мина безупречно — от плащането до потвърждението.",
    author: "Лукас Р., Германия",
  },
];

function Index() {
  return (
    <PublicLayout>
      <section className="relative isolate">
        <img
          src={heroImg}
          alt="Лодка край скалист бряг на залез"
          width={1920}
          height={1080}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="surface-hero absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-28 md:pb-28 md:pt-40">
          <p className="font-display text-sm uppercase tracking-[0.28em] text-accent [text-shadow:0_1px_12px_rgb(0_0_0_/_0.55)]">
            Открий повече. Преживей всичко.
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold text-white md:text-6xl">
            Открий незабравими преживявания
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            Разгледай невероятни дестинации с местни гидове, които познават всяко скрито кътче.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/turove">Разгледай туровете</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/rezervaciya">Резервирай своето преживяване</Link>
            </Button>
          </div>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t) => (
              <li
                key={t.text}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-sm"
              >
                <t.icon className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {t.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Най-популярните ни преживявания
          </h2>
          <p className="mt-3 text-muted-foreground">
            Подбрани преживявания, които ще направят пътуването ти незабравимо.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {tours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            Пътувай с увереност
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15">
                  <r.icon className="h-5 w-5 text-accent-foreground" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Обичан от пътешественици от цял свят
          </h2>
          <div className="text-right">
            <p className="font-display text-3xl font-bold">4.9 / 5</p>
            <p className="text-sm text-muted-foreground">На база над 1 200 отзива</p>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.author} className="rounded-2xl border border-border bg-card p-6">
              <Quote className="h-6 w-6 text-accent" aria-hidden="true" />
              <p className="mt-3 text-sm" aria-label="Оценка 5 от 5">
                ★★★★★
              </p>
              <blockquote className="mt-3 text-sm leading-relaxed">„{t.text}“</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">— {t.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Готов ли си за следващото приключение?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/80">
            Избери дата, час и брой гости за под две минути.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-7">
            <Link to="/rezervaciya">Резервирай тур</Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
