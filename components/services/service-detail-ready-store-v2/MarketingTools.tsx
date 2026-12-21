"use client";

import { useRef } from "react";
import { BarChart3, Mail, Percent, Radar, Search, Star, type LucideIcon } from "lucide-react";
import { LandingSection } from "./shared";
import {
  LANDING_CARD_CLASS,
  LANDING_HEADING_CLASS,
  LANDING_REVEAL_CLASS,
  LANDING_SECTION_TITLE_CENTER_CLASS,
} from "./landing-animation-classes";
import { useLandingScrollAnimations } from "./use-landing-scroll-animations";

const TOOLS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Search,
    title: "SEO от първия ден",
    description: "Всяка страница е SEO оптимизирана още при пускането, за да те намират в Google.",
  },
  {
    icon: BarChart3,
    title: "Точна статистика",
    description:
      "Част от данните се губят в Meta Pixel и Google Analytics. Нашата система записва всяка поръчка, за да знаеш кое реално продава.",
  },
  {
    icon: Percent,
    title: "Промоции и намаления",
    description: "Пускаш промоция за определена дата, за избрани продукти или за цели категории.",
  },
  {
    icon: Star,
    title: "Отзиви в Google",
    description:
      "След всяка поръчка клиентът получава имейл с молба за отзив. Хората първо там проверяват дали бизнесът е истински.",
  },
  {
    icon: Mail,
    title: "Имейл маркетинг",
    description: "Събираш имейли за бюлетин и пращаш автоматични или ръчни кампании към клиентите си.",
  },
  {
    icon: Radar,
    title: "Готов за реклами",
    description:
      "Meta Pixel, Google Analytics и Merchant Center са настроени от първия ден, за да продаваш в Google и Meta.",
  },
];

const MarketingTools = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.12, staggerCard: 0.08 });

  return (
    <LandingSection
      ref={sectionRef}
      id="marketing"
      data-nav-theme="dark"
      withGradients
      className="bg-foreground text-background"
    >
      <h2
        data-animate-reveal
        className={`${LANDING_HEADING_CLASS} ${LANDING_SECTION_TITLE_CENTER_CLASS} ${LANDING_REVEAL_CLASS}`}
      >
        Продавай лесно с вградени маркетинг инструменти
      </h2>

      <ul className="mt-12 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {TOOLS.map((tool) => (
          <li
            key={tool.title}
            data-animate-card
            className={`flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:flex-col sm:p-6 ${LANDING_CARD_CLASS}`}
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <tool.icon className="size-5" aria-hidden />
            </span>
            <div>
              <h3 className="font-heading text-lg font-bold text-background">{tool.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-background/80">{tool.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </LandingSection>
  );
};

export default MarketingTools;
