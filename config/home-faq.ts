/** Every answer ends with a link to the booking calendar on the homepage. */
const BOOKING_HREF = "/#booking";

/**
 * Homepage FAQ. Facts must match the Google Business Profile and the
 * service landing pages (price and guarantee come from
 * config/service-landing/google-business.tsx).
 */
export const HOME_FAQ = [
  {
    question: "Работите ли само с бизнеси в София?",
    answer:
      "Не. Повечето ни клиенти са от София, но работим с бизнеси от всяка точка на България и от чужбина. Мястото, където се намираш, не е пречка да започнем заедно. Разкажи ни за бизнеса си -",
    link: { href: BOOKING_HREF, label: "запиши безплатна консултация." },
  },
  {
    question: "Какви услуги предлага рекламна агенция DigiStart?",
    answer:
      "Google Ads и Meta (Facebook и Instagram) реклами, SEO, оптимизация на Google Business профил, изработка на сайтове и онлайн магазини, управление на социални мрежи и AI автоматизации. Започваме с целевата аудитория и маркетинговата стратегия, а после избираме инструментите. Не знаеш от какво имаш нужда?",
    link: { href: BOOKING_HREF, label: "Запиши безплатна консултация и ще ти кажем." },
  },
  {
    question: "Колко струва оптимизация на Google Business профил?",
    answer:
      "250 € на месец, без дългосрочен договор - можеш да спреш по всяко време. Цената на останалите услуги зависи от обема на работата. За точна оферта",
    link: { href: BOOKING_HREF, label: "запиши безплатна консултация." },
  },
  {
    question: "За колко време ще изляза по-напред в Google Maps?",
    answer:
      "Гарантираме, че с оптимизация на Google Business профила ще влезеш в топ 3 до X дни - ако не стане, продължаваме да работим без заплащане, докато се случи. Колко бързо ще стигнеш дотам зависи от нишата ти и от това колко силна е конкуренцията. Ако искаш конкретна оценка за твоя бизнес,",
    link: { href: BOOKING_HREF, label: "запиши безплатна консултация." },
  },
  {
    question: "Как да започнем?",
    answer:
      "С 30-минутен опознавателен разговор. Преглеждаме присъствието ти в Google и рекламите ти и ти казваме конкретно какво да направиш. Без задължения -",
    link: { href: BOOKING_HREF, label: "избери ден и час за безплатна консултация." },
  },
] as const;

export function buildHomeFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${item.answer} ${item.link.label}`,
      },
    })),
  };
}
