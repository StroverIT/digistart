import type { ReactNode } from "react";
import { ArrowRight, Star, type LucideIcon } from "lucide-react";
import { siteContact } from "@/lib/site-contact";
import { cn } from "@/lib/utils";
import { LANDING_BODY_CLASS } from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";

export type ServiceHeroConfig = {
  /** Keyword phrase, rendered as the page H1 (small eyebrow style). */
  eyebrow: string;
  /** Big visual headline (not the H1). */
  title: string;
  subtitle: string;
  includedLabel: string;
  includedItems: { title: string; hint?: string; icon: LucideIcon }[];
  ctaLabel: string;
  ctaHref?: string;
  ctaHint?: string;
  secondaryCta?: { label: string; href: string };
};

const stars = Array.from({ length: 5 });

/**
 * Split hero for service pages: copy + CTAs on the left, a visual on the right
 * (below on mobile), a compact Google rating line and an "included" strip.
 */
export function ServiceHero({
  config,
  visual,
  footer,
}: {
  config: ServiceHeroConfig;
  visual?: ReactNode;
  /** Optional strip under the included card (e.g. platform logos). */
  footer?: ReactNode;
}) {
  const ctaHref = config.ctaHref ?? "#consultation";

  return (
    <section className="bg-linear-to-b from-white to-primary/50 pb-14 md:pb-20">
      <div className="mx-auto w-full max-w-6xl px-4 pt-[calc(var(--site-header-height)+var(--site-slots-banner-height)+1.25rem)] sm:px-6 md:pt-[calc(var(--site-header-height-md)+var(--site-slots-banner-height)+2rem)]">
        <div
          className={cn(
            "grid items-center gap-10",
            visual && "lg:grid-cols-[1.05fr_1fr] lg:gap-12",
          )}
        >
          <div className={cn("flex flex-col items-center text-center", visual && "lg:items-start lg:text-left")}>
            <h1 className="font-sans text-sm font-semibold uppercase tracking-widest text-accent">
              {config.eyebrow}
            </h1>
            <p className="font-heading mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]">
              {config.title}
            </p>
            <p className={cn("mt-5 max-w-xl text-pretty", LANDING_BODY_CLASS)}>{config.subtitle}</p>

            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <a
                href={ctaHref}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.02] motion-reduce:hover:scale-100 sm:w-auto"
              >
                {config.ctaLabel}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
              {config.secondaryCta ? (
                <a
                  href={config.secondaryCta.href}
                  className="inline-flex h-12 w-full items-center justify-center rounded-full border border-border bg-white/70 px-7 text-base font-semibold text-foreground transition-colors hover:border-accent hover:text-accent sm:w-auto"
                >
                  {config.secondaryCta.label}
                </a>
              ) : null}
            </div>
            {config.ctaHint ? <p className="mt-3 text-sm text-muted-foreground">{config.ctaHint}</p> : null}

            <a
              href={siteContact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
            >
              <span className="flex gap-0.5" role="img" aria-label="5 от 5 звезди">
                {stars.map((_, index) => (
                  <Star key={index} className="size-4 fill-amber-400 text-amber-400" aria-hidden />
                ))}
              </span>
              <span>
                <b>5.0</b> в Google · <span className="underline underline-offset-4">виж отзивите</span>
              </span>
            </a>
          </div>

          {visual ? <div className="mx-auto w-full max-w-xl lg:max-w-none">{visual}</div> : null}
        </div>

        <div className="mx-auto mt-12 w-full max-w-4xl overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-[var(--shadow-soft)] md:mt-16">
          <p className="border-b border-primary/10 bg-primary/5 px-5 py-3 text-center text-xs font-semibold uppercase tracking-widest text-accent">
            {config.includedLabel}
          </p>
          <ul className="grid divide-y divide-primary/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {config.includedItems.map((item) => (
              <li key={item.title} className="flex flex-col items-center gap-2 px-4 py-6 text-center">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/20 text-accent ring-1 ring-primary/30">
                  <item.icon className="size-5" strokeWidth={2.25} aria-hidden />
                </span>
                <span className="font-heading text-base font-bold leading-snug text-foreground">{item.title}</span>
                {item.hint ? (
                  <span className="max-w-[16rem] text-sm leading-relaxed text-muted-foreground">{item.hint}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        {footer}
      </div>
    </section>
  );
}
