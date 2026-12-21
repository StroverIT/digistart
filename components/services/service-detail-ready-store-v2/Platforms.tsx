"use client";

import { useRef } from "react";
import { Code2, Layers, ShoppingBag, Store, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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

const PLATFORMS: { icon: LucideIcon; title: string }[] = [
  { icon: Code2, title: "Написан на код" },
  { icon: Layers, title: "WordPress + WooCommerce" },
  { icon: ShoppingBag, title: "Shopify" },
  { icon: Store, title: "Magento" },
];

const Platforms = ({ ctaHref = "#consultation" }: { ctaHref?: string }) => {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.12, staggerCard: 0.12 });

  return (
    <LandingSection ref={sectionRef} id="platforms" className="scroll-mt-40 md:scroll-mt-44">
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
          Работим с тези платформи
        </h2>
        <p
          data-animate-reveal
          className={`${LANDING_SPLIT_HEADER_BODY_CLASS} ${LANDING_BODY_CLASS} ${LANDING_REVEAL_CLASS}`}
        >
          Можем да изградим магазина на код или на готова платформа.
        </p>
      </div>

      <ul className="mt-8 grid list-none grid-cols-2 gap-3 p-0 md:mt-10 lg:grid-cols-4 lg:gap-4">
        {PLATFORMS.map((platform) => (
          <li
            key={platform.title}
            data-animate-card
            className={`flex flex-col items-center rounded-2xl border border-border bg-card px-4 py-6 text-center ${LANDING_CARD_CLASS}`}
          >
            <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/20 text-accent">
              <platform.icon className="size-6" aria-hidden />
            </span>
            <h3 className="font-heading text-base font-bold leading-snug sm:text-lg">{platform.title}</h3>
          </li>
        ))}
      </ul>

      <div
        data-animate-reveal
        className={`mt-8 flex flex-col items-center gap-4 text-center ${LANDING_REVEAL_CLASS}`}
      >
        <p className={LANDING_BODY_CLASS}>Работим и с други платформи.</p>
        <Button asChild variant="outline" size="xl">
          <a href={ctaHref}>Безплатна консултация</a>
        </Button>
      </div>
    </LandingSection>
  );
};

export default Platforms;
