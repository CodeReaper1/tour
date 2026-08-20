import coast from "@/assets/tour-coast.jpg";
import village from "@/assets/tour-village.jpg";
import mountain from "@/assets/tour-mountain.jpg";
import privateTour from "@/assets/tour-private.jpg";

export type Tour = {
  slug: string;
  name: string;
  category: string;
  priceFrom: number;
  childPrice: number;
  duration: string;
  location: string;
  rating: number;
  reviews: number;
  image: string;
  short: string;
  description: string;
  includes: string[];
  capacity: number;
};

export const tours: Tour[] = [
  {
    slug: "krajbrezhie-zalez",
    name: "Приключение по крайбрежието по залез",
    category: "Разходка с лодка",
    priceFrom: 65,
    childPrice: 45,
    duration: "3 часа",
    location: "Средиземноморско крайбрежие",
    rating: 4.9,
    reviews: 328,
    image: coast,
    short: "Скрити заливи, кристална вода и залез, който се помни цял живот.",
    description:
      "Отплаваме от малкото пристанище в късния следобед и следваме брега покрай скални арки и заливи, достъпни само по вода. Спираме за плуване в спокоен залив, а по залез вдигаме тост с чаша местно вино на палубата.",
    includes: [
      "Местен гид с лиценз",
      "Оборудване за плуване и шнорхел",
      "Напитки и лека закуска на борда",
      "Застраховка на гостите",
    ],
    capacity: 10,
  },
  {
    slug: "skriti-sela",
    name: "Скритите села и местните вкусове",
    category: "Културно преживяване",
    priceFrom: 89,
    childPrice: 55,
    duration: "6 часа",
    location: "Старият град и околностите",
    rating: 4.8,
    reviews: 214,
    image: village,
    short: "Каменни улички, семейни работилници и дегустация при местни производители.",
    description:
      "Разходка из три села, в които времето сякаш е спряло. Посещаваме семейна маслобойна, пекарна с пещ на дърва и малка изба, а обядът е домашно приготвен от местно семейство.",
    includes: [
      "Транспорт с климатик",
      "Дегустации при трима производители",
      "Домашен обяд",
      "Гид, който говори български и английски",
    ],
    capacity: 10,
  },
  {
    slug: "planinsko-priklyuchenie",
    name: "Планинско приключение",
    category: "Приключение",
    priceFrom: 75,
    childPrice: 50,
    duration: "5 часа",
    location: "Планински район",
    rating: 5.0,
    reviews: 176,
    image: mountain,
    short: "Панорамен преход по билото с гледка към долината и водопадите.",
    description:
      "Изкачваме се по стара пастирска пътека до билото, откъдето долината се вижда като на длан. По маршрута спираме при водопад за почивка и снимки, а обратният път минава през букова гора.",
    includes: [
      "Планински водач",
      "Трекинг пръчки при нужда",
      "Пакет за пикник",
      "Трансфер до началото на маршрута",
    ],
    capacity: 10,
  },
  {
    slug: "chastna-razhodka-zalez",
    name: "Частна разходка по залез",
    category: "Частен тур",
    priceFrom: 149,
    childPrice: 90,
    duration: "4 часа",
    location: "Крайбрежен район",
    rating: 4.9,
    reviews: 92,
    image: privateTour,
    short: "Само за вашата компания — лодка, капитан и залез без бързане.",
    description:
      "Частна яхта само за вашата група, гъвкав маршрут и капитан, който познава всеки залив. Идеално за годишнина, предложение за брак или спокойна вечер с приятели.",
    includes: [
      "Частна яхта с капитан",
      "Бутилка пенливо вино",
      "Плато с местни мезета",
      "Кърпи и оборудване за плуване",
    ],
    capacity: 10,
  },
];

export const getTour = (slug: string) => tours.find((t) => t.slug === slug);

export type Slot = { time: string; capacity: number; booked: number; blocked?: boolean };

export const baseSlots: Slot[] = [
  { time: "09:00", capacity: 10, booked: 2 },
  { time: "12:00", capacity: 10, booked: 6 },
  { time: "15:00", capacity: 10, booked: 0 },
  { time: "18:00", capacity: 10, booked: 8 },
];

export function slotsForDate(date: Date | undefined): Slot[] {
  if (!date) return baseSlots;
  const shift = date.getDate() % 4;
  return baseSlots.map((s, i) => {
    const booked = Math.min(s.capacity, (s.booked + shift * (i + 1)) % 11);
    return { ...s, booked };
  });
}

export function freeSeatsLabel(free: number) {
  if (free <= 0) return "Изчерпано";
  if (free === 1) return "Само 1 свободно място";
  if (free < 3) return `Остават само ${free} места`;
  return `Налични ${free} места`;
}

export const promoCodes: Record<string, number> = {
  HOTEL10: 10,
  GUIDE15: 15,
  WELCOME5: 5,
};

export const currencyBGN = (eur: number) => `€${eur.toFixed(2).replace(/\.00$/, "")}`;
