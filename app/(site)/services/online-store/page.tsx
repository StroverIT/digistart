import type { Metadata } from "next";
import dynamic from "next/dynamic";
import ClientsLogosSection from "@/components/google/ClientsLogosSection";
import { ServiceHero } from "@/components/services/service-hero";
import { ServiceCtaBand } from "@/components/services/service-cta-band";
import { StoreHeroVisual } from "@/components/services/service-detail-ready-store-v2/store-hero-visual";
import { landingContainerClass } from "@/components/services/service-detail-ready-store-v2/shared";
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
      <ServiceHero config={CUSTOM_STORE_HERO} visual={<StoreHeroVisual />} />
      <ClientsLogosSection className="border-y-0 pb-14 md:pb-16" containerClassName={landingContainerClass} />
      <div className="bg-white pt-10 md:rounded-t-4xl md:-mt-10">
        <InnerNavigation items={CUSTOM_STORE_SECTION_NAV} />
        <Platforms />
        <RealShop />
        <ServiceCtaBand
          title="Искаш магазин, който продава така?"
          description="Разкажи ни какво продаваш. След безплатната консултация получаваш ясна оферта с цена и срок, без скрити такси."
        />
        <Benefits title={CUSTOM_STORE_BENEFITS_TITLE} />
        <AdminPanel ctaHref="#consultation" ctaLabel="Безплатна консултация" />
        <MarketingTools />
        <BuiltInChat
          example={{
            question: "Може ли да добавим нов размер на продукт?",
            answer: "Готово ✅ Добавихме го преди 10 минути.",
          }}
        />
      </div>

      <ServiceBuyConsultationFormSection consultation={ONLINE_STORE_CONSULTATION} />
      <PasFaqSection {...CUSTOM_STORE_FAQ} />
    </section>
  );
}
