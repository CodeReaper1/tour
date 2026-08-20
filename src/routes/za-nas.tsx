import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicLayout, PageHeader } from "@/components/public-layout";
import { Button } from "@/components/ui/button";
import villageImg from "@/assets/tour-village.jpg";

export const Route = createFileRoute("/za-nas")({
  head: () => ({
    meta: [
      { title: "За нас | Venture Tours" },
      {
        name: "description",
        content:
          "Venture Tours е местен туроператор с малки групи, лицензирани гидове и над 10 000 доволни гости.",
      },
      { property: "og:title", content: "За нас | Venture Tours" },
      {
        property: "og:description",
        content: "Местен екип, малки групи и преживявания извън туристическите маршрути.",
      },
    ],
  }),
  component: About,
});

const stats = [
  { value: "12", label: "години опит" },
  { value: "10 000+", label: "гости" },
  { value: "4.9 / 5", label: "средна оценка" },
  { value: "18", label: "местни гидове" },
];

function About() {
  return (
    <PublicLayout>
      <PageHeader
        title="За Venture Tours"
        subtitle="Открий повече. Преживей всичко. Това не е слоган, а начинът, по който правим туровете си."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-2 lg:items-center">
        <img
          src={villageImg}
          alt="Улица в старо каменно село с местен пазар"
          loading="lazy"
          width={1024}
          height={768}
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
        <div>
          <h2 className="font-display text-3xl font-bold">Започнахме с една лодка и една идея</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Създадохме Venture Tours, защото вярваме, че най-хубавите места рядко се намират в
            пътеводителите. Всеки наш маршрут е изминат десетки пъти от екипа ни, преди да го
            предложим на гостите си.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Работим само с местни гидове, ограничаваме групите до 10 гости и си партнираме със
            семейни производители, ресторанти и капитани от региона. Така преживяването остава
            лично, а приходите — в местната общност.
          </p>
          <Button asChild className="mt-7">
            <Link to="/turove">Разгледай туровете</Link>
          </Button>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-bold">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h2 className="font-display text-3xl font-bold">Нашето обещание към гостите</h2>
        <p className="mt-4 text-muted-foreground">
          Ясни цени без скрити такси, честна информация за наличните места, безплатна анулация до 24
          часа преди началото и екип, който отговаря на съобщенията ти в рамките на един работен ден.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link to="/rezervaciya">Резервирай тур</Link>
        </Button>
      </section>
    </PublicLayout>
  );
}
