import type { TClientLogo } from "./types";

export const CONTENT = {
  ariaLabel: "Бизнеси с които работим",
  eyebrowLabel: "Бизнеси с които работим",
  screenReaderLabel:
    "Някои от бизнесите, с които работим: Restyled, Anel Construction, GiftBg, Toner Center, Алгорис, HV Thassos, Gloss, Discount Airbags.",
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
    src: "/clients/restyled.webp",
    width: 1024,
    height: 352,
  },
  {
    name: "Anel Construction",
    src: "/clients/anel-construction.webp",
    width: 632,
    height: 395,
  },
  {
    name: "GiftBg.com",
    src: "/clients/giftbg.png",
    width: 354,
    height: 130,
  },
  {
    name: "Toner Center",
    src: "/clients/toner-center.webp",
    width: 1024,
    height: 201,
  },
  {
    name: "Алгорис",
    src: "/clients/algoris.png",
    width: 1024,
    height: 361,
  },
  {
    name: "HV Thassos",
    src: "/clients/hv-thassos.webp",
    width: 1024,
    height: 464,
    size: "wide",
  },
  {
    name: "Gloss!",
    src: "/clients/gloss.webp",
    width: 1024,
    height: 1024,
    size: "square",
  },
  {
    name: "Discount Airbags",
    src: "/clients/discount-airbags.png",
    width: 300,
    height: 41,
  },
] as const;
