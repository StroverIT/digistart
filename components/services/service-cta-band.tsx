import { ArrowRight, Phone } from "lucide-react";
import { siteContact } from "@/lib/site-contact";

/** Mid-page call to action: dark band with the primary CTA and a phone link. */
export function ServiceCtaBand({
  title,
  description,
  ctaLabel = "Безплатна консултация",
  ctaHref = "#consultation",
}: {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="px-4 py-10 sm:px-6 md:py-14">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-foreground px-6 py-10 text-center text-background sm:px-10 md:py-14">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          <h2 className="font-heading text-balance text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-background/80">{description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={ctaHref}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.02] motion-reduce:hover:scale-100 sm:w-auto"
            >
              {ctaLabel}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a
              href={siteContact.phoneHref}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-base font-semibold text-background transition-colors hover:bg-white/10 sm:w-auto"
            >
              <Phone className="size-4" aria-hidden />
              {siteContact.phoneLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
