import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Megaphone,
  Search,
  ShoppingBag,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";
import { LANDING_HEADING_CLASS } from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Благодарим",
  description: "Получихме заявката ти. Разгледай и другите услуги на DigiStart.",
  robots: { index: false, follow: true },
};

const MESSAGES = {
  tips: {
    title: "Провери пощата си",
    description: "Изпратихме ти клипа с 3-те безплатни съвета.",
    steps: [
      "Отвори имейла от DigiStart. Ако не го виждаш, провери папка „Спам“.",
      "Гледай краткия клип с 3-те съвета.",
      "Приложи ги още днес и следи как се движиш в Google.",
    ],
  },
  analysis: {
    title: "Получихме заявката ти",
    description: "Ще ти се обадим, за да уточним детайлите за бизнеса ти.",
    steps: [
      "Обаждаме ти се по телефона и уточняваме детайлите.",
      "Записваме персонализиран клип с анализ на профила ти и конкурентите в района.",
      "Получаваш го на имейл и решаваш дали да го приложиш сам или с нас.",
    ],
  },
} as const;

type Service = { href: string; title: string; description: string; icon: LucideIcon };

const FEATURED: Service = {
  href: "/services/google-business",
  title: "Google Business профил",
  description:
    "Искаш да не губиш време с анализа и съветите? Ние оптимизираме профила ти, за да те намират в Google Карти и да ти звънят.",
  icon: Store,
};

const SERVICES: Service[] = [
  {
    href: "/services/seo",
    title: "SEO оптимизация",
    description: "Сайтът ти по-високо в Google за търсенията, които носят клиенти.",
    icon: Search,
  },
  {
    href: "/services/ads",
    title: "Google и Facebook реклами",
    description: "Реклами, които носят запитвания и продажби.",
    icon: Megaphone,
  },
  {
    href: "/services/websites",
    title: "Изработка на сайт",
    description: "Бърз сайт, който води към обаждане или запитване.",
    icon: Code2,
  },
  {
    href: "/services/online-store",
    title: "Онлайн магазин",
    description: "Магазин по поръчка, на код или на платформа.",
    icon: ShoppingBag,
  },
  {
    href: "/services/social-media",
    title: "Социални мрежи",
    description: "Редовно съдържание във Facebook и Instagram.",
    icon: Users,
  },
];

export default async function GoogleThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const message = from === "tips" ? MESSAGES.tips : MESSAGES.analysis;

  return (
    <div className="bg-linear-to-b from-white via-background to-primary/30">
      <main className="mx-auto w-full max-w-[1100px] px-4 pb-16 pt-20 sm:px-6 md:px-10 md:pb-24 md:pt-28">
        {/* Confirmation + next steps (kept compact so the services are visible) */}
        <section className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] sm:p-6 lg:rounded-3xl lg:p-10">
          <div className="min-w-0 flex-1">
            <h1 className={cn(LANDING_HEADING_CLASS, "text-xl leading-tight sm:text-2xl lg:text-4xl")}>
              Благодарим! {message.title}
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-base lg:mt-3 lg:text-lg">
              {message.description}
            </p>
            <ol className="mt-3 grid gap-1.5 md:grid-cols-3 md:gap-4 lg:mt-8 lg:gap-8">
              {message.steps.map((step, index) => (
                <li key={step} className="flex gap-2 text-sm leading-snug text-foreground lg:gap-3 lg:text-base lg:leading-relaxed">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground lg:size-8 lg:text-sm">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services */}
        <section className="mt-8 md:mt-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Докато чакаш</p>
            <h2 className={cn(LANDING_HEADING_CLASS, "mt-3 text-balance text-2xl sm:text-3xl")}>
              Разгледай и другите ни услуги
            </h2>
          </div>

          <Link
            href={FEATURED.href}
            className="group mt-8 flex flex-col gap-5 rounded-3xl bg-foreground p-6 text-background shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5 sm:flex-row sm:items-center sm:p-8"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <FEATURED.icon className="size-7" aria-hidden />
            </span>
            <div className="flex-1">
              <span className="inline-flex rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
                Препоръчано за теб
              </span>
              <h3 className={cn(LANDING_HEADING_CLASS, "mt-3 text-xl sm:text-2xl")}>{FEATURED.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-background/80">{FEATURED.description}</p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground sm:self-center">
              Виж повече
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>

          <ul className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/40"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/30 text-accent">
                    <service.icon className="size-5" aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-2 font-semibold">
                      {service.title}
                      <ArrowRight
                        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden
                      />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

      </main>
    </div>
  );
}
