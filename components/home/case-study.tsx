"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Megaphone,
  MousePointerClick,
  Search,
  ShoppingCart,
  Sparkles,
  X,
} from "lucide-react";
import {
  LANDING_CARD_CLASS,
  LANDING_REVEAL_CLASS,
} from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";
import { landingContainerClass } from "@/components/services/service-detail-ready-store-v2/shared";
import { useSectionScrollAnimations } from "@/components/services/service-pas-landing/use-section-scroll-animations";
import { cn } from "@/lib/utils";

type CaseStudyProps = {
  className?: string;
};

/**
 * All numbers below are real Restyled data:
 * - SEO positions/volumes: rank tracker export (Dec 2026)
 * - Organic social: ~45K views/month (owner-reported)
 * - Meta: store dashboard (+115.5% sales vs previous period, ROI 2.34x)
 * Do not add figures that are not backed by a report.
 */
const SEO_KEYWORDS = [
  { keyword: "дрехи втора употреба", position: 1, volume: "1 500" },
  { keyword: "дрехи втора ръка", position: 1, volume: "1 300" },
  { keyword: "дрехи втора ръка онлайн", position: 1, volume: "590" },
  { keyword: "магазин втора употреба", position: 1, volume: "390" },
  { keyword: "втора употреба софия", position: 3, volume: "320" },
] as const;

const BEFORE_AFTER = [
  {
    before: "Хаос в чата и ръчна комуникация за всеки размер и адрес.",
    after: "~90 поръчки на месец минават автоматично през магазина.",
  },
  {
    before: "Рекламите говореха към грешната аудитория.",
    after: "Клиенти идват от Google, социалните мрежи и рекламите.",
  },
  {
    before: "Собственикът беше единствената движеща сила на бизнеса.",
    after: "На него му остава само да качва нови артикули и да пакетира.",
  },
] as const;

function ChannelCard({
  icon: Icon,
  label,
  value,
  caption,
  children,
  className,
}: {
  icon: typeof Search;
  label: string;
  value?: string;
  caption: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border border-border/80 bg-card p-5",
        className,
      )}
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/25 text-accent">
          <Icon className="h-4.5 w-4.5" />
        </span>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
      </div>
      {value ? (
        <p className="mt-4 font-heading text-3xl font-bold leading-none text-accent">{value}</p>
      ) : null}
      <p
        className={cn(
          "text-sm leading-relaxed text-foreground/90",
          value ? "mt-2" : "mt-4 font-medium",
        )}
      >
        {caption}
      </p>
      {children}
    </div>
  );
}

export function CaseStudy({ className }: CaseStudyProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionScrollAnimations(sectionRef, {
    staggerReveal: 0.1,
    cardsOnViewIndividually: true,
    itemStart: "top 85%",
  });

  return (
    <section
      ref={sectionRef}
      id="results"
      className={cn(landingContainerClass, "py-20 md:py-28", className)}
    >
      <div className="mx-auto max-w-2xl text-center">
        <span
          data-animate-reveal
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-accent/20 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent",
            LANDING_REVEAL_CLASS,
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Доказани резултати
        </span>
        <h2
          data-animate-reveal
          className={cn(
            "mt-5 font-heading text-3xl font-bold tracking-tight text-foreground md:text-5xl",
            LANDING_REVEAL_CLASS,
          )}
        >
          Успешният пример: Restyled
        </h2>
        <p
          data-animate-reveal
          className={cn("mt-4 text-base text-muted-foreground md:text-lg", LANDING_REVEAL_CLASS)}
        >
          Стратегия и изпълнение от един екип: SEO, социални мрежи и реклами, които водят
          клиенти към автоматизиран онлайн магазин.
        </p>
      </div>

      <div
        data-animate-card
        className={cn(
          "mx-auto mt-12 max-w-6xl overflow-hidden rounded-[2rem] border border-border/80 bg-card shadow-(--shadow-soft)",
          LANDING_CARD_CLASS,
        )}
      >
        {/* 1. The store */}
        <div className="grid items-center gap-8 bg-gradient-to-br from-primary/25 via-primary/10 to-transparent p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:p-10">
          <Image
            src="/restyled-mockup.webp"
            alt="Онлайн магазинът Restyled на компютър и телефон след работата с DigiStart"
            width={1200}
            height={712}
            sizes="(max-width: 1024px) 100vw, 560px"
            className="h-auto w-full object-contain drop-shadow-xl"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Онлайн магазин за дрехи втора употреба
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-foreground">restyled.bg</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-border/70 bg-card/90 p-4">
                <p className="font-heading text-3xl font-bold leading-none text-accent">~90</p>
                <p className="mt-2 text-xs leading-snug text-muted-foreground">
                  автоматизирани поръчки на месец
                </p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-card/90 p-4">
                <p className="font-heading text-3xl font-bold leading-none text-accent">10 000+</p>
                <p className="mt-2 text-xs leading-snug text-muted-foreground">
                  продукта в каталога (от 500+)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Where the customers come from */}
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex items-center gap-3">
            <ShoppingCart className="h-5 w-5 text-accent" />
            <h3 className="font-heading text-xl font-bold text-foreground md:text-2xl">
              Откъде идват клиентите
            </h3>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <ChannelCard
              icon={Search}
              label="SEO"
              value="№1"
              caption="в Google за „дрехи втора употреба“ и „дрехи втора ръка“."
              className="md:col-span-2 xl:col-span-2 xl:row-span-2"
            >
              <ul className="mt-4 divide-y divide-border/70 rounded-xl border border-border/70">
                {SEO_KEYWORDS.map((row) => (
                  <li
                    key={row.keyword}
                    className="flex items-center justify-between gap-3 px-3 py-2 text-sm"
                  >
                    <span className="min-w-0 truncate text-foreground">{row.keyword}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="hidden text-xs text-muted-foreground sm:inline">
                        {row.volume} търсения/мес.
                      </span>
                      <span
                        className={cn(
                          "inline-flex h-6 min-w-9 items-center justify-center rounded-full px-2 text-xs font-bold",
                          row.position === 1
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground",
                        )}
                      >
                        №{row.position}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </ChannelCard>

            <ChannelCard
              icon={Sparkles}
              label="Социални мрежи"
              value="45K+"
              caption="органични гледания на месец - без платена реклама."
            />

            <ChannelCard
              icon={Megaphone}
              label="Meta реклами"
              value="+115%"
              caption="продажби спрямо предходния период и 2.34x възвръщаемост на рекламата."
            />

            <ChannelCard
              icon={MousePointerClick}
              label="Google Ads"
              caption="Реклами за хората, които търсят дрехи втора употреба точно сега - допълват SEO позициите."
              className="md:col-span-2 xl:col-span-2"
            />
          </div>
        </div>

        {/* 3. Before -> after + CTA */}
        <div className="grid gap-8 border-t border-border/70 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:p-10">
          <ul className="space-y-4">
            {BEFORE_AFTER.map((row) => (
              <li key={row.before} className="grid gap-2 sm:grid-cols-2 sm:gap-6">
                <p className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <X className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {row.before}
                </p>
                <p className="flex gap-2.5 text-sm font-medium leading-relaxed text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {row.after}
                </p>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href="/#booking"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              Искам същото за моя бизнес
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://restyled.bg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/40"
            >
              Виж restyled.bg
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
