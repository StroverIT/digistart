"use client";

import { useRef } from "react";
import Image from "next/image";
import { ClipboardList, LineChart, Package, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LandingSection } from "./shared";
import { LANDING_REVEAL_CLASS, LANDING_CARD_CLASS } from "./landing-animation-classes";
import { useLandingScrollAnimations } from "./use-landing-scroll-animations";

const adminFeatures = [
  {
    icon: ClipboardList,
    title: "Обработка на поръчки",
    description: "Приемаш, отказваш и възстановяваш суми за всяка поръчка от едно място.",
  },
  {
    icon: Users,
    title: "Управление на клиенти",
    description: "Виждаш профила и историята на покупките на всеки клиент.",
  },
  {
    icon: Package,
    title: "Управление на наличности",
    description: "Следиш наличностите в реално време и виждаш кои продукти продават най-добре.",
  },
  {
    icon: LineChart,
    title: "Анализ на данните",
    description: "Виждаш как пазаруват клиентите и ползваш данните за по-добри кампании.",
  },
] as const;

type AdminPanelProps = {
  ctaHref?: string;
  ctaLabel?: string;
};

const AdminPanel = ({ ctaHref = "#buy-section", ctaLabel = "Започни сега" }: AdminPanelProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.1, staggerCard: 0.12 });

  return (
    <LandingSection ref={sectionRef} id="admin" className="pb-0!">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 lg:gap-12">
        <h2
          data-animate-reveal
          className={`max-w-3xl font-heading text-2xl font-bold tracking-tight text-foreground md:max-w-lg lg:leading-tight ${LANDING_REVEAL_CLASS}`}
        >
          Едно табло, пълен контрол и лесно управление на онлайн магазина ти
        </h2>
        <div data-animate-reveal className={LANDING_REVEAL_CLASS}>
          <Button
            asChild
            size="sm"
            className="shrink-0 self-center rounded-full px-8 text-sm font-semibold shadow-lg shadow-primary/20"
          >
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        </div>
      </div>

      <ul className="mt-12 grid list-none gap-x-12 gap-y-10 p-0 sm:grid-cols-2 lg:mt-14">
        {adminFeatures.map((feature) => (
          <li
            key={feature.title}
            data-animate-card
            className={`flex gap-4 ${LANDING_CARD_CLASS}`}
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <feature.icon className="size-5" aria-hidden />
            </span>
            <div>
              <h3 className="font-heading text-lg font-bold">{feature.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div
        data-animate-card
        className={`relative mx-auto aspect-[16/10] w-full max-w-6xl ${LANDING_CARD_CLASS}`}
      >
        <div className="glow-blob blob-left"></div>
        <div className="glow-blob blob-right"></div>

        <div className="relative z-10 h-full w-full rounded-3xl md:-mt-22 lg:-mt-38">
          <Image
            src="/dashboard.webp"
            alt="Admin Panel"
            fill
            className="object-contain object-bottom"
            sizes="(max-width: 1280px) 100vw, 1152px"
            loading="lazy"
          />
        </div>
      </div>
    </LandingSection>
  );
};

export default AdminPanel;
