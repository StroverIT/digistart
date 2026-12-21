"use client";

import Image from "next/image";
import { useRef } from "react";
import { Code2 } from "lucide-react";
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

const CONTENT = {
  headingLabel: "Работим с тези платформи",
  bodyLabel: "Можем да изградим магазина на код или на готова платформа.",
  otherPlatformsLabel: "Работим и с други платформи.",
  ctaLabel: "Безплатна консултация",
  codeTitleLabel: "Написан на код",
  wordpressWooTitleLabel: "WordPress + WooCommerce",
  shopifyTitleLabel: "Shopify",
  magentoTitleLabel: "Magento",
};

const SHOPIFY_HOME_HREF = "https://www.shopify.com";
const LOGO_SIZES = "180px";

type TPlatformLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  href?: string;
};

type TPlatform = {
  label: string;
  title?: string;
  logos: TPlatformLogo[];
};

const PLATFORMS: TPlatform[] = [
  {
    label: CONTENT.codeTitleLabel,
    title: CONTENT.codeTitleLabel,
    logos: [],
  },
  {
    label: CONTENT.wordpressWooTitleLabel,
    logos: [
      {
        src: "/platform-logos/wordpress-logotype.png",
        alt: "WordPress",
        width: 1690,
        height: 366,
        className: "h-8 w-auto max-w-full object-contain md:h-9",
      },
      {
        src: "/platform-logos/woocommerce.svg",
        alt: "WooCommerce",
        width: 184,
        height: 48,
        className: "h-7 w-auto max-w-full object-contain md:h-8",
      },
    ],
  },
  {
    label: CONTENT.shopifyTitleLabel,
    logos: [
      {
        src: "/platform-logos/shopify.svg",
        alt: "Shopify",
        width: 304,
        height: 87,
        className: "h-10 w-auto min-w-20 max-w-full object-contain md:h-11",
        href: SHOPIFY_HOME_HREF,
      },
    ],
  },
  {
    label: CONTENT.magentoTitleLabel,
    logos: [
      {
        src: "/platform-logos/magento.svg",
        alt: "Magento",
        width: 332,
        height: 92,
        className: "h-10 w-auto max-w-full object-contain md:h-11",
      },
    ],
  },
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
          {CONTENT.headingLabel}
        </h2>
        <p
          data-animate-reveal
          className={`${LANDING_SPLIT_HEADER_BODY_CLASS} ${LANDING_BODY_CLASS} ${LANDING_REVEAL_CLASS}`}
        >
          {CONTENT.bodyLabel}
        </p>
      </div>

      <ul className="mt-8 grid list-none grid-cols-2 gap-3 p-0 md:mt-10 md:grid-cols-4 md:gap-4">
        {PLATFORMS.map((platform) => (
          <li
            key={platform.label}
            data-animate-card
            aria-label={platform.title ? undefined : platform.label}
            className={`flex h-full min-h-28 flex-col items-center justify-center rounded-2xl border border-border bg-card px-3 py-5 text-center sm:min-h-32 sm:px-4 sm:py-6 ${LANDING_CARD_CLASS}`}
          >
            <span className="flex w-full flex-col items-center justify-center gap-2">
              {platform.logos.length === 0 ? (
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/20 text-accent">
                  <Code2 className="size-6" aria-hidden />
                </span>
              ) : (
                platform.logos.map((logo) => {
                  const image = (
                    <Image
                      src={logo.src}
                      alt={logo.href ? "" : logo.alt}
                      width={logo.width}
                      height={logo.height}
                      unoptimized={logo.src.endsWith(".svg")}
                      sizes={LOGO_SIZES}
                      className={logo.className}
                    />
                  );

                  return logo.href ? (
                    <a
                      key={logo.src}
                      href={logo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={logo.alt}
                      className="inline-flex max-w-full"
                    >
                      {image}
                    </a>
                  ) : (
                    <span key={logo.src} className="inline-flex max-w-full">
                      {image}
                    </span>
                  );
                })
              )}
            </span>
            {platform.title ? (
              <h3 className="mt-3 font-heading text-sm font-bold leading-snug sm:text-base">{platform.title}</h3>
            ) : null}
          </li>
        ))}
      </ul>

      <div
        data-animate-reveal
        className={`mt-8 flex flex-col items-center gap-4 text-center ${LANDING_REVEAL_CLASS}`}
      >
        <p className={LANDING_BODY_CLASS}>{CONTENT.otherPlatformsLabel}</p>
        <Button asChild variant="outline" size="xl">
          <a href={ctaHref}>{CONTENT.ctaLabel}</a>
        </Button>
      </div>
    </LandingSection>
  );
};

export default Platforms;
