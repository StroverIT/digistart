import type { Metadata } from "next";
import dynamic from "next/dynamic";
import ClientsLogosSection from "@/components/google/ClientsLogosSection";
import { ServiceHero } from "@/components/services/service-hero";
import { SerpMockup } from "@/components/services/service-detail-seo/seo-visuals";
import { SeoInnerNavigation, SeoProblem } from "@/components/services/service-detail-seo/Sections";
import { landingContainerClass } from "@/components/services/service-detail-ready-store-v2/shared";
import { SEO_CONSULTATION, SEO_FAQ, SEO_HERO, SEO_PAGE_PATH } from "@/config/service-landing/seo";
import { SITE_METADATA_BASE, ogImageMetadata } from "@/lib/seo/open-graph";
import { siteContact } from "@/lib/site-contact";

const SeoBenefits = dynamic(() => import("@/components/services/service-detail-seo/Benefits"));
const SeoReports = dynamic(() =>
  import("@/components/services/service-detail-seo/Sections").then((mod) => ({
    default: mod.SeoReports,
  })),
);
const SeoAudit = dynamic(() =>
  import("@/components/services/service-detail-seo/Sections").then((mod) => ({
    default: mod.SeoAudit,
  })),
);
const PasFaqSection = dynamic(() =>
  import("@/components/services/service-pas-landing/faq-section").then((mod) => ({
    default: mod.PasFaqSection,
  })),
);
const ServiceBuyConsultationFormSection = dynamic(() =>
  import("@/components/services/service-buy-consultation-section").then((mod) => ({
    default: mod.ServiceBuyConsultationFormSection,
  })),
);

export const metadata: Metadata = {
  title: "SEO оптимизация",
  description:
    "SEO оптимизация на сайтове и онлайн магазини: технически одит, ключови думи, съдържание и локално SEO в Google. Безплатен SEO одит от DigiStart, София.",
  alternates: { canonical: SEO_PAGE_PATH },
  ...ogImageMetadata("generic", "DigiStart – SEO оптимизация"),
};

function SeoJsonLd() {
  const siteUrl = SITE_METADATA_BASE.origin;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "SEO оптимизация",
      serviceType: "SEO оптимизация",
      url: `${siteUrl}${SEO_PAGE_PATH}`,
      description: metadata.description,
      areaServed: { "@type": "City", name: siteContact.areaServed },
      provider: { "@id": `${siteUrl}/#localbusiness` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SEO_FAQ.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function SeoPage() {
  return (
    <section>
      <SeoJsonLd />
      <ServiceHero config={SEO_HERO} visual={<SerpMockup highlightYou="top" />} />
      <ClientsLogosSection className="border-y-0 pb-14 md:pb-16" containerClassName={landingContainerClass} />
      <div className="bg-white pt-10 md:rounded-t-4xl md:-mt-10">
        <SeoInnerNavigation />
        <SeoProblem />
        <SeoBenefits />
        <SeoReports />
        <SeoAudit />
      </div>

      <ServiceBuyConsultationFormSection consultation={SEO_CONSULTATION} />
      <PasFaqSection {...SEO_FAQ} />
    </section>
  );
}
