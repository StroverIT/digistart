import type { Metadata } from "next";
import ClientsLogosSection from "@/components/google/ClientsLogosSection";
import ReviewsSection from "@/components/services/service-detail-google-business-v2/ReviewsSection";
import { BookingForm } from "@/components/home/booking-form";
import { CaseStudy } from "@/components/home/case-study";
import { HomeHero } from "@/components/home/hero";
import { LocalServicesSection } from "@/components/home/local-services-section";
import { PasFaqSection } from "@/components/services/service-pas-landing/faq-section";
import { buildHomeFaqJsonLd, HOME_FAQ } from "@/config/home-faq";
import { PrioritiesSection } from "@/components/home/priorities-section";
import { landingContainerClass } from "@/components/services/service-detail-ready-store-v2/shared";
import { TargetAudiencesTeaser } from "@/components/home/target-audiences-teaser";
// import { PathTabs } from "@/components/home/path-tabs";
import { HOME_PATHS, parsePathKey } from "@/lib/data/home-paths";
import { HOME_PATH_OG_COVER, OG_COVER } from "@/lib/seo/open-graph";

const HOME_METADATA = {
  title: {
    absolute: "Рекламна агенция София | DigiStart",
  },
  description:
    "Рекламна агенция в София: Google Ads, Meta Ads, SEO, Google Business и онлайн магазини. Стратегия и изпълнение от един екип. Безплатна консултация.",
  openGraphTitle: "Рекламна агенция София | DigiStart",
  openGraphDescription:
    "Google Ads, Meta, SEO, Google Business и онлайн магазини за бизнеси в София. Запиши безплатна консултация.",
} as const;

type HomePageProps = {
  searchParams: Promise<{ path?: string }>;
};

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const { path } = await searchParams;
  const pathKey = parsePathKey(path);
  const cover = pathKey ? HOME_PATH_OG_COVER[pathKey] : OG_COVER.generic;
  const pathLabel = pathKey
    ? HOME_PATHS.find((entry) => entry.key === pathKey)?.label
    : null;
  const alt = pathLabel
    ? `DigiStart – ${pathLabel}`
    : "Рекламна агенция София | DigiStart";

  return {
    title: HOME_METADATA.title,
    description: HOME_METADATA.description,
    openGraph: {
      title: HOME_METADATA.openGraphTitle,
      description: HOME_METADATA.openGraphDescription,
      images: [
        {
          url: cover,
          width: 2400,
          height: 1260,
          alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: HOME_METADATA.openGraphTitle,
      description: HOME_METADATA.openGraphDescription,
      images: [cover],
    },
  };
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ClientsLogosSection containerClassName={landingContainerClass} />
      <PrioritiesSection />
      <BookingForm showBadge={false} />
      <LocalServicesSection />
      {/* <PathTabs /> */}
      <CaseStudy />
      <ReviewsSection containerClassName={landingContainerClass} />
      <PasFaqSection
        items={HOME_FAQ}
        eyebrow="Въпроси"
        title="Често задавани въпроси"
        headingFontClass="font-heading"
        titleClassName="mb-3 mt-5 text-3xl font-bold tracking-tight md:text-5xl"
        answerClassName="text-muted-foreground"
        className="bg-transparent py-20 md:py-28"
      />
      <TargetAudiencesTeaser />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildHomeFaqJsonLd()) }}
      />
    </>
  );
}
