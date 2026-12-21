import type { ReactNode } from "react";
import { ArrowRight, Star } from "lucide-react";
import { StrategyFlowVisual } from "@/components/home/strategy-flow-visual";
import { landingContainerClass } from "@/components/services/service-detail-ready-store-v2/shared";
import { siteContact } from "@/lib/site-contact";
import { cn } from "@/lib/utils";

const DEFAULT_HEADING = (
  <>
    <span className="block text-balance">Рекламна агенция,</span>
    <span className="mt-2 block md:mt-3">
      <span className="relative inline-block">
        <span className="relative z-10">София</span>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[0.08em] -z-0 h-[0.16em] rounded-full bg-primary"
        />
      </span>
    </span>
  </>
);

const CONTENT = {
  ctaLabel: "Безплатна консултация",
  secondaryCtaLabel: "Виж услугите",
  ratingValueLabel: "5.0",
  ratingSourceLabel: "в Google",
  reviewsLinkLabel: "виж отзивите",
  starsAriaLabel: "5 от 5 звезди",
};

const BOOKING_HREF = "#booking";
const SERVICES_HREF = "#services";
const STAR_COUNT = 5;
const stars = Array.from({ length: STAR_COUNT });

const DEFAULT_SECONDARY_CTA = {
  label: CONTENT.secondaryCtaLabel,
  href: SERVICES_HREF,
};

type THomeHeroSecondaryCta = {
  label: string;
  href: string;
};

type HomeHeroProps = {
  heading?: ReactNode;
  secondaryCta?: THomeHeroSecondaryCta | null;
};

export function HomeHero({
  heading = DEFAULT_HEADING,
  secondaryCta = DEFAULT_SECONDARY_CTA,
}: HomeHeroProps) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-soft)" }}
      />
      <div className={cn(landingContainerClass, "grid gap-12 pt-28 pb-24 md:pt-36 md:pb-32 lg:grid-cols-2 lg:items-center lg:pt-40 lg:pb-36")}>
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {heading}
          </h1>
          <div className="mt-6 max-w-lg space-y-3 text-pretty">
            <p className="text-lg font-medium leading-snug text-foreground/90 md:text-xl">
              Ние мислим стратегия и ние я изпълняваме.
            </p>
            <p className="text-base font-semibold text-foreground/90">
              За теб са клиентите.
            </p>
          </div>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={BOOKING_HREF}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.02] motion-reduce:hover:scale-100 sm:w-auto sm:shrink-0"
            >
              {CONTENT.ctaLabel}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            {secondaryCta ? (
              <a
                href={secondaryCta.href}
                className="inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-full border border-border bg-white/70 px-7 text-base font-semibold text-foreground transition-colors hover:border-accent hover:text-accent sm:w-auto sm:shrink-0"
              >
                {secondaryCta.label}
              </a>
            ) : null}
          </div>

          <a
            href={siteContact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
          >
            <span className="flex gap-0.5" role="img" aria-label={CONTENT.starsAriaLabel}>
              {stars.map((_, index) => (
                <Star key={index} className="size-4 fill-amber-400 text-amber-400" aria-hidden />
              ))}
            </span>
            <span>
              <b>{CONTENT.ratingValueLabel}</b> {CONTENT.ratingSourceLabel} ·{" "}
              <span className="underline underline-offset-4">{CONTENT.reviewsLinkLabel}</span>
            </span>
          </a>
        </div>

        <StrategyFlowVisual />
      </div>
    </section>
  );
}
