import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { toast } from "sonner";
import { PublicLayout, PageHeader } from "@/components/public-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/kontakti")({
  head: () => ({
    meta: [
      { title: "Контакти | Venture Tours" },
      {
        name: "description",
        content:
          "Свържи се с Venture Tours по имейл, телефон или чрез формата за запитване. Отговаряме в рамките на един работен ден.",
      },
      { property: "og:title", content: "Контакти | Venture Tours" },
      { property: "og:description", content: "Пиши ни за групови турове и специални запитвания." },
    ],
  }),
  component: Contacts,
});

function Contacts() {
  type FormErrors = { name?: string; email?: string; message?: string };
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const next: FormErrors = {};

    if (!name) next.name = "Моля, попълни всички задължителни полета.";
    if (!email) next.email = "Моля, попълни всички задължителни полета.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Моля, въведи валиден имейл адрес.";
    if (!message) next.message = "Моля, попълни всички задължителни полета.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Моля, попълни всички задължителни полета.");
      return;
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Съобщението е изпратено. Ще се свържем с теб в рамките на един работен ден.");
      e.currentTarget?.reset?.();
    }, 700);
  }

  return (
    <PublicLayout>
      <PageHeader
        title="Контакти"
        subtitle="Имаш въпрос за тур, група или специален повод? Пиши ни."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold">Данни за връзка</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <a href="mailto:hello@venturetours.com" className="hover:underline">
                  hello@venturetours.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <a href="tel:+34600123456" className="hover:underline">
                  +34 600 123 456
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                Пристанище „Стария кей“, Средиземноморско крайбрежие
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                Понеделник – Неделя, 08:00 – 20:00
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-secondary/60 p-6 text-sm text-muted-foreground">
            За групи над 10 гости и корпоративни събития изготвяме индивидуална оферта в рамките на
            24 часа.
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl font-bold">Изпрати запитване</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="name">Име</Label>
              <Input id="name" name="name" placeholder="Иван Петров" />
              {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Имейл</Label>
              <Input id="email" name="email" type="email" placeholder="ivan@primer.bg" />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="phone">Телефон</Label>
              <Input id="phone" name="phone" placeholder="+359 88 123 4567" />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="message">Съобщение</Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Разкажи ни какво търсиш — дата, брой гости и предпочитан тур."
              />
              {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
            </div>
          </div>
          <Button type="submit" className="mt-6" disabled={sending}>
            {sending ? "Изпращане…" : "Изпрати запитването"}
          </Button>
        </form>
      </section>
    </PublicLayout>
  );
}
