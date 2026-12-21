import type { Metadata } from "next";
import dynamic from "next/dynamic";
import HeroSection from "@/components/services/service-detail-ready-store-v2/HeroSection";
import { ONLINE_STORE_CONSULTATION } from "@/config/service-landing/online-store";
import {
  CUSTOM_STORE_BENEFITS_TITLE,
  CUSTOM_STORE_FAQ,
  CUSTOM_STORE_HERO,
  CUSTOM_STORE_SECTION_NAV,
} from "@/config/service-landing/online-store-custom";
import { ogImageMetadata } from "@/lib/seo/open-graph";

const InnerNavigation = dynamic(
  () => import("@/components/services/service-detail-ready-store-v2/InnerNavigation"),
);

const PasFaqSection = dynamic(() =>
  import("@/components/services/service-pas-landing/faq-section").then((mod) => ({
    default: mod.PasFaqSection,
  })),
);

const Platforms = dynamic(
  () => import("@/components/services/service-detail-ready-store-v2/Platforms"),
);

const Benefits = dynamic(
  () => import("@/components/services/service-detail-ready-store-v2/Benefits"),
);
const BuiltInChat = dynamic(
  () => import("@/components/services/service-detail-ready-store-v2/BuiltInChat"),
);
const MarketingTools = dynamic(
  () => import("@/components/services/service-detail-ready-store-v2/MarketingTools"),
);
const AdminPanel = dynamic(
  () => import("@/components/services/service-detail-ready-store-v2/AdminPanel"),
);
const RealShop = dynamic(
  () => import("@/components/services/service-detail-ready-store-v2/RealShop"),
);
const ServiceBuyConsultationFormSection = dynamic(() =>
  import("@/components/services/service-buy-consultation-section").then((mod) => ({
    default: mod.ServiceBuyConsultationFormSection,
  })),
);

export const metadata: Metadata = {
  title: "Изработка на онлайн магазин по поръчка",
  description:
    "Изработка на онлайн магазин по поръчка: написан на код или на WordPress, WooCommerce, Shopify и Magento. Плащания, куриери и проследяване. Безплатна консултация.",
  ...ogImageMetadata("onlineStore", "DigiStart – Онлайн магазин"),
};

export default function OnlineStorePage() {
  return (
    <section>
      <HeroSection hero={CUSTOM_STORE_HERO} ctaHref="#consultation" eyebrowAsH1 />
      <div className="bg-white pt-10 md:rounded-t-4xl md:-mt-10">
        <InnerNavigation items={CUSTOM_STORE_SECTION_NAV} />
        <Platforms />
        <Benefits title={CUSTOM_STORE_BENEFITS_TITLE} />
        <BuiltInChat />
        <MarketingTools />
        <AdminPanel ctaHref="#consultation" />
        <RealShop />
      </div>

      <ServiceBuyConsultationFormSection consultation={ONLINE_STORE_CONSULTATION} />
      <PasFaqSection {...CUSTOM_STORE_FAQ} />
    </section>
  );
}
