import type { Metadata } from "next";
import { Clock3, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import ConsultationBookingForm from "@/components/consultation/consultation-booking-form";
import { GoogleMapsEmbed } from "@/components/seo/google-maps-embed";
import { SITE_METADATA_BASE } from "@/lib/seo/open-graph";
import { siteContact } from "@/lib/site-contact";

export const metadata: Metadata = {
  title: "Контакти",
  description: `Свържи се с DigiStart, рекламна агенция в София: телефон ${siteContact.phoneLabel}, имейл ${siteContact.email}, адрес ${siteContact.addressSingleLine}.`,
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  const siteUrl = SITE_METADATA_BASE.origin;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${siteUrl}/contacts`,
    name: "Контакти – DigiStart",
    about: { "@id": `${siteUrl}/#localbusiness` },
  };

  const socials = [
    { href: siteContact.facebook, label: "Facebook", icon: Facebook },
    { href: siteContact.instagram, label: "Instagram", icon: Instagram },
    { href: siteContact.linkedin, label: "LinkedIn", icon: Linkedin },
  ];

  return (
    <div className="pt-24 pb-16 md:pt-28 md:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4 space-y-12 md:space-y-16">
        <section className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-sm font-medium tracking-wide uppercase text-accent">Контакти</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Свържи се с DigiStart
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground">
            Обади се, пиши ни или запази час за безплатна консултация. Отговаряме бързо.
          </p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-6">
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Телефон</p>
                  <a
                    href={siteContact.phoneHref}
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    {siteContact.phoneLabel}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Имейл</p>
                  <a
                    href={`mailto:${siteContact.email}`}
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    {siteContact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Адрес</p>
                  <a
                    href={siteContact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    {siteContact.businessName}, {siteContact.addressSingleLine}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock3 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Работно време</p>
                  <p className="text-muted-foreground">{siteContact.openingHours.note}</p>
                  <p className="text-muted-foreground">
                    {siteContact.onlineOperatingHours.label}: {siteContact.onlineOperatingHours.note}
                  </p>
                </div>
              </li>
            </ul>

            <GoogleMapsEmbed className="max-w-full" />

            <div className="flex items-center gap-3">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div id="booking">
            <ConsultationBookingForm
              source="public"
              title="Запази безплатна консултация"
              description="Избери удобен ден и час, остави контакт и ще се чуем с конкретни идеи за твоя бизнес."
              submitLabel="Изпрати запитване"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
