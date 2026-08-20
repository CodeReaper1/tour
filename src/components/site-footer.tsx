import { Link } from "@tanstack/react-router";
import { Compass, Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display text-xl font-bold">
            <Compass className="h-5 w-5 text-accent" aria-hidden="true" />
            Venture Tours
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Открий повече. Преживей всичко.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a
              href="mailto:hello@venturetours.com"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> hello@venturetours.com
            </a>
            <a
              href="tel:+34600123456"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> +34 600 123 456
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide">Разгледай</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/turove" className="hover:text-foreground">
                Турове
              </Link>
            </li>
            <li>
              <Link to="/za-nas" className="hover:text-foreground">
                За нас
              </Link>
            </li>
            <li>
              <Link to="/vaprosi" className="hover:text-foreground">
                Често задавани въпроси
              </Link>
            </li>
            <li>
              <Link to="/kontakti" className="hover:text-foreground">
                Контакти
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wide">Условия</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/vaprosi" hash="obshti-usloviya" className="hover:text-foreground">
                Общи условия
              </Link>
            </li>
            <li>
              <Link to="/vaprosi" hash="poveritelnost" className="hover:text-foreground">
                Политика за поверителност
              </Link>
            </li>
            <li>
              <Link to="/vaprosi" hash="anulacii" className="hover:text-foreground">
                Политика за анулации
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-foreground">
                Административен панел
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/70 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Venture Tours. Всички права запазени.
      </div>
    </footer>
  );
}
