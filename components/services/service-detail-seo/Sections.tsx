"use client";

import { useRef } from "react";
import { FileText, LineChart, MessageSquare, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ServiceInnerNavigation } from "@/components/services/service-inner-navigation";
import { LandingSection } from "@/components/services/service-detail-ready-store-v2/shared";
import {
  LANDING_BODY_CLASS,
  LANDING_CARD_CLASS,
  LANDING_HEADING_CLASS,
  LANDING_REVEAL_CLASS,
  LANDING_SECTION_TITLE_CENTER_CLASS,
  LANDING_SECTION_TITLE_LEFT_CLASS,
  LANDING_SPLIT_HEADER_BODY_CLASS,
  LANDING_SPLIT_HEADER_CLASS,
  LANDING_SPLIT_HEADER_TITLE_ALIGN_CLASS,
} from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";
import { useLandingScrollAnimations } from "@/components/services/service-detail-ready-store-v2/use-landing-scroll-animations";
import { SEO_SECTION_NAV } from "@/config/service-landing/seo";
import { AuditMockup, ReportMockup, SerpMockup } from "./seo-visuals";

export function SeoInnerNavigation() {
  return (
    <ServiceInnerNavigation
      items={SEO_SECTION_NAV}
      ariaLabel="Навигация по секции"
      capitalizeLinks
      ctaHref="#consultation"
      ctaLabel="Безплатен одит"
    />
  );
}

export function SeoProblem() {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.12, staggerCard: 0.16 });

  return (
    <LandingSection ref={sectionRef} id="problem" className="scroll-mt-40 md:scroll-mt-44">
      <div className={LANDING_SPLIT_HEADER_CLASS}>
        <h2
          data-animate-reveal
          className={cn(
            LANDING_HEADING_CLASS,
            LANDING_SECTION_TITLE_LEFT_CLASS,
            LANDING_SPLIT_HEADER_TITLE_ALIGN_CLASS,
            LANDING_REVEAL_CLASS,
            "max-w-none",
          )}
        >
          Клиентите търсят. Намират конкурента.
        </h2>
        <p
          data-animate-reveal
          className={`${LANDING_SPLIT_HEADER_BODY_CLASS} ${LANDING_BODY_CLASS} ${LANDING_REVEAL_CLASS}`}
        >
          Повечето хора не стигат до втората страница в Google. Ако сайтът ти не е в първите
          резултати, за тях просто не съществуваш, колкото и добра да е услугата ти.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 md:grid-cols-2">
        <figure data-animate-card className={`space-y-3 ${LANDING_CARD_CLASS}`}>
          <p className="text-center font-heading text-sm font-bold text-muted-foreground">Сега</p>
          <SerpMockup compact highlightYou="bottom" />
          <figcaption className="text-center text-sm text-muted-foreground">
            Страница 2, никой не те вижда
          </figcaption>
        </figure>
        <figure data-animate-card className={`space-y-3 ${LANDING_CARD_CLASS}`}>
          <p className="text-center font-heading text-sm font-bold text-accent">Целта</p>
          <SerpMockup compact highlightYou="top" />
          <figcaption className="text-center text-sm text-accent">
            Първите резултати, клиентите идват при теб
          </figcaption>
        </figure>
      </div>
    </LandingSection>
  );
}

const reportFeatures = [
  {
    icon: Target,
    title: "Позиции по ключови думи",
    description: "Виждаш на коя позиция си за търсенията, които носят клиенти, и как се движиш всеки месец.",
  },
  {
    icon: LineChart,
    title: "Посещения от Google",
    description: "Кликове и показвания от Google Search Console, а не измислени „видимости“.",
  },
  {
    icon: MessageSquare,
    title: "Запитвания",
    description: "Колко обаждания и форми идват от органичния трафик, за да виждаш реалната полза.",
  },
  {
    icon: FileText,
    title: "Какво правим следващия месец",
    description: "Ясен списък със задачите, които сме свършили, и тези, по които работим.",
  },
] as const;

export function SeoReports({ ctaHref = "#consultation" }: { ctaHref?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.1, staggerCard: 0.12 });

  return (
    <LandingSection ref={sectionRef} id="reports">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 lg:gap-12">
        <h2
          data-animate-reveal
          className={`max-w-3xl font-heading text-2xl font-bold tracking-tight text-foreground md:max-w-lg lg:leading-tight ${LANDING_REVEAL_CLASS}`}
        >
          Ясен отчет всеки месец. Знаеш точно за какво плащаш.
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

      <ul className="mt-12 grid list-none gap-10 p-0 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-0">
        {reportFeatures.map((feature) => (
          <li
            key={feature.title}
            data-animate-card
            className={`flex flex-col lg:border-l lg:px-10 ${LANDING_CARD_CLASS}`}
          >
            <span className="mb-4 flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <feature.icon className="size-5" aria-hidden />
            </span>
            <h3 className="font-heading text-lg font-bold">{feature.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {feature.description}
            </p>
          </li>
        ))}
      </ul>

      <div data-animate-card className={`relative mt-12 lg:mt-16 ${LANDING_CARD_CLASS}`}>
        <div className="glow-blob blob-left" />
        <div className="glow-blob blob-right" />
        <div className="relative z-10">
          <ReportMockup />
        </div>
      </div>
    </LandingSection>
  );
}

export function SeoAudit() {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.12, staggerCard: 0.16 });

  return (
    <LandingSection ref={sectionRef} id="audit" className="bg-muted/30">
      <h2
        data-animate-reveal
        className={`${LANDING_HEADING_CLASS} ${LANDING_SECTION_TITLE_CENTER_CLASS} ${LANDING_REVEAL_CLASS}`}
      >
        Започваме с безплатен одит на сайта ти
      </h2>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-animate-card className={`order-2 w-full lg:order-1 ${LANDING_CARD_CLASS}`}>
          <AuditMockup />
        </div>

        <div className="order-1 space-y-6 lg:order-2">
          <h3
            data-animate-reveal
            className={`font-heading text-2xl font-bold sm:text-3xl ${LANDING_REVEAL_CLASS}`}
          >
            Какво получаваш
          </h3>
          <p
            data-animate-reveal
            className={`text-base leading-relaxed sm:text-lg ${LANDING_REVEAL_CLASS}`}
          >
            <span className="font-bold">Одит:</span> преглеждаме скоростта, индексирането,
            заглавията и съдържанието на сайта, Google Business профила ти и как се класираш
            спрямо конкурентите.
          </p>
          <p
            data-animate-reveal
            className={`border-t border-gray-200 pt-4 text-base leading-relaxed text-foreground sm:text-lg ${LANDING_REVEAL_CLASS}`}
          >
            <span className="font-bold">План:</span> кратък списък с проблемите, подредени по
            важност, и какво да оправиш първо, за да видиш резултат най-бързо. Решаваш дали да го
            направиш сам или с нас.
          </p>
        </div>
      </div>
    </LandingSection>
  );
}
