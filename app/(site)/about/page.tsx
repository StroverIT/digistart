import type { Metadata } from "next";
import ConsultationBookingForm from "@/components/consultation/consultation-booking-form";
import { GoogleMapsEmbed } from "@/components/seo/google-maps-embed";
import {
  LANDING_HEADING_CLASS,
} from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";
import { landingContainerClass } from "@/components/services/service-detail-ready-store-v2/shared";
import { siteContact } from "@/lib/site-contact";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  ArrowRight,
  BrainCircuit,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "За нас",
  description:
    "Запознай се с екипа на DigiStart в София и се свържи с нас за онлайн магазин, реклами, SEO и Google Business без излишна сложност.",
};

type TeamMember = {
  name: string;
  role: string;
  description: string;
  image?: string;
  imageAlt?: string;
  portrait?: boolean;
};

const BOOKING_HREF = "#booking";

const teamMembers: TeamMember[] = [
  {
    name: "Емил",
    role: "CEO, Програмист и Дизайнер",
    description:
      "Техническият двигател на агенцията. Емил превръща сложния код и дизайн в красиви, бързи и лесни за управление онлайн магазини. Той е човекът, който се грижи сайтът ти да работи перфектно, докато ти спиш.",
    image: "/people/emil-studio-polo.webp",
    imageAlt: "Емил",
    portrait: true,
  },
  {
    name: "Ния",
    role: "Маркетинг мениджър и Content Creator",
    description:
      "Гласът и стратегията. Ния знае точно как да представи продуктите ти пред правилните хора. Тя създава съдържанието и рекламите, които превръщат случайните посетители в лоялни клиенти.",
    image: "/people/nia.webp",
    imageAlt: "Илюстрация на Ния",
  },
];

const whyChooseUs = [
  {
    title: "Над 10 години комбиниран опит",
    description:
      "Видели сме много. Сблъсквали сме се с всякакви технически и маркетингови предизвикателства и знаем точно кое работи и кое - не. Не експериментираме с твоя бизнес, а прилагаме доказани практики.",
    icon: Clock3,
  },
  {
    title: "Дълбока техническа експертиза",
    description:
      "Ние не просто \"сглобяваме\" сайтове. Разбираме архитектурата зад тях. Това ни позволява да създаваме решения, които са бързи, сигурни и лесни за надграждане.",
    icon: BrainCircuit,
  },
  {
    title: "Говорим на твоя език",
    description:
      "Имаме огромен опит в комуникацията с клиенти. Забрави за неразбираемия IT жаргон. Обясняваме всичко просто, ясно и прозрачно, уважавайки твоето време.",
    icon: MessageCircle,
  },
] as const;

const socials = [
  { href: siteContact.facebook, label: "Facebook", icon: Facebook },
  { href: siteContact.instagram, label: "Instagram", icon: Instagram },
  { href: siteContact.linkedin, label: "LinkedIn", icon: Linkedin },
] as const;

export default function AboutPage() {
  return (
    <div className="pb-16 md:pb-24">
      <section className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-soft)" }}
        />
        <div className={cn(landingContainerClass, "mx-auto max-w-3xl text-center")}>
          <p className="text-sm font-medium tracking-wide uppercase text-accent">
            Без сложни термини. Само реални хора.
          </p>
          <h1
            className={cn(
              LANDING_HEADING_CLASS,
              "mt-4 text-4xl leading-[1.08] text-balance md:text-5xl",
            )}
          >
            Кои сме ние и как да се свържеш с нас?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Ние сме екипът, който помага на малки бизнеси, странични проекти и създатели да
            стартират онлайн без излишна сложност.
          </p>
          <a
            href={BOOKING_HREF}
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.02] motion-reduce:hover:scale-100"
          >
            Безплатна консултация
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </section>

      <div className={cn(landingContainerClass, "space-y-16 md:space-y-24")}>
        <section className="grid gap-6 rounded-[1.75rem] border border-white/70 bg-white p-6 shadow-[var(--shadow-soft)] md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:items-center md:gap-10 md:p-10">
          <div>
            <p className="text-sm font-medium tracking-wide uppercase text-accent">Мисия</p>
            <h2 className={cn(LANDING_HEADING_CLASS, "mt-3 text-3xl md:text-4xl")}>
              Нашата мисия
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Вярваме, че добра идея не трябва да чака бюджет от хиляди евро, за да стигне до
            първите си клиенти. Нашата цел е да ти дадем бърз, ясен и бюджетен онлайн старт, за да
            тестваш пазара, да намалиш ръчната работа и да продаваш по-спокойно.
          </p>
        </section>

        <section className="space-y-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium tracking-wide uppercase text-accent">Екип</p>
            <h2 className={cn(LANDING_HEADING_CLASS, "mt-3 text-3xl md:text-4xl")}>
              Хората зад кода и рекламите
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-[var(--shadow-soft)]"
              >
                <div
                  className={cn(
                    "relative h-72 sm:h-80 md:h-[26rem]",
                    member.portrait ? "bg-[#f3f0f2]" : "bg-secondary",
                  )}
                  aria-hidden={member.image ? undefined : true}
                >
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.imageAlt ?? member.name}
                      fill
                      sizes="(max-width: 768px) 90vw, 520px"
                      className={
                        member.portrait
                          ? "object-cover object-[center_18%]"
                          : "object-contain p-8 sm:p-10"
                      }
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-3xl font-semibold text-accent">
                      {member.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6 md:p-7">
                  <h3 className={cn(LANDING_HEADING_CLASS, "text-2xl")}>{member.name}</h3>
                  <p className="text-sm font-medium text-accent">{member.role}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {member.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium tracking-wide uppercase text-accent">Защо ние</p>
            <h2 className={cn(LANDING_HEADING_CLASS, "mt-3 text-3xl md:text-4xl")}>
              Защо да ни се довериш?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Ние сме нова агенция, но далеч не сме нови в занаята.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-[1.75rem] border border-white/70 bg-white p-6 shadow-[var(--shadow-soft)]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/35 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="booking"
          className="grid scroll-mt-28 grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-2"
        >
          <div className="space-y-6 rounded-[1.75rem] border border-white/70 bg-white p-6 shadow-[var(--shadow-soft)] md:p-8">
            <div className="space-y-3">
              <p className="text-sm font-medium tracking-wide uppercase text-accent">
                Контакти
              </p>
              <h2 className={cn(LANDING_HEADING_CLASS, "text-2xl md:text-3xl")}>
                Пиши ни, ако искаш ясен план за растеж
              </h2>
              <p className="text-muted-foreground">
                Сподели накратко за твоя магазин, а ние ще ти върнем конкретни
                следващи стъпки без излишна сложност.
              </p>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <a
                  href={`mailto:${siteContact.email}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-accent sm:text-base"
                >
                  {siteContact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <a
                  href={siteContact.phoneHref}
                  className="text-sm text-muted-foreground transition-colors hover:text-accent sm:text-base"
                >
                  {siteContact.phoneLabel}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <a
                  href={siteContact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-accent sm:text-base"
                >
                  <span className="block font-medium text-foreground">
                    {siteContact.businessName}
                  </span>
                  {siteContact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </li>
            </ul>

            <GoogleMapsEmbed className="max-w-full" compact />

            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <ConsultationBookingForm
            source="public"
            title="Свържи се с нас"
            description="Избери удобен ден и час, остави контакт и ще се чуем с конкретни идеи за твоя бизнес."
            submitLabel="Изпрати запитване"
          />
        </section>
      </div>
    </div>
  );
}
