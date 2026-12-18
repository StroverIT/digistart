import type { CSSProperties, ReactNode } from "react";
import {
  BadgeCheck,
  ClipboardList,
  MapPin,
  Megaphone,
  PhoneCall,
  Rocket,
  Search,
  ShoppingBag,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Hero illustration for the homepage copy
 * "Ние мислим стратегия и ние я изпълняваме. За теб са клиентите."
 * Three cards: strategy (us) -> execution (us) -> more customers (client).
 * Pure CSS animations, so it adds no JS weight to the hero.
 */

const STRATEGY_ITEMS = ["Целева аудитория", "Маркетингов план", "Бюджет и цели"] as const;

const CHANNELS = [
  { icon: Search, label: "Google Ads" },
  { icon: Megaphone, label: "Meta реклами" },
  { icon: MapPin, label: "Google Maps" },
  { icon: ShoppingBag, label: "Онлайн магазин" },
] as const;

/** Relative bar heights for the growth chart (last bar = now). */
const BARS = [28, 36, 34, 48, 58, 72, 92] as const;

function StepCard({
  step,
  who,
  title,
  icon: Icon,
  children,
  className,
  style,
}: {
  step: string;
  who: string;
  title: string;
  icon: typeof Target;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn(
        "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700",
        className,
      )}
      style={style}
    >
      <div
        className="flow-float relative rounded-3xl border border-border/80 bg-card/95 p-4 shadow-(--shadow-soft) backdrop-blur-sm sm:p-5"
        style={{ animationDelay: style?.animationDelay }}
      >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/25 text-accent">
          <Icon className="h-5 w-5" strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {step} · {who}
          </p>
          <p className="font-heading text-base font-bold leading-tight text-foreground sm:text-lg">
            {title}
          </p>
        </div>
      </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

function Connector({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 56"
      className={cn("h-10 w-8 text-accent/40 sm:h-12", className)}
      fill="none"
      aria-hidden
    >
      <path
        d="M20 2 C 20 20, 20 34, 20 48"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="4 8"
        strokeLinecap="round"
        className="flow-dash"
      />
      <path
        d="M13 42 L20 50 L27 42"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StrategyFlowVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-[460px]"
      role="img"
      aria-label="Ние правим стратегията, ние я изпълняваме с Google Ads, Meta реклами, Google Maps и онлайн магазин, а ти получаваш повече клиенти."
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[80%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-3xl"
      />

      <div className="flex flex-col items-stretch">
        {/* 1. Strategy */}
        <StepCard
          step="01"
          who="Ние"
          title="Мислим стратегията"
          icon={ClipboardList}
          className="mr-10 sm:mr-16"
        >
          <ul className="space-y-1.5">
            {STRATEGY_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-foreground/90">
                <BadgeCheck className="h-4 w-4 shrink-0 text-chart-2" />
                {item}
              </li>
            ))}
          </ul>
        </StepCard>

        <Connector className="ml-[30%]" />

        {/* 2. Execution */}
        <StepCard
          step="02"
          who="Ние"
          title="Изпълняваме я"
          icon={Rocket}
          className="ml-6 mr-4 sm:ml-12"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="flex flex-wrap gap-1.5">
            {CHANNELS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-2.5 py-1 text-xs font-medium text-foreground"
              >
                <Icon className="h-3.5 w-3.5 text-accent" />
                {label}
              </span>
            ))}
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-primary to-chart-2" />
          </div>
        </StepCard>

        <Connector className="ml-[55%]" />

        {/* 3. Customers */}
        <StepCard
          step="03"
          who="Ти"
          title="Получаваш клиентите"
          icon={Users}
          className="ml-12 sm:ml-20"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="flex items-end gap-1.5" aria-hidden>
            {BARS.map((height, index) => (
              <span
                key={index}
                className={cn(
                  "flow-grow w-full rounded-t-md",
                  index === BARS.length - 1 ? "bg-accent" : "bg-primary/60",
                )}
                style={{ height: `${height * 0.6}px`, animationDelay: `${0.5 + index * 0.08}s` }}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-foreground">
            <TrendingUp className="h-4 w-4 text-chart-2" />
            Повече запитвания и продажби
          </div>
        </StepCard>
      </div>

      {/* Floating notification - the moment a new customer arrives */}
      <div
        className="flow-float absolute -bottom-5 right-0 hidden items-center gap-2 rounded-2xl border border-border/80 bg-card px-3 py-2 shadow-(--shadow-soft) sm:flex"
        style={{ animationDelay: "1.2s" }}
        aria-hidden
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chart-2 opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-chart-2" />
        </span>
        <PhoneCall className="h-3.5 w-3.5 text-accent" />
        <span className="text-xs font-semibold text-foreground">Ново запитване</span>
      </div>
    </div>
  );
}
