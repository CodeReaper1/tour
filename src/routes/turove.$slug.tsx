import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Clock, MapPin, Star, Users } from "lucide-react";
import { PublicLayout } from "@/components/public-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getTour, tours } from "@/lib/tours-data";

export const Route = createFileRoute("/turove/$slug")({
  loader: ({ params }) => {
    const tour = getTour(params.slug);
    if (!tour) throw notFound();
    return tour;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Тур"} | Venture Tours` },
      { name: "description", content: loaderData?.short ?? "Тур на Venture Tours" },
      { property: "og:title", content: `${loaderData?.name ?? "Тур"} | Venture Tours` },
      { property: "og:description", content: loaderData?.short ?? "Тур на Venture Tours" },
    ],
  }),
  component: TourDetail,
});

function TourDetail() {
  const tour = Route.useLoaderData();
  const others = tours.filter((t) => t.slug !== tour.slug).slice(0, 3);

  return (
    <PublicLayout>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <nav className="text-sm text-muted-foreground" aria-label="Пътека">
          <Link to="/" className="hover:text-foreground">
            Начало
          </Link>
          <span className="px-2">/</span>
          <Link to="/turove" className="hover:text-foreground">
            Турове
          </Link>
          <span className="px-2">/</span>
          <span className="text-foreground">{tour.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <img
              src={tour.image}
              alt={tour.name}
              width={1024}
              height={768}
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
            <Badge className="mt-6">{tour.category}</Badge>
            <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{tour.name}</h1>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
                {tour.rating.toFixed(1)} · {tour.reviews} отзива
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" /> Продължителност: {tour.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" aria-hidden="true" /> {tour.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4" aria-hidden="true" /> Максимален капацитет:{" "}
                {tour.capacity} гости
              </span>
            </div>
            <p className="mt-6 leading-relaxed">{tour.description}</p>

            <h2 className="mt-10 font-display text-xl font-bold">Какво е включено</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {tour.includes.map((i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <p className="text-sm text-muted-foreground">От</p>
              <p className="font-display text-4xl font-bold">€{tour.priceFrom}</p>
              <p className="mt-1 text-sm text-muted-foreground">на възрастен гост</p>
              <Button asChild size="lg" className="mt-6 w-full">
                <Link to="/rezervaciya" search={{ tur: tour.slug }}>
                  Резервирай сега
                </Link>
              </Button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Безплатна анулация до 24 часа преди началото.
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-20">
          <h2 className="font-display text-2xl font-bold">Може да ти хареса и</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                to="/turove/$slug"
                params={{ slug: o.slug }}
                className="rounded-xl border border-border bg-card p-4 transition-shadow hover:shadow-soft"
              >
                <p className="text-xs text-muted-foreground">{o.category}</p>
                <p className="mt-1 font-display font-bold">{o.name}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  От €{o.priceFrom} · {o.duration}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
