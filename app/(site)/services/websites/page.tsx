import type { Metadata } from "next";
import { Gauge, LayoutTemplate, MousePointerClick, Search, ShieldCheck, Smartphone } from "lucide-react";
import { SimpleServicePage } from "@/components/services/simple-service-page";
import { ogImageMetadata } from "@/lib/seo/open-graph";

export const metadata: Metadata = {
  title: "Изработка на уебсайтове в София",
  description:
    "Изработка на бързи и модерни уебсайтове за фирми: дизайн, адаптивна версия за телефон, SEO основа и форма за запитвания. Безплатна консултация от DigiStart.",
  alternates: { canonical: "/services/websites" },
  ...ogImageMetadata("generic", "DigiStart – Изработка на уебсайтове"),
};

export default function WebsitesPage() {
  return (
    <SimpleServicePage
      path="/services/websites"
      serviceName="Изработка на уебсайтове"
      analyticsCtaId="websites_booking_submit"
      eyebrow="Изработка на сайтове · София"
      title="Уебсайт, който носи запитвания, а не просто изглежда добре"
      intro="Правим бързи и ясни сайтове за фирми и услуги, с които клиентът разбира какво предлагаш и как да се свърже с теб. Всеки сайт е готов за Google, за реклами и за телефон от първия ден."
      features={[
        {
          title: "Дизайн за твоя бизнес",
          description:
            "Структура и текстове, които водят посетителя към обаждане или запитване, а не готов шаблон със сменено лого.",
          icon: LayoutTemplate,
        },
        {
          title: "Удобен на телефон",
          description:
            "Повечето посетители идват от телефон, затова сайтът се проектира първо за мобилни устройства.",
          icon: Smartphone,
        },
        {
          title: "Бързо зареждане",
          description:
            "Оптимизирани снимки и код, за да се отваря бързо. Бавният сайт губи посетители и позиции в Google.",
          icon: Gauge,
        },
        {
          title: "SEO основа",
          description:
            "Правилни заглавия, описания, структурирани данни, sitemap и Google Search Console още при пускането.",
          icon: Search,
        },
        {
          title: "Запитвания и проследяване",
          description:
            "Форми, бутони за обаждане и проследяване в Google Analytics, за да знаеш откъде идват клиентите.",
          icon: MousePointerClick,
        },
        {
          title: "Поддръжка",
          description:
            "Обновления, архиви и сигурност след пускането, за да не мислиш за техниката.",
          icon: ShieldCheck,
        },
      ]}
      steps={[
        {
          title: "Безплатна консултация",
          description: "Разбираме какво предлагаш, кои са клиентите ти и какво трябва да прави сайтът.",
        },
        {
          title: "Структура и дизайн",
          description: "Подготвяме страниците и дизайна и ги одобряваш, преди да започнем изработката.",
        },
        {
          title: "Изработка и текстове",
          description: "Изработваме сайта, добавяме съдържанието и настройваме формите и проследяването.",
        },
        {
          title: "Пускане и поддръжка",
          description: "Пускаме сайта, свързваме го с Google и оставаме на разположение за промени.",
        },
      ]}
      faq={[
        {
          question: "Колко време отнема изработката на сайт?",
          answer:
            "Зависи от броя страници и съдържанието. Сайт с няколко страници за фирма обикновено е готов за няколко седмици, след като получим текстовете и снимките.",
        },
        {
          question: "Мога ли сам да променям съдържанието после?",
          answer:
            "Да. Показваме ти как да сменяш текстове и снимки, а за по-големи промени можеш да разчиташ на нас.",
        },
        {
          question: "Правите ли и онлайн магазини?",
          answer:
            "Да. За магазини виж услугата ни за онлайн магазин, с плащания, доставка и управление на поръчките.",
          link: { href: "/services/online-store", label: "Онлайн магазин" },
        },
        {
          question: "Включено ли е SEO?",
          answer:
            "Всеки сайт получава SEO основа при пускането. За по-високи позиции по конкурентни търсения предлагаме отделна SEO услуга.",
          link: { href: "/services/seo", label: "SEO оптимизация" },
        },
      ]}
      relatedLinks={[
        { href: "/services/online-store", label: "Онлайн магазин" },
        { href: "/services/seo", label: "SEO оптимизация" },
        { href: "/services/ads", label: "Реклами" },
      ]}
    />
  );
}
