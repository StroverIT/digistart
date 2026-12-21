import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { BookingForm } from "@/components/home/booking-form";
import { Faq, type FaqItem } from "@/components/ui/faq";
import { SITE_METADATA_BASE } from "@/lib/seo/open-graph";
import { siteContact } from "@/lib/site-contact";

export type SimpleServiceFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type SimpleServicePageProps = {
  /** Path of the page, e.g. "/services/seo". Used for schema and analytics. */
  path: string;
  /** Service name for schema and the booking source label. */
  serviceName: string;
  eyebrow: string;
  title: string;
  intro: string;
  features: SimpleServiceFeature[];
  steps: { title: string; description: string }[];
  faq: FaqItem[];
  analyticsCtaId: string;
  relatedLinks?: { href: string; label: string }[];
};

/** Plain, server-rendered service landing page with Service + FAQPage JSON-LD. */
export function SimpleServicePage({
  path,
  serviceName,
  eyebrow,
  title,
  intro,
  features,
  steps,
  faq,
  analyticsCtaId,
  relatedLinks = [],
}: SimpleServicePageProps) {
  const siteUrl = SITE_METADATA_BASE.origin;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: serviceName,
      serviceType: serviceName,
      url: `${siteUrl}${path}`,
      description: intro,
      areaServed: { "@type": "City", name: siteContact.areaServed },
      provider: { "@id": `${siteUrl}/#localbusiness` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <div className="pt-24 md:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container mx-auto px-4 space-y-16 md:space-y-24">
        <section className="max-w-4xl mx-auto text-center space-y-5">
          <p className="text-sm font-medium tracking-wide uppercase text-accent">{eyebrow}</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-balance">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">{intro}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="#booking"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Безплатна консултация
            </Link>
            <a
              href={siteContact.phoneHref}
              className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
            >
              {siteContact.phoneLabel}
            </a>
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center">Какво включва услугата</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-border bg-card p-6 space-y-4"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold leading-tight">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center">Как работим</h2>
          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5 md:p-6"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <div className="space-y-1">
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center">Често задавани въпроси</h2>
          <Faq items={faq} />
        </section>

        {relatedLinks.length > 0 ? (
          <section className="max-w-3xl mx-auto text-center space-y-3">
            <h2 className="text-lg font-semibold">Свързани услуги</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-border px-4 py-2 text-sm hover:border-accent hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <div id="booking">
        <BookingForm
          sourcePage={`${serviceName} (${path})`}
          analyticsPath={path}
          analyticsCtaId={analyticsCtaId}
        />
      </div>
    </div>
  );
}
