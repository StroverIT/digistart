"use client";

import { useRef } from "react";
import { LandingSection } from "@/components/services/service-detail-ready-store-v2/shared";
import HeroVideo from "@/components/services/service-detail-ready-store-v2/HeroVideo";
import { LANDING_REVEAL_CLASS } from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";
import { useSectionScrollAnimations } from "@/components/services/service-pas-landing/use-section-scroll-animations";
import { cn } from "@/lib/utils";
import { gbContainerClass } from "./shared";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionScrollAnimations(sectionRef, {
    staggerReveal: 0.14,
    animateOnMount: true,
  });

  return (
    <LandingSection
      ref={sectionRef}
      className="border-b-0 bg-linear-to-b from-white to-primary/50 !pt-0 pb-8 md:pb-12 lg:pb-14"
      contentClassName={`${gbContainerClass} pt-[calc(var(--site-header-height)+1.5rem)] md:pt-[calc(var(--site-header-height-md)+2rem)]`}
    >
      <div className="mx-auto flex w-full flex-col items-center justify-start gap-4 text-center sm:gap-8 md:gap-10">
        <h1
          data-animate-reveal
          className={cn(
            "font-sans text-sm font-semibold uppercase tracking-widest text-accent",
            LANDING_REVEAL_CLASS,
          )}
        >
          Оптимизация на Google Business профил
        </h1>
        <p
          data-animate-reveal
          className={cn(
            "font-heading -mt-2 w-full text-balance text-4xl font-medium leading-[1.15] tracking-tight text-foreground sm:-mt-4 sm:text-5xl sm:leading-[1.15] md:text-5xl lg:text-6xl lg:leading-[1.1]",
            LANDING_REVEAL_CLASS,
          )}
        >
          <span className="font-extrabold">Единствените две неща</span>, които трябва да
          знаете за маркетинга
        </p>
        <div data-animate-reveal className={cn("w-full", LANDING_REVEAL_CLASS)}>
          <HeroVideo
            videoId="8t4u-QhVE60"
            title="Единствените две неща, които трябва да знаете за маркетинга"
            thumbnailSrc="/video-thumbnail.webp"
            muteOnPlay
          />
        </div>
      </div>
    </LandingSection>
  );
};

export default HeroSection;
