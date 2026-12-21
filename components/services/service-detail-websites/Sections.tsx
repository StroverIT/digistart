"use client";

import { useRef } from "react";
import { Code2, Layers, MessageSquare, PenTool, Rocket, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceInnerNavigation } from "@/components/services/service-inner-navigation";
import { LandingSection } from "@/components/services/service-detail-ready-store-v2/shared";
import {
  LANDING_BODY_CLASS,
  LANDING_CARD_CLASS,
  LANDING_HEADING_CLASS,
  LANDING_REVEAL_CLASS,
  LANDING_SECTION_TITLE_LEFT_CLASS,
  LANDING_SPLIT_HEADER_BODY_CLASS,
  LANDING_SPLIT_HEADER_CLASS,
  LANDING_SPLIT_HEADER_TITLE_ALIGN_CLASS,
} from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";
import { useLandingScrollAnimations } from "@/components/services/service-detail-ready-store-v2/use-landing-scroll-animations";
import { WEBSITES_SECTION_NAV } from "@/config/service-landing/websites";
import { SiteMockup } from "./website-visuals";

export function WebsitesInnerNavigation() {
  return (
    <ServiceInnerNavigation
      items={WEBSITES_SECTION_NAV}
      ariaLabel="Навигация по секции"
      capitalizeLinks
      ctaHref="#consultation"
      ctaLabel="Безплатна консултация"
    />
  );
}

export function WebsitesProblem() {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.12, staggerCard: 0.16 });

  return (
    <LandingSection ref={sectionRef} id="problem">
      <div className={LANDING_SPLIT_HEADER_CLASS}>
        <h2
          data-animate-reveal
          className={`${LANDING_HEADING_CLASS} ${LANDING_SECTION_TITLE_LEFT_CLASS} ${LANDING_SPLIT_HEADER_TITLE_ALIGN_CLASS} ${LANDING_REVEAL_CLASS}`}
        >
          Красив сайт, който не носи нищо
        </h2>
        <p
          data-animate-reveal
          className={`${LANDING_SPLIT_HEADER_BODY_CLASS} ${LANDING_BODY_CLASS} ${LANDING_REVEAL_CLASS}`}
        >
          Много сайтове изглеждат добре, но не носят запитвания. Зареждат бавно, не се виждат в
          Google и не казват ясно какво да направи посетителят. Той просто затваря страницата.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-2">
        <figure data-animate-card className={`space-y-3 ${LANDING_CARD_CLASS}`}>
          <SiteMockup variant="before" />
          <figcaption className="text-center font-heading text-base font-bold text-muted-foreground">
            Преди: посетителят не знае какво да направи
          </figcaption>
        </figure>
        <figure data-animate-card className={`space-y-3 ${LANDING_CARD_CLASS}`}>
          <SiteMockup variant="after" />
          <figcaption className="text-center font-heading text-base font-bold text-accent">
            След: ясно послание и бутон за обаждане
          </figcaption>
        </figure>
      </div>
    </LandingSection>
  );
}

const STEPS = [
  {
    icon: MessageSquare,
    title: "Безплатна консултация",
    description: "Разбираме какво предлагаш, кои са клиентите ти и какво трябва да прави сайтът.",
  },
  {
    icon: PenTool,
    title: "Структура и дизайн",
    description: "Подготвяме страниците и дизайна и ги одобряваш, преди да започнем изработката.",
  },
  {
    icon: Code2,
    title: "Изработка и текстове",
    description: "Изработваме сайта, добавяме съдържанието и настройваме формите и проследяването.",
  },
  {
    icon: Rocket,
    title: "Пускане и поддръжка",
    description: "Пускаме сайта, свързваме го с Google и оставаме насреща за промени.",
  },
] as const;

const TECH = [
  {
    icon: Code2,
    title: "Сайт, написан на код",
    description:
      "Максимална скорост и функционалности по мярка. Подходящ, когато сайтът е важна част от бизнеса и ще расте.",
  },
  {
    icon: Layers,
    title: "Сайт на WordPress",
    description:
      "Лесен за управление, когато искаш сам да добавяш много страници, статии и новини.",
  },
] as const;

export function WebsitesProcess({ ctaHref = "#consultation" }: { ctaHref?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.1, staggerCard: 0.12 });

  return (
    <LandingSection ref={sectionRef} id="process">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 lg:gap-12">
        <h2
          data-animate-reveal
          className={`max-w-3xl font-heading text-2xl font-bold tracking-tight text-foreground md:max-w-lg lg:leading-tight ${LANDING_REVEAL_CLASS}`}
        >
          От идея до пуснат сайт в 4 ясни стъпки
        </h2>
        <div data-animate-reveal className={LANDING_REVEAL_CLASS}>
          <Button
            asChild
            size="sm"
            className="shrink-0 self-center rounded-full px-8 text-sm font-semibold shadow-lg shadow-primary/20"
          >
            <a href={ctaHref}>Започни сега</a>
          </Button>
        </div>
      </div>

      <ol className="mt-12 grid list-none gap-10 p-0 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-0">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            data-animate-card
            className={`flex flex-col lg:border-l lg:px-10 ${LANDING_CARD_CLASS}`}
          >
            <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <step.icon className="size-5" aria-hidden />
            </span>
            <p className="text-sm font-semibold text-accent">Стъпка {index + 1}</p>
            <h3 className="mt-1 font-heading text-lg font-bold">{step.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 rounded-3xl bg-muted/40 p-6 sm:p-10">
        <div data-animate-reveal className={`flex items-center gap-3 ${LANDING_REVEAL_CLASS}`}>
          <Wrench className="size-5 text-accent" aria-hidden />
          <h3 className="font-heading text-xl font-bold">Технологията зависи от нуждите ти</h3>
        </div>
        <ul className="mt-6 grid list-none gap-4 p-0 md:grid-cols-2">
          {TECH.map((tech) => (
            <li
              key={tech.title}
              data-animate-card
              className={`rounded-2xl border border-border bg-card p-6 ${LANDING_CARD_CLASS}`}
            >
              <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/20 text-accent">
                <tech.icon className="size-5" aria-hidden />
              </span>
              <h4 className="font-heading text-lg font-bold">{tech.title}</h4>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{tech.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </LandingSection>
  );
}
