import type { TAdsHeroProduct } from "./types";

export const CONTENT = {
  storeDomainLabel: "tvoyat-magazin.bg",
  searchQueryLabel: "маратонки",
  adBadgeLabel: "Реклама",
  adTitleLabel: "Твоят магазин · Маратонки онлайн",
  adHintLabel: "Доставка до 24 часа · Плащане при получаване",
  shoppingLabel: "Shopping",
  metaAdTitleLabel: "Пролетна колекция",
  metaAdCtaLabel: "Купи сега",
  orderToastLabel: "Нова поръчка",
  orderAmountLabel: "€59",
} as const;

export const ADS_HERO_PRODUCTS: TAdsHeroProduct[] = [
  { emoji: "👟", nameLabel: "Маратонки", priceLabel: "€59", bgClassName: "bg-[#F4E2F7]" },
  { emoji: "👜", nameLabel: "Чанта", priceLabel: "€45", bgClassName: "bg-[#E3F8EC]" },
  { emoji: "🧥", nameLabel: "Яке", priceLabel: "€89", bgClassName: "bg-[#FFF1D6]" },
];
