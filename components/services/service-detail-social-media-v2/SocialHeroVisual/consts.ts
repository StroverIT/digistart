import type { TSocialHeroPost } from "./types";

export const CONTENT = {
  profileNameLabel: "tvoiyat.biznes",
  profileMetaLabel: "Бутик · София",
  storyOneLabel: "Ново",
  storyTwoLabel: "Look",
  storyThreeLabel: "Sale",
  postCaptionLabel: "Пролетна колекция · поръчай в DM",
  inquiryToastLabel: "Ново запитване",
  inquiryHintLabel: "Искам тези маратонки",
  publishedToastLabel: "Публикувано днес",
  publishedHintLabel: "Facebook + Instagram",
} as const;

export const SOCIAL_HERO_POSTS: TSocialHeroPost[] = [
  { emoji: "👟", nameLabel: "Маратонки", bgClassName: "bg-[#F4E2F7]" },
  { emoji: "👜", nameLabel: "Чанта", bgClassName: "bg-[#E3F8EC]" },
  { emoji: "🧥", nameLabel: "Яке", bgClassName: "bg-[#FFF1D6]" },
  { emoji: "👗", nameLabel: "Рокля", bgClassName: "bg-[#E8F1FF]" },
  { emoji: "🕶️", nameLabel: "Очила", bgClassName: "bg-[#F7E8D8]" },
  { emoji: "🧢", nameLabel: "Шапка", bgClassName: "bg-[#E9F7F1]" },
];
