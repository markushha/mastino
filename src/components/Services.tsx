"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface PriceItem {
  name: string;
  price: string;
}

interface ServiceCategory {
  title: string;
  items: PriceItem[];
  image: string;
}

const services: ServiceCategory[] = [
  {
    title: "Консультации и диагностика",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80",
    items: [
      { name: "Первичный приём", price: "4 000 ₸" },
      { name: "Развёрнутая консультация узких специалистов", price: "6 000 ₸" },
      { name: "Рентген исследование (одна область)", price: "8 000 ₸" },
      { name: "Рентген с контрастным веществом", price: "от 20 000 ₸" },
      { name: "УЗИ (повторное — 5 000 ₸)", price: "8 000 ₸" },
    ],
  },
  {
    title: "Вакцинация и паспортизация",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80",
    items: [
      { name: "DHPPI", price: "8 000 ₸" },
      { name: "Rabies", price: "5 000 ₸" },
      { name: "Lepto", price: "4 000 ₸" },
      { name: "Nobivac Tricat / Felocell / Purevax", price: "12 000 ₸" },
      { name: "Nobivac Tricat + R", price: "17 000 ₸" },
      { name: "DHPPi + L + R", price: "17 000 ₸" },
      { name: "Оформление ветеринарного паспорта", price: "2 000 ₸" },
      { name: "Чипирование", price: "7 000 ₸" },
      { name: "Тест на бешенство", price: "170 000 ₸" },
    ],
  },
  {
    title: "Экспресс-тесты",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&q=80",
    items: [
      { name: "Тест на чуму / парвовирус", price: "6 000 ₸" },
      { name: "Тест на панлейкопению", price: "6 000 ₸" },
      { name: "Тест на парвовирусный энтерит (по крови)", price: "7 000 ₸" },
      { name: "Тест на ФИП", price: "10 000 ₸" },
      { name: "Наблюдение с подозрением на бешенство", price: "25 000 ₸" },
    ],
  },
  {
    title: "Манипуляции",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80",
    items: [
      { name: "Приём с препаратами владельца (в/м, п/к)", price: "3 500 ₸" },
      { name: "Катетеризация вены", price: "2 000 ₸" },
      { name: "Внутримышечное / подкожное введение", price: "6 000 ₸" },
      { name: "Капельница — кошки", price: "12 000–15 000 ₸" },
      { name: "Капельница — собаки", price: "15 000–30 000 ₸" },
      { name: "Внутрисуставная инъекция", price: "5 000 ₸" },
      { name: "Чистка параанальных желёз", price: "7 000 ₸" },
      { name: "Чистка ушей (1 сеанс)", price: "3 000 ₸" },
      { name: "Соскоб", price: "4 000 ₸" },
      { name: "Обрезка когтей (кот/кошка)", price: "3 000 ₸" },
      { name: "Обрезка когтей (собака)", price: "5 000 ₸" },
      { name: "Удаление клеща", price: "1 000 ₸" },
      { name: "Гемотрансфузия с донором", price: "15 000 ₸" },
    ],
  },
  {
    title: "Стерилизация и кастрация",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80",
    items: [
      { name: "Стерилизация кошки", price: "25 000 ₸" },
      { name: "Стерилизация суки до 10 кг", price: "50 000 ₸" },
      { name: "Стерилизация суки 10–20 кг", price: "от 50 000 ₸" },
      { name: "Стерилизация суки 20–40 кг", price: "от 60 000 ₸" },
      { name: "Стерилизация суки свыше 40 кг", price: "от 90 000 ₸" },
      { name: "Кастрация кота", price: "12 000 ₸" },
      { name: "Кастрация кобеля до 10 кг", price: "30 000 ₸" },
      { name: "Кастрация кобеля 10–20 кг", price: "от 40 000 ₸" },
      { name: "Кастрация кобеля 20–40 кг", price: "от 50 000 ₸" },
      { name: "Кастрация кобеля свыше 40 кг", price: "от 70 000 ₸" },
    ],
  },
  {
    title: "Акушерство и гинекология",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&q=80",
    items: [
      { name: "Кесарево сечение кошки", price: "от 30 000 ₸" },
      { name: "Кесарево суки до 10 кг", price: "от 50 000 ₸" },
      { name: "Кесарево суки 10–20 кг", price: "60 000 ₸" },
      { name: "Кесарево суки 20–40 кг", price: "80 000 ₸" },
      { name: "Кесарево суки свыше 40 кг", price: "от 100 000 ₸" },
      { name: "Родовспоможение (первые 2 часа)", price: "20 000 ₸" },
      { name: "Родовспоможение (каждый след. час)", price: "10 000 ₸" },
      { name: "Пиометра — кошки", price: "30 000 ₸" },
      { name: "Пиометра — суки до 10 кг", price: "60 000 ₸" },
      { name: "Пиометра — суки 20–40 кг", price: "60 000–80 000 ₸" },
      { name: "Пиометра — суки свыше 40 кг", price: "100 000 ₸" },
    ],
  },
  {
    title: "Хирургия",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80",
    items: [
      { name: "Диагностическая лапаротомия", price: "от 30 000 ₸" },
      { name: "Рваные раны до 5 см", price: "10 000 ₸" },
      { name: "Рваные раны 5–7 см", price: "15 000 ₸" },
      { name: "Рваные раны более 7 см", price: "от 20 000 ₸" },
      { name: "Абсцесс поверхностный", price: "5 000 ₸" },
      { name: "Абсцесс глубокий", price: "10 000 ₸" },
      { name: "Инородное тело в желудке", price: "от 30 000 ₸" },
      { name: "Непроходимость кишечника", price: "от 50 000 ₸" },
      { name: "Заворот желудка", price: "100 000–150 000 ₸" },
    ],
  },
  {
    title: "Травматология и ортопедия",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&q=80",
    items: [
      { name: "Остеосинтез 1 степени", price: "50 000 ₸" },
      { name: "Остеосинтез 2 степени", price: "70 000 ₸" },
      { name: "Остеосинтез 3 степени", price: "100 000 ₸" },
      { name: "Остеосинтез 4 степени", price: "150 000 ₸" },
      { name: "Перелом нижней челюсти", price: "40 000 ₸" },
      { name: "Вправление вывиха сустава", price: "от 20 000 ₸" },
      { name: "Ампутация конечности", price: "от 40 000 ₸" },
      { name: "Дисплазия тазобедренных суставов (опер.)", price: "от 60 000 ₸" },
    ],
  },
  {
    title: "Онкология",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80",
    items: [
      { name: "Удаление липомы", price: "от 30 000 ₸" },
      { name: "Удаление гранулёмы", price: "от 30 000 ₸" },
      { name: "Тотальная мастэктомия — кошки", price: "40 000 ₸" },
      { name: "Тотальная мастэктомия — суки до 20 кг", price: "45 000 ₸" },
      { name: "Тотальная мастэктомия — суки 20–40 кг", price: "от 50 000 ₸" },
      { name: "Опухоли внутренних органов", price: "от 60 000 ₸" },
      { name: "Химиотерапия — кошка", price: "7 000 ₸" },
      { name: "Химиотерапия — собака", price: "10 000 ₸" },
    ],
  },
  {
    title: "Офтальмология",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80",
    items: [
      { name: "Вправление глазного яблока", price: "30 000 ₸" },
      { name: "Заворот век (1 веко)", price: "20 000 ₸" },
      { name: "Аденома 3-го века (1 глаз)", price: "15 000 ₸" },
      { name: "Экстирпация глазного яблока", price: "от 50 000 ₸" },
    ],
  },
  {
    title: "Стоматология",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80",
    items: [
      { name: "Снятие зубного камня (УЗ)", price: "от 35 000 ₸" },
      { name: "Удаление молочного зуба — резец", price: "1 000 ₸" },
      { name: "Удаление молочного зуба — клык", price: "2 000 ₸" },
      { name: "Удаление постоянного зуба", price: "от 5 000 ₸" },
    ],
  },
  {
    title: "Урология и нефрология",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80",
    items: [
      { name: "Цистотомия", price: "от 45 000 ₸" },
      { name: "Уретротомия", price: "от 45 000 ₸" },
      { name: "Уретропластика", price: "от 55 000 ₸" },
      { name: "Катетеризация мочевого пузыря", price: "10 000 ₸" },
    ],
  },
  {
    title: "Стационар",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80",
    items: [
      { name: "Кошки / котята — без лечения", price: "6 000 ₸/сут" },
      { name: "Кошки / котята — с лечением", price: "от 12 000 ₸/сут" },
      { name: "Собаки до 10 кг — без лечения", price: "6 000 ₸/сут" },
      { name: "Собаки до 10 кг — с лечением", price: "от 15 000 ₸/сут" },
      { name: "Собаки 10–20 кг — без лечения", price: "8 000 ₸/сут" },
      { name: "Собаки 10–20 кг — с лечением", price: "от 18 000 ₸/сут" },
      { name: "Собаки 20–40 кг — без лечения", price: "10 000 ₸/сут" },
      { name: "Собаки 20–40 кг — с лечением", price: "от 20 000 ₸/сут" },
      { name: "Собаки свыше 40 кг — без лечения", price: "15 000 ₸/сут" },
      { name: "Собаки свыше 40 кг — с лечением", price: "от 30 000 ₸/сут" },
    ],
  },
  {
    title: "Лабораторные исследования",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&q=80",
    items: [
      { name: "Биохимический анализ крови (БАК)", price: "11 000 ₸" },
      { name: "Общий анализ крови (ОАК)", price: "6 000 ₸" },
      { name: "Общий анализ мочи (ОАМ)", price: "6 000 ₸" },
      { name: "Забор анализов для другой клиники", price: "2 000 ₸" },
    ],
  },
  {
    title: "Реабилитация",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&q=80",
    items: [
      { name: "Первичный приём", price: "12 000–14 000 ₸" },
      { name: "Повторный приём (в теч. месяца)", price: "9 000 ₸" },
      { name: "Онлайн-консультация", price: "18 000 ₸" },
      { name: "Разовое занятие", price: "10 000 ₸" },
      { name: "Программа на дом с курированием (1 мес)", price: "40 000 ₸" },
      { name: "Абонемент — 12 занятий", price: "90 000 ₸" },
    ],
  },
];

