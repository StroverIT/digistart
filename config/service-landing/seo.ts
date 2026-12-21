import type { FaqItem } from "@/components/ui/faq";
import type { ServiceBuyConsultationConfig } from "@/components/services/service-buy-consultation-section";
import { FileSearch, Gauge, MapPin } from "lucide-react";
import type { ServiceHeroConfig } from "@/components/services/service-hero";

export const SEO_PAGE_PATH = "/services/seo";

export const SEO_HERO: ServiceHeroConfig = {
  eyebrow: "SEO оптимизация",
  title: "Бъди намерен. Бъди избран.",
  subtitle:
    "Клиентите ти вече търсят в Google. Ние правим така, че да намират теб, а не конкуренцията.",
  includedLabel: "Започваме с безплатен одит",
  includedItems: [
    { title: "Технически одит", hint: "Скорост, индексиране и грешки", icon: Gauge },
    { title: "Ключови думи", hint: "Какво точно търсят клиентите ти", icon: FileSearch },
    { title: "Локално SEO", hint: "Google Карти и твоя район", icon: MapPin },
  ],
  ctaLabel: "Безплатен SEO одит",
  ctaHint: "Без ангажимент. Отговаряме в рамките на деня.",
  secondaryCta: { label: "Какво включва", href: "#benefits" },
};

export const SEO_SECTION_NAV = [
  { id: "problem", label: "проблем" },
  { id: "benefits", label: "какво правим" },
  { id: "reports", label: "отчети" },
  { id: "audit", label: "одит" },
] as const;

export const SEO_CONSULTATION: ServiceBuyConsultationConfig = {
  promptTitle: "Не си сигурен откъде да започнеш?",
  promptCtaLabel: "Нека погледнем сайта ти",
  formTitle: "Запиши безплатен SEO одит",
  description:
    "Ще прегледаме сайта ти и ще ти кажем кое спира класирането му и какво да оправиш първо.",
  analyticsCtaId: "service_seo_consultation_submit",
  sourcePage: `SEO оптимизация (${SEO_PAGE_PATH})`,
  analyticsPath: SEO_PAGE_PATH,
  metaLead: {
    contentName: "DigiStart - Безплатен SEO одит",
    leadSource: "seo_service_consultation",
  },
  booking: {
    notesLabel: "Кой е сайтът ти и за какво искаш да те намират?",
    notesPlaceholder: "Напр. mysite.bg, „почистване на офиси София“...",
  },
};

export const SEO_FAQ: { title: string; description: string; items: FaqItem[] } = {
  title: "Често задавани въпроси",
  description: "Всичко, което трябва да знаеш за SEO, сроковете и резултатите.",
  items: [
    {
      question: "За колко време се виждат резултати от SEO?",
      answer:
        "Първите подобрения обикновено се виждат след 2–4 месеца. Техническите поправки и локалното SEO често дават ефект по-бързо, а конкурентните ключови думи изискват повече време.",
    },
    {
      question: "Гарантирате ли първо място в Google?",
      answer:
        "Не, и никой честен специалист не може да го гарантира, защото Google не продава позиции. Гарантираме ясна работа, прозрачни отчети и действия, които доказано помагат за класирането.",
    },
    {
      question: "Работите ли с WordPress, Shopify и други платформи?",
      answer:
        "Да. Работим с WordPress, WooCommerce, Shopify и сайтове, писани по поръчка. Нужен ни е достъп до сайта и до Google Search Console.",
    },
    {
      question: "Каква е разликата между SEO и Google Ads?",
      answer:
        "Google Ads носи посещения веднага, но плащаш за всеки клик. SEO отнема повече време, но посещенията от него са безплатни и продължават да идват. Най-добре работят заедно.",
    },
    {
      question: "Какво включва безплатният одит?",
      answer:
        "Преглеждаме скоростта, индексирането, заглавията и съдържанието на сайта, Google Business профила ти и как се класираш спрямо конкурентите. Получаваш кратък списък с проблемите и какво да оправиш първо.",
    },
    {
      question: "Трябва ли да пиша текстове сам?",
      answer:
        "Не. Ние подготвяме текстовете за страниците и статиите, а ти само ги одобряваш, за да сме сигурни, че описват бизнеса ти точно.",
    },
  ],
};
