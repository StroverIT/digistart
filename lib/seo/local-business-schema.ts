import { SITE_METADATA_BASE } from "@/lib/seo/open-graph";
import { OPENING_HOURS_DAYS, siteContact } from "@/lib/site-contact";

/** Keep in sync with the services listed in the Google Business Profile. */
const SERVICES: ReadonlyArray<{ name: string; path: string; price?: string }> = [
  { name: "Google Ads реклама", path: "/services/ads" },
  { name: "Meta реклама (Facebook и Instagram)", path: "/services/ads" },
  {
    name: "Оптимизация на Google Business профил",
    path: "/services/google-business",
    price: "250",
  },
  { name: "SEO оптимизация", path: "/services/seo" },
  { name: "Изработка на уебсайтове", path: "/services/websites" },
  { name: "Изработка на онлайн магазини", path: "/services/online-store" },
  { name: "Управление на социални мрежи", path: "/services/social-media" },
  { name: "AI автоматизации за бизнеса", path: "/services/ai-automation" },
];

export function buildLocalBusinessJsonLd() {
  const siteUrl = SITE_METADATA_BASE.origin;

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#localbusiness`,
    name: siteContact.businessNameFull,
    alternateName: siteContact.businessName,
    description:
      "Рекламна агенция в София: Google Ads, Meta Ads, SEO, Google Business оптимизация, онлайн магазини и дигитален маркетинг.",
    url: siteUrl,
    telephone: "+359877187271",
    email: siteContact.email,
    image: `${siteUrl}/sending-covers/og-brand.png`,
    logo: `${siteUrl}/logo.png`,
    foundingDate: siteContact.foundingDate,
    founder: { "@type": "Person", name: "Емил Златинов" },
    knowsLanguage: ["bg", "en"],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteContact.streetAddress,
      addressLocality: siteContact.addressLocality,
      postalCode: siteContact.postalCode,
      addressCountry: siteContact.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteContact.geo.latitude,
      longitude: siteContact.geo.longitude,
    },
    areaServed: {
      "@type": "City",
      name: siteContact.areaServed,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Услуги на рекламна агенция DigiStart",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        ...(service.price
          ? {
              price: service.price,
              priceCurrency: "EUR",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: service.price,
                priceCurrency: "EUR",
                unitCode: "MON",
              },
            }
          : {}),
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: `${siteUrl}${service.path}`,
          areaServed: { "@type": "City", name: siteContact.areaServed },
        },
      })),
    },
    sameAs: [
      siteContact.googleMapsUrl,
      siteContact.googleMapsCidUrl,
      siteContact.facebook,
      siteContact.instagram,
      siteContact.linkedin,
    ],
    hasMap: siteContact.googleMapsUrl,
    priceRange: "$$",
    openingHours: siteContact.openingHours.schemaRange,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: OPENING_HOURS_DAYS.map((day) => day.dayOfWeek),
        opens: siteContact.openingHours.opens,
        closes: siteContact.openingHours.closes,
      },
    ],
  } as const;
}