function AccordionItem({
  category,
  index,
}: {
  category: ServiceCategory;
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border border-gray-100 rounded-2xl overflow-hidden bg-white hover:border-ruby/15 transition-colors duration-300"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
      >
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
            <Image
              src={category.image}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <h3 className="font-bold text-charcoal text-[15px] sm:text-base">
            {category.title}
          </h3>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-muted shrink-0 ml-4"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 sm:px-6 pb-5 sm:pb-6">
              <div className="border-t border-gray-50 pt-4 space-y-0">
                {category.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
                  >
                    <span className="text-sm text-charcoal/80 pr-4">
                      {item.name}
                    </span>
                    <span className="text-sm font-semibold text-charcoal whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-warm-white">
      <div className="max-w-4xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-ruby font-semibold text-sm tracking-wider uppercase">
            Услуги и цены
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mt-3">
            Прозрачные цены
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto">
            Все цены указаны в тенге. Точную стоимость уточняйте при записи —
            она зависит от сложности случая.
          </p>
        </motion.div>

        <div className="space-y-3">
          {services.map((category, i) => (
            <AccordionItem key={category.title} category={category} index={i} />
          ))}
        </div>

        {/* CTA after prices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-muted mb-5">
            Не нашли нужную услугу? Напишите нам — мы поможем
          </p>
          <a
            href="https://wa.me/77073274488"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-ruby hover:bg-ruby-dark text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Уточнить стоимость
          </a>
        </motion.div>
      </div>
    </section>
  );
}
