import type { TClientLogo } from "./types";

export const CONTENT = {
  ariaLabel: "Бизнеси с които работим",
  eyebrowLabel: "Бизнеси с които работим",
  screenReaderLabel:
    "Някои от бизнесите, с които работим: Restyled (онлайн магазин за дрехи), Anel Construction (ремонт на бани, София), GiftBg (онлайн магазин за подаръци, София), Toner Center (тонер касети и мастила, Пловдив), Алгорис (учебен център, София), HV Thassos (ваканционна вила, остров Тасос), Gloss (маникюрно студио, София), Discount Airbags.",
} as const;

export const MARQUEE_DURATION_SECONDS = 38;

export const LOGO_SIZE_CLASS: Record<NonNullable<TClientLogo["size"]>, string> = {
  default: "h-9 w-auto max-w-[9.5rem] sm:h-11 sm:max-w-[11rem]",
  square: "h-[4.25rem] max-w-[6.5rem] sm:h-[5.25rem] sm:max-w-[7.5rem]",
  wide: "h-10 max-w-[10rem] sm:h-12 sm:max-w-[12rem]",
};

export const CLIENT_LOGOS: readonly TClientLogo[] = [
  {
    name: "Restyled",
    description: "онлайн магазин за дрехи",
    src: "/clients/restyled.webp",
    width: 1024,
    height: 352,
  },
  {
    name: "Anel Construction",
    description: "ремонт на бани, София",
    src: "/clients/anel-construction.webp",
    width: 632,
    height: 395,
  },
  {
    name: "GiftBg.com",
    description: "онлайн магазин за подаръци, София",
    src: "/clients/giftbg.webp",
    width: 354,
    height: 130,
  },
  {
    name: "Toner Center",
    description: "тонер касети и мастила, Пловдив",
    src: "/clients/toner-center.webp",
    width: 1024,
    height: 201,
  },
  {
    name: "Алгорис",
    description: "учебен център, София",
    src: "/clients/algoris.webp",
    width: 1024,
    height: 361,
  },
  {
    name: "HV Thassos",
    description: "ваканционна вила, остров Тасос",
    src: "/clients/hv-thassos.webp",
    width: 1024,
    height: 464,
    size: "wide",
  },
  {
    name: "Gloss!",
    description: "маникюрно студио, София",
    src: "/clients/gloss.webp",
    width: 1024,
    height: 1024,
    size: "square",
  },
  {
    name: "Discount Airbags",
    src: "/clients/discount-airbags.webp",
    width: 300,
    height: 41,
  },
] as const;
