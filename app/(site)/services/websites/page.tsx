import type { Metadata } from "next";
import dynamic from "next/dynamic";
import ClientsLogosSection from "@/components/google/ClientsLogosSection";
import { ServiceHero } from "@/components/services/service-hero";
import { landingContainerClass } from "@/components/services/service-detail-ready-store-v2/shared";
import { SiteMockup } from "@/components/services/service-detail-websites/website-visuals";
import {
  WebsitesInnerNavigation,
  WebsitesProblem,
} from "@/components/services/service-detail-websites/Sections";
import {
  WEBSITES_CONSULTATION,
  WEBSITES_FAQ,
  WEBSITES_HERO,
  WEBSITES_PAGE_PATH,
} from "@/config/service-landing/websites";
import { SITE_METADATA_BASE, ogImageMetadata } from "@/lib/seo/open-graph";
import { siteContact } from "@/lib/site-contact";

const WebsitesBenefits = dynamic(
  () => import("@/components/services/service-detail-websites/Benefits"),
);
const BuiltInChat = dynamic(
  () => import("@/components/services/service-detail-ready-store-v2/BuiltInChat"),
);
const WebsitesProcess = dynamic(() =>
  import("@/components/services/service-detail-websites/Sections").then((mod) => ({
    default: mod.WebsitesProcess,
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
  title: "Изработка на сайт",
  description:
    "Изработка на сайт по поръчка от DigiStart, София: бърз дизайн, версия за телефон, SEO основа и форми за запитвания. На код или на WordPress. Безплатна консултация.",
  alternates: { canonical: WEBSITES_PAGE_PATH },
  ...ogImageMetadata("generic", "DigiStart – Изработка на уебсайтове"),
};

function WebsitesJsonLd() {
  const siteUrl = SITE_METADATA_BASE.origin;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Изработка на уебсайтове",
      serviceType: "Изработка на уебсайтове",
      url: `${siteUrl}${WEBSITES_PAGE_PATH}`,
      description: metadata.description,
      areaServed: { "@type": "City", name: siteContact.areaServed },
      provider: { "@id": `${siteUrl}/#localbusiness` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: WEBSITES_FAQ.items.map((item) => ({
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

export default function WebsitesPage() {
  return (
    <section>
      <WebsitesJsonLd />
      <ServiceHero config={WEBSITES_HERO} visual={<SiteMockup variant="after" />} />
      <ClientsLogosSection className="border-y-0 pb-14 md:pb-16" containerClassName={landingContainerClass} />
      <div className="bg-white pt-10 md:rounded-t-4xl md:-mt-10">
        <WebsitesInnerNavigation />
        <WebsitesProblem />
        <WebsitesBenefits />
        <BuiltInChat
          example={{
            question: "Може ли да сменим текста на началната страница?",
            answer: "Готово ✅ Сменихме го преди 10 минути.",
          }}
        />
        <WebsitesProcess />
      </div>

      <ServiceBuyConsultationFormSection consultation={WEBSITES_CONSULTATION} />
      <PasFaqSection {...WEBSITES_FAQ} />
    </section>
  );
}
