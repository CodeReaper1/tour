export type BookingStatus = "Потвърдена" | "Чакаща" | "Отказана" | "Приключена";

export type AdminBooking = {
  ref: string;
  customer: string;
  tour: string;
  date: string;
  time: string;
  guests: number;
  amount: number;
  status: BookingStatus;
  payment: "Платена" | "Изчаква плащане" | "Възстановена";
};

export const adminBookings: AdminBooking[] = [
  {
    ref: "VT-28491",
    customer: "Мария Георгиева",
    tour: "Приключение по крайбрежието по залез",
    date: "19.08.2026",
    time: "09:00",
    guests: 3,
    amount: 175,
    status: "Потвърдена",
    payment: "Платена",
  },
  {
    ref: "VT-28488",
    customer: "Софи Мичъл",
    tour: "Скритите села и местните вкусове",
    date: "19.08.2026",
    time: "12:00",
    guests: 2,
    amount: 178,
    status: "Потвърдена",
    payment: "Платена",
  },
  {
    ref: "VT-28482",
    customer: "Николай Танев",
    tour: "Планинско приключение",
    date: "19.08.2026",
    time: "15:00",
    guests: 4,
    amount: 300,
    status: "Чакаща",
    payment: "Изчаква плащане",
  },
  {
    ref: "VT-28479",
    customer: "Лукас Рихтер",
    tour: "Частна разходка по залез",
    date: "20.08.2026",
    time: "18:00",
    guests: 6,
    amount: 894,
    status: "Потвърдена",
    payment: "Платена",
  },
  {
    ref: "VT-28470",
    customer: "Елена Стоянова",
    tour: "Приключение по крайбрежието по залез",
    date: "21.08.2026",
    time: "18:00",
    guests: 2,
    amount: 130,
    status: "Отказана",
    payment: "Възстановена",
  },
  {
    ref: "VT-28455",
    customer: "Иван Петров",
    tour: "Скритите села и местните вкусове",
    date: "17.08.2026",
    time: "09:00",
    guests: 5,
    amount: 445,
    status: "Приключена",
    payment: "Платена",
  },
  {
    ref: "VT-28450",
    customer: "Ана Колева",
    tour: "Планинско приключение",
    date: "16.08.2026",
    time: "12:00",
    guests: 2,
    amount: 150,
    status: "Приключена",
    payment: "Платена",
  },
];

export const todaySchedule = [
  { time: "09:00", tour: "Приключение по крайбрежието", booked: 8, capacity: 10 },
  { time: "12:00", tour: "Скритите села и местните вкусове", booked: 6, capacity: 10 },
  { time: "15:00", tour: "Планинско приключение", booked: 10, capacity: 10 },
  { time: "18:00", tour: "Приключение по крайбрежието", booked: 4, capacity: 10 },
];

export const availability = [
  { date: "19.08.2026", time: "09:00", capacity: 10, booked: 8, status: "Активен" },
  { date: "19.08.2026", time: "12:00", capacity: 10, booked: 6, status: "Активен" },
  { date: "19.08.2026", time: "15:00", capacity: 10, booked: 10, status: "Изчерпано" },
  { date: "19.08.2026", time: "18:00", capacity: 10, booked: 4, status: "Активен" },
  { date: "20.08.2026", time: "09:00", capacity: 12, booked: 3, status: "Активен" },
  { date: "20.08.2026", time: "12:00", capacity: 10, booked: 0, status: "Блокиран" },
];

export const adminPromoCodes = [
  { code: "HOTEL10", discount: "10%", uses: "42 / 200", status: "Активен", valid: "до 31.12.2026" },
  { code: "GUIDE15", discount: "15%", uses: "18 / 100", status: "Активен", valid: "до 30.09.2026" },
  { code: "WELCOME5", discount: "5%", uses: "231 / ∞", status: "Активен", valid: "без срок" },
  { code: "SUMMER20", discount: "20%", uses: "150 / 150", status: "Изчерпан", valid: "до 31.07.2026" },
];

export const customers = [
  {
    name: "Мария Георгиева",
    email: "maria@primer.bg",
    phone: "+359 88 111 2233",
    bookings: 4,
    spent: 640,
    last: "19.08.2026",
  },
  {
    name: "Софи Мичъл",
    email: "sophie@example.co.uk",
    phone: "+44 7700 900123",
    bookings: 2,
    spent: 356,
    last: "19.08.2026",
  },
  {
    name: "Николай Танев",
    email: "n.tanev@primer.bg",
    phone: "+359 87 555 8899",
    bookings: 1,
    spent: 300,
    last: "19.08.2026",
  },
  {
    name: "Лукас Рихтер",
    email: "lukas@beispiel.de",
    phone: "+49 151 2345678",
    bookings: 3,
    spent: 1194,
    last: "20.08.2026",
  },
];
