import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PublicLayout, PageHeader } from "@/components/public-layout";
import { TourCard } from "@/components/tour-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { tours } from "@/lib/tours-data";

export const Route = createFileRoute("/turove/")({
  head: () => ({
    meta: [
      { title: "Турове и преживявания | Venture Tours" },
      {
        name: "description",
        content:
          "Всички турове на Venture Tours: разходки с лодка, културни преживявания, планински приключения и частни турове.",
      },
      { property: "og:title", content: "Турове и преживявания | Venture Tours" },
      {
        property: "og:description",
        content: "Избери преживяване с местен гид и резервирай онлайн за минути.",
      },
    ],
  }),
  component: ToursPage,
});

const categories = ["Всички", ...Array.from(new Set(tours.map((t) => t.category)))];

function ToursPage() {
  const [category, setCategory] = useState("Всички");
  const [query, setQuery] = useState("");

  const filtered = tours.filter(
    (t) =>
      (category === "Всички" || t.category === category) &&
      (t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.location.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <PublicLayout>
      <PageHeader
        title="Нашите турове"
        subtitle="Подбрани преживявания с малки групи и местни гидове."
      />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Button
                key={c}
                size="sm"
                variant={c === category ? "default" : "outline"}
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Търсене по име или местоположение"
            className="ml-auto w-full max-w-xs"
            aria-label="Търсене на турове"
          />
        </div>

        {filtered.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">
            Няма турове, които да отговарят на избраните филтри. Опитай с друга категория.
          </p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t) => (
              <TourCard key={t.slug} tour={t} />
            ))}
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
