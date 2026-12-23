import type { Metadata } from "next";
import ConsultationBookingForm from "@/components/consultation/consultation-booking-form";
import ClientsLogosSection from "@/components/google/ClientsLogosSection";
import {
  LANDING_HEADING_CLASS,
} from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";
import { landingContainerClass } from "@/components/services/service-detail-ready-store-v2/shared";
import { siteContact } from "@/lib/site-contact";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Megaphone,
  Search,
  ShoppingBag,
  Store,
  Users,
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
    "Запознай се с екипа на DigiStart в София: софтуерни инженери и маркетолози, които изграждат сайтове и онлайн магазини и ги пълнят с клиенти.",
};

type TeamMember = {
  name: string;
  role: string;
  description: string;
  image?: string;
  imageAlt?: string;
  portrait?: boolean;
  /** Small note shown at the bottom of the card. */
  note?: string;
};

const BOOKING_HREF = "#booking";

const teamMembers: TeamMember[] = [
  {
    name: "Емил",
    role: "CEO и Програмист",
    description:
      "Техническият двигател на агенцията. Емил пише кода на сайтовете и онлайн магазините и се грижи да са бързи, сигурни и лесни за управление. Той е човекът, който пази сайта ти да работи перфектно, докато ти спиш.",
    image: "/people/emil-studio-polo.webp",
    imageAlt: "Емил",
    portrait: true,
  },
  {
    name: "Ния",
    role: "Дизайнер, Маркетолог и Social Media Manager",
    description:
      "Визията и гласът на марката ти. Ния създава дизайна, съдържанието и публикациите в социалните мрежи, които превръщат случайните посетители в лоялни клиенти.",
    image: "/people/nia-card.webp",
    imageAlt: "Илюстрация на Ния",
    note: "Не е AI, просто се срамува от камерата",
  },
  {
    name: "Християн",
    role: "SEO и Ads Manager",
    description:
      "Човекът, който води клиентите. Християн се грижи да те намират в Google и управлява рекламите в Google и Meta, така че всяко вложено евро да носи запитвания и продажби.",
    image: "/people/hristiyan.webp",
    imageAlt: "Християн",
    portrait: true,
  },
];

const whyChooseUs = [
  {
    title: "Над 22 години комбиниран опит",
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

const stats = [
  { value: "2020", label: "работим от" },
  { value: "5.0 ★", label: "оценка в Google" },
  { value: "6", label: "услуги от един екип" },
] as const;

const services = [
  { href: "/services/online-store", label: "Онлайн магазин", icon: ShoppingBag },
  { href: "/services/websites", label: "Изработка на сайт", icon: Code2 },
  { href: "/services/seo", label: "SEO оптимизация", icon: Search },
  { href: "/services/ads", label: "Google и Facebook реклами", icon: Megaphone },
  { href: "/services/social-media", label: "Социални мрежи", icon: Users },
  { href: "/services/google-business", label: "Google Business профил", icon: Store },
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
            За нас
          </p>
          <h1
            className={cn(
              LANDING_HEADING_CLASS,
              "mt-4 text-4xl leading-[1.08] text-balance md:text-5xl",
            )}
          >
            Хората зад DigiStart
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Млад и амбициозен екип, готов за здрава работа за постигане на успехи за местни
            бизнеси и онлайн магазини.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={BOOKING_HREF}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.02] motion-reduce:hover:scale-100 sm:w-auto"
            >
              Безплатна консултация
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="#services"
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-border bg-white/70 px-7 text-base font-semibold transition-colors hover:border-accent hover:text-accent sm:w-auto"
            >
              Какво правим
            </a>
          </div>
          <ul className="mx-auto mt-10 grid max-w-xl grid-cols-3 gap-3">
            {stats.map((stat) => (
              <li key={stat.label} className="rounded-2xl border border-white/70 bg-white/80 px-2 py-4 shadow-[var(--shadow-soft)]">
                <p className={cn(LANDING_HEADING_CLASS, "whitespace-nowrap text-xl text-accent sm:text-2xl")}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClientsLogosSection className="mb-16 border-y-0 md:mb-24" />

      <div className={cn(landingContainerClass, "space-y-16 md:space-y-24")}>
        <section className="grid gap-6 rounded-[1.75rem] border border-white/70 bg-white p-6 shadow-[var(--shadow-soft)] md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:items-center md:gap-10 md:p-10">
          <div>
            <p className="text-sm font-medium tracking-wide uppercase text-accent">Мисия</p>
            <h2 className={cn(LANDING_HEADING_CLASS, "mt-3 text-3xl md:text-4xl")}>
              Нашата мисия
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Вярваме, че местните бизнеси и онлайн магазините заслужават същото качество като големите марки. Затова един
            екип изгражда сайта или магазина ти и после го пълни с клиенти, вместо да прехвърля
            отговорността между три различни фирми. Говорим ясно, показваме резултатите и
            оставаме до теб и след пускането.
          </p>
        </section>

        <section className="space-y-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium tracking-wide uppercase text-accent">Екип</p>
            <h2 className={cn(LANDING_HEADING_CLASS, "mt-3 text-3xl md:text-4xl")}>
              Хората зад кода и рекламите
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-[var(--shadow-soft)]"
              >
                <div
                  className={cn(
                    "relative h-80 sm:h-72 lg:h-80",
                    member.portrait ? "bg-[#f3f0f2]" : "bg-white",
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
                          : "object-contain object-center"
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
                  {member.note ? (
                    <p className="mt-auto pt-4 text-sm text-muted-foreground">
                      <span className="font-semibold uppercase tracking-wide text-accent">Бележка:</span>{" "}
                      {member.note}
                    </p>
                  ) : null}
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
              Работим от 2020 г., а опитът ни в занаята е още по-дълъг.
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
                  <h3 className={cn(LANDING_HEADING_CLASS, "mt-4 text-lg leading-tight")}>{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="services" className="scroll-mt-28 space-y-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium tracking-wide uppercase text-accent">Услуги</p>
            <h2 className={cn(LANDING_HEADING_CLASS, "mt-3 text-3xl md:text-4xl")}>Какво правим</h2>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/70 bg-white p-5 shadow-[var(--shadow-soft)] transition-colors hover:border-accent/40"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/35 text-accent">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="flex-1 font-semibold">{service.label}</span>
                    <ArrowRight
                      className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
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
                Разкажи ни накратко за бизнеса си, а ние ще ти върнем конкретни следващи стъпки.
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

            <Link
              href="/contacts"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              Всички контакти и карта
              <ArrowRight className="size-4" aria-hidden />
            </Link>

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
