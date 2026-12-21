"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SitePreviewViewer } from "@/components/preview/site-preview-viewer";
import { LandingSection } from "./shared";
import { LANDING_CARD_CLASS, LANDING_HEADING_CLASS, LANDING_REVEAL_CLASS, LANDING_SECTION_TITLE_CENTER_CLASS } from "./landing-animation-classes";
import { useLandingScrollAnimations } from "./use-landing-scroll-animations";

const stars = Array.from({ length: 5 });
const RESTYLED_SITE_URL = "https://restyled.bg";

const STATS = [
  { value: "~3", label: "поръчки на ден" },
  { value: "~90", label: "поръчки на месец" },
  { value: "10 000+", label: "продукта в каталога" },
];

const RealShop = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.12, staggerCard: 0.16 });

  return (
    <LandingSection ref={sectionRef} id="real-shop" className="bg-muted/30">
      <h2
        data-animate-reveal
        className={`${LANDING_HEADING_CLASS} ${LANDING_SECTION_TITLE_CENTER_CLASS} ${LANDING_REVEAL_CLASS}`}
      >
        Как реално изглежда готов онлайн магазин
      </h2>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          data-animate-card
          className={`relative order-2 aspect-[4/3] w-full lg:order-1 ${LANDING_CARD_CLASS}`}
        >
          <Image
            src="/restyled-mockup.webp"
            alt="Онлайн магазинът на Restyled на лаптоп и телефон"
            fill
            className="object-contain p-4"
            sizes="(max-width: 1024px) 100vw, 50vw"
            loading="lazy"
          />
        </div>

        <div className="order-1 space-y-6 lg:order-2">
          <div data-animate-reveal className={`flex flex-wrap items-center gap-4 ${LANDING_REVEAL_CLASS}`}>
            <div>
              <h3 className="font-heading text-2xl font-bold sm:text-3xl">Restyled</h3>
              <div className="mt-1 flex items-center gap-1" role="img" aria-label="5 от 5 звезди">
                {stars.map((_, index) => (
                  <Star key={index} className="size-5 text-amber-400" fill="currentColor" />
                ))}
              </div>
            </div>
            <Button type="button" variant="outline" className="ml-auto gap-2" onClick={() => setPreviewOpen(true)}>
              Виж сайта
              <ExternalLink className="size-4" aria-hidden />
            </Button>
          </div>

          <ul data-animate-reveal className={`grid grid-cols-3 gap-3 ${LANDING_REVEAL_CLASS}`}>
            {STATS.map((stat) => (
              <li key={stat.label} className="rounded-2xl border border-border bg-card px-2 py-4 text-center">
                <p className="whitespace-nowrap font-heading text-xl font-bold text-accent sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{stat.label}</p>
              </li>
            ))}
          </ul>

          <p data-animate-reveal className={`text-base leading-relaxed sm:text-lg ${LANDING_REVEAL_CLASS}`}>
            <span className="font-bold">Преди:</span> продаваше основно в чата. За всеки продукт
            клиентите питаха дали е наличен и в какви размери, а растежът спираше още при 500
            продукта.
          </p>
          <p
            data-animate-reveal
            className={`border-t border-border pt-4 text-base leading-relaxed text-foreground sm:text-lg ${LANDING_REVEAL_CLASS}`}
          >
            <span className="font-bold">След:</span> магазинът е написан на код, с админ панел,
            съобразен с нуждите на клиента. Каталогът има над 10 000 продукта, а поръчките идват
            сами, около 3 на ден. Работата му е да добавя продукти и да пакетира.
          </p>
        </div>
      </div>

      <SitePreviewViewer
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        src={RESTYLED_SITE_URL}
        title="Restyled"
      />
    </LandingSection>
  );
};

export default RealShop;
