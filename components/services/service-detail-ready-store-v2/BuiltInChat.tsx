"use client";

import { useRef } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { siteContact } from "@/lib/site-contact";
import { LandingSection } from "./shared";
import { LANDING_CARD_CLASS, LANDING_HEADING_CLASS, LANDING_REVEAL_CLASS, LANDING_SECTION_TITLE_CENTER_CLASS } from "./landing-animation-classes";
import { useLandingScrollAnimations } from "./use-landing-scroll-animations";

const WEEK_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"] as const;

const CHANNELS = [
  { label: "Телефон", href: siteContact.phoneHref, icon: Phone },
  { label: "Viber", href: siteContact.viberHref, icon: MessageCircle },
  { label: "Имейл", href: `mailto:${siteContact.email}`, icon: Mail },
] as const;

/** "Always online" status card: hours and every weekday lit. */
function OnlineStatusVisual() {
  return (
    <div className="w-full max-w-sm rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/15 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="relative flex size-3">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex size-3 rounded-full bg-primary" />
        </span>
        <span className="text-sm font-semibold uppercase tracking-widest text-primary">На линия</span>
      </div>
      <p className="mt-4 font-heading text-4xl font-bold text-white sm:text-5xl">09:00 – 22:00</p>
      <ul className="mt-6 grid grid-cols-7 gap-1.5" aria-label="Всеки ден от седмицата">
        {WEEK_DAYS.map((day) => (
          <li
            key={day}
            className="flex aspect-square items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground sm:text-sm"
          >
            {day}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Short question → answer exchange with the team. */
export type SupportExample = { question: string; answer: string };

const DEFAULT_EXAMPLE: SupportExample = {
  question: "Може ли да сменим снимката на рекламата?",
  answer: "Готово ✅ Пуснахме я преди 10 минути.",
};

function ConversationVisual({ example }: { example: SupportExample }) {
  return (
    <div className="w-full max-w-sm space-y-3" aria-hidden>
      <div className="mr-10 rounded-3xl rounded-bl-md bg-muted px-5 py-4 text-base text-foreground">
        {example.question}
      </div>
      <div className="ml-10 rounded-3xl rounded-br-md bg-primary px-5 py-4 text-base font-medium text-primary-foreground">
        {example.answer}
      </div>
      <p className="pr-2 text-right text-xs text-muted-foreground">Екипът на DigiStart</p>
    </div>
  );
}

const BuiltInChat = ({ example = DEFAULT_EXAMPLE }: { example?: SupportExample } = {}) => {
  const sectionRef = useRef<HTMLElement>(null);
  useLandingScrollAnimations(sectionRef, { staggerReveal: 0.12, staggerCard: 0.18 });

  return (
    <LandingSection ref={sectionRef} id="support">
      <h2
        data-animate-reveal
        className={`${LANDING_HEADING_CLASS} ${LANDING_SECTION_TITLE_CENTER_CLASS} ${LANDING_REVEAL_CLASS}`}
      >
        На всяка стъпка сме до теб
      </h2>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <article
          data-animate-card
          className={`flex flex-col overflow-hidden rounded-2xl bg-[#31003c] ${LANDING_CARD_CLASS}`}
        >
          <div className="flex min-h-56 items-center justify-center p-6 sm:min-h-[20rem]">
            <OnlineStatusVisual />
          </div>
          <div className="flex flex-1 flex-col px-6 py-8 sm:px-10">
            <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">На линия всеки ден</h3>
            <p className="mt-3 text-base leading-relaxed text-white">
              От 09:00 до 22:00, включително събота и неделя. Обади се, пиши ни във Viber или по
              имейл и получаваш отговор от реален човек, а не от бот.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {CHANNELS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </article>
        <article
          data-animate-card
          className={`flex flex-col overflow-hidden rounded-2xl border border-black bg-white ${LANDING_CARD_CLASS}`}
        >
          <div className="flex min-h-56 items-center justify-center p-6 sm:min-h-[20rem]">
            <ConversationVisual example={example} />
          </div>
          <div className="flex flex-1 flex-col px-6 py-8 sm:px-10">
            <h3 className="font-heading text-xl font-bold text-black sm:text-2xl">
              Няма глупави въпроси
            </h3>
            <p className="mt-3 text-base leading-relaxed text-black">
              Питай каквото те притеснява: реклама, текст, настройка или поръчка. Отговаряме ясно,
              без технически жаргон, и помагаме, докато въпросът е решен.
            </p>
          </div>
        </article>
      </div>
    </LandingSection>
  );
};

export default BuiltInChat;
