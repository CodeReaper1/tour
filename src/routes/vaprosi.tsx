import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout, PageHeader } from "@/components/public-layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/vaprosi")({
  head: () => ({
    meta: [
      { title: "Често задавани въпроси | Venture Tours" },
      {
        name: "description",
        content:
          "Отговори за резервации, плащания, анулации, промо кодове и правила за участие в туровете на Venture Tours.",
      },
      { property: "og:title", content: "Често задавани въпроси | Venture Tours" },
      {
        property: "og:description",
        content: "Всичко за резервации, плащане и анулации на турове.",
      },
    ],
  }),
  component: Faq,
});

const faqs = [
  {
    q: "Как мога да резервирам тур?",
    a: "Избираш тур, дата и свободен час, попълваш данните си и плащаш онлайн. Веднага след плащането получаваш потвърждение по имейл с номера на резервацията.",
  },
  {
    q: "Колко гости има в една група?",
    a: "Максималният капацитет е 10 гости на час. Точният брой свободни места се вижда при избора на час.",
  },
  {
    q: "Мога ли да платя на място?",
    a: "Не. Всички резервации се потвърждават само след успешно онлайн плащане с карта, Apple Pay, Google Pay или Revolut Pay.",
  },
  {
    q: "Как използвам промо код?",
    a: "В стъпка „Дата и гости“ отваряш полето „Имаш промо код?“, въвеждаш кода и натискаш „Приложи“. Отстъпката се отразява веднага в общата сума.",
  },
  {
    q: "Какво става при лошо време?",
    a: "Ако турът бъде отменен от нас, получаваш пълно възстановяване на сумата или безплатно преместване за друга дата по твой избор.",
  },
  {
    q: "Подходящи ли са туровете за деца?",
    a: "Да. Децата до 12 години ползват намалена цена, а бебетата до 2 години пътуват безплатно. За планинските маршрути препоръчваме възраст над 8 години.",
  },
];

const policies = [
  {
    id: "obshti-usloviya",
    title: "Общи условия",
    text: "Резервацията е валидна след успешно плащане и получаване на потвърждение с номер. Гостите се явяват на мястото на тръгване 15 минути преди началото на тура. Операторът си запазва правото да промени маршрута при неблагоприятни метеорологични условия.",
  },
  {
    id: "poveritelnost",
    title: "Политика за поверителност",
    text: "Обработваме личните ти данни само за целите на резервацията, плащането и връзката с теб. Не предоставяме данни на трети страни извън платежния оператор и гида, който води тура.",
  },
  {
    id: "anulacii",
    title: "Политика за анулации",
    text: "Безплатна анулация до 24 часа преди началото на тура с пълно възстановяване. При анулация под 24 часа сумата не се възстановява, но резервацията може да бъде преместена еднократно за друга дата при наличие на свободни места.",
  },
];

function Faq() {
  return (
    <PublicLayout>
      <PageHeader
        title="Често задавани въпроси"
        subtitle="Ако не намираш отговор тук, пиши ни — отговаряме в рамките на един работен ден."
      />
      <section className="mx-auto max-w-3xl px-4 py-14">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-16 space-y-10">
          {policies.map((p) => (
            <article key={p.id} id={p.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
            </article>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}
