import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Tour } from "@/lib/tours-data";

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.name}
          loading="lazy"
          width={1024}
          height={768}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-background/90 text-foreground hover:bg-background/90">
          {tour.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug">{tour.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
            <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
            {tour.rating.toFixed(1)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{tour.short}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {tour.duration}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {tour.location}
          </span>
          <span>{tour.reviews} отзива</span>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <div>
            <p className="text-xs text-muted-foreground">От</p>
            <p className="font-display text-xl font-bold">€{tour.priceFrom}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to="/turove/$slug" params={{ slug: tour.slug }}>
                Разгледай тура
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/rezervaciya" search={{ tur: tour.slug }}>
                Резервирай сега
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
