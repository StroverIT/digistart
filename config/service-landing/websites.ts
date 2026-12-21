import type { FaqItem } from "@/components/ui/faq";
import type { ServiceBuyConsultationConfig } from "@/components/services/service-buy-consultation-section";
import { PenTool, Search, Smartphone } from "lucide-react";
import type { ServiceHeroConfig } from "@/components/services/service-hero";

export const WEBSITES_PAGE_PATH = "/services/websites";

export const WEBSITES_HERO: ServiceHeroConfig = {
  eyebrow: "Изработка на сайт",
  title: "Сайт, който носи клиенти",
  subtitle:
    "Ние сме софтуерни инженери. Правим бързи сайтове на код или на WordPress, които водят към обаждане или запитване.",
  includedLabel: "Какво получаваш",
  includedItems: [
    { title: "Дизайн по поръчка", hint: "Без готови шаблони", icon: PenTool },
    { title: "Бърз и удобен на телефон", hint: "Зарежда бързо навсякъде", icon: Smartphone },
    { title: "Готов за Google", hint: "SEO основа от първия ден", icon: Search },
  ],
  ctaLabel: "Безплатна консултация",
  ctaHint: "Цената и срокът зависят от проекта. Казваме ги в офертата.",
  secondaryCta: { label: "Как работим", href: "#process" },
};

export const WEBSITES_SECTION_NAV = [
  { id: "problem", label: "проблем" },
  { id: "benefits", label: "какво включва" },
  { id: "support", label: "помощ" },
  { id: "process", label: "как работим" },
] as const;

export const WEBSITES_CONSULTATION: ServiceBuyConsultationConfig = {
  promptTitle: "Не си сигурен какъв сайт ти трябва?",
  promptCtaLabel: "Нека поговорим",
  formTitle: "Запиши безплатна консултация",
  description:
    "Разкажи ни за бизнеса си. Ще ти кажем какъв сайт ти трябва, на каква технология и какво ще струва.",
  analyticsCtaId: "service_websites_consultation_submit",
  sourcePage: `Изработка на уебсайтове (${WEBSITES_PAGE_PATH})`,
  analyticsPath: WEBSITES_PAGE_PATH,
  metaLead: {
    contentName: "DigiStart - Безплатна консултация (сайт)",
    leadSource: "websites_service_consultation",
  },
  booking: {
    notesLabel: "С какво се занимаваш и имаш ли сайт в момента?",
    notesPlaceholder: "Напр. счетоводна кантора, имаме стар сайт на WordPress...",
  },
};

export const WEBSITES_FAQ: { title: string; description: string; items: FaqItem[] } = {
  title: "Често задавани въпроси",
  description: "Всичко, което трябва да знаеш за изработката, цената и поддръжката.",
  items: [
    {
      question: "Колко струва изработката на сайт?",
      answer:
        "Цената зависи от броя страници, дизайна и функционалностите. След безплатната консултация получаваш оферта с ясна цена, без скрити такси.",
    },
    {
      question: "Колко време отнема изработката?",
      answer:
        "Зависи от обема на проекта и от това кога получим текстовете и снимките. Казваме точния срок в офертата, преди да започнем.",
    },
    {
      question: "На код ли е сайтът или на WordPress?",
      answer:
        "Зависи от нуждите ти. Пишем сайтове на код, когато трябват скорост и специфични функционалности, и правим сайтове на WordPress, когато искаш сам да добавяш много съдържание. Препоръчваме решение след консултацията.",
    },
    {
      question: "Мога ли сам да променям съдържанието после?",
      answer:
        "Да. Показваме ти как да сменяш текстове и снимки, а за по-големи промени сме насреща.",
    },
    {
      question: "Включено ли е SEO?",
      answer:
        "Всеки сайт получава SEO основа при пускането: заглавия, описания, структурирани данни, sitemap и Google Search Console. За по-високи позиции по конкурентни търсения предлагаме отделна SEO услуга.",
      link: { href: "/services/seo", label: "SEO оптимизация" },
    },
    {
      question: "Имам стар сайт. Може ли да го обновите?",
      answer:
        "Да. Можем да го преработим или да направим нов и да пренесем съдържанието, като запазим позициите в Google с правилни пренасочвания.",
    },
    {
      question: "Правите ли и онлайн магазини?",
      answer: "Да. За магазини виж услугата ни за онлайн магазин по поръчка.",
      link: { href: "/services/online-store", label: "Онлайн магазин" },
    },
  ],
};
