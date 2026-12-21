"use client";

import { useRef } from "react";
import { Code2, Layers, ShoppingBag, Store, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LandingSection } from "./shared";
import {
  LANDING_BODY_CLASS,
  LANDING_CARD_CLASS,
  LANDING_HEADING_CLASS,
  LANDING_REVEAL_CLASS,
  LANDING_SECTION_TITLE_LEFT_CLASS,
  LANDING_SPLIT_HEADER_BODY_CLASS,
  LANDING_SPLIT_HEADER_CLASS,
  LANDING_SPLIT_HEADER_TITLE_ALIGN_CLASS,
} from "./landing-animation-classes";
import { useLandingScrollAnimations } from "./use-landing-scroll-animations";

const PLATFORMS: { icon: LucideIcon; title: string; fit: string; description: string }[] = [
  {
    icon: Code2,
    title: "Написан на код",
    fit: "Специфични нужди и растеж",
    description:
      "Пълна свобода, висока скорост и функционалности точно по мярка. Пишем го ние, като софтуерни инженери.",
  },
  {
    icon: Layers,
    title: "WordPress + WooCommerce",
    fit: "Магазин и много съдържание",
    description: "Гъвкав и лесен за управление. Подходящ, когато искаш блог и страници заедно с магазина.",
  },
  {
    icon: ShoppingBag,
    title: "Shopify",
    fit: "Бърз старт за марки",
    description: "Стабилна платформа с готови интеграции, за да се фокусираш върху продажбите.",
  },
  {
    icon: Store,
    title: "Magento",
    fit: "Големи каталози",
    description: "За хиляди продукти, сложни цени, няколко склада и B2B продажби.",
  },
];

const Platforms = ({ ctaHref = "#consultation" }: { ctaHref?: string }) => {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.12, staggerCard: 0.12 });

  return (
    <LandingSection ref={sectionRef} id="platforms">
      <div className={LANDING_SPLIT_HEADER_CLASS}>
        <h2
          data-animate-reveal
          className={`${LANDING_HEADING_CLASS} ${LANDING_SECTION_TITLE_LEFT_CLASS} ${LANDING_SPLIT_HEADER_TITLE_ALIGN_CLASS} ${LANDING_REVEAL_CLASS}`}
        >
          Инструментът зависи от бизнеса
        </h2>
        <p
          data-animate-reveal
          className={`${LANDING_SPLIT_HEADER_BODY_CLASS} ${LANDING_BODY_CLASS} ${LANDING_REVEAL_CLASS}`}
        >
          Не продаваме една платформа на всички. Избираме технологията според продуктите, обема и
          плановете ти, а после изграждаме магазина по мярка.
        </p>
      </div>

      <ul className="mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
        {PLATFORMS.map((platform) => (
          <li
            key={platform.title}
            data-animate-card
            className={`flex flex-col rounded-2xl border border-border bg-card p-6 ${LANDING_CARD_CLASS}`}
          >
            <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/20 text-accent">
              <platform.icon className="size-6" aria-hidden />
            </span>
            <h3 className="font-heading text-lg font-bold">{platform.title}</h3>
            <p className="mt-1 text-sm font-semibold text-accent">{platform.fit}</p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {platform.description}
            </p>
          </li>
        ))}
      </ul>

      <div
        data-animate-reveal
        className={`mt-10 flex flex-col items-center gap-4 text-center ${LANDING_REVEAL_CLASS}`}
      >
        <p className={LANDING_BODY_CLASS}>
          Работим и с други платформи. Ако вече имаш магазин, можем да го прехвърлим или надградим.
        </p>
        <Button asChild variant="outline" size="xl">
          <a href={ctaHref}>Кое е подходящо за мен?</a>
        </Button>
      </div>
    </LandingSection>
  );
};

export default Platforms;
