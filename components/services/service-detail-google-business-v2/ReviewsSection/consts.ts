import type { TGoogleReview } from "./types";

export const CONTENT = {
  eyebrowLabel: "Google отзиви",
  titlePrefixLabel: "Какво казват",
  titleAccentLabel: "клиентите ни",
  ratingValueLabel: "5.0",
  reviewsCountLabel: "21 отзива",
  sourceLabel: "на Google",
  perfectScoreLabel: "Всички 5★",
  ctaLabel: "Виж в Google Maps",
  verifiedLabel: "Публичен отзив в Google",
} as const;

export const GOOGLE_MAPS_REVIEWS_URL =
  "https://www.google.com/maps/place/Digistart+-+%D1%80%D0%B5%D0%BA%D0%BB%D0%B0%D0%BC%D0%BD%D0%B0+%D0%B0%D0%B3%D0%B5%D0%BD%D1%86%D0%B8%D1%8F/@42.6464668,23.4088275,17z/data=!4m8!3m7!1s0x6de45c7a12e65d4d:0x34419d40aa2064bc!8m2!3d42.6464668!4d23.4088275!9m1!1b1!16s%2Fg%2F11j_1z1tcr";

export const OVERALL_RATING = 5;
export const STAR_COUNT = 5;

/** Curated public Google reviews (Bulgarian originals). */
export const GOOGLE_REVIEWS: readonly TGoogleReview[] = [
  {
    author: "Таня Благова",
    rating: 5,
    featured: true,
    text: "Отлична работа и професионално отношение! Изключително съм доволна от екипа, който изработи сайта на Holiday Villa Thassos. Комуникацията беше бърза и коректна, а сайтът е лесен за навигация и изглежда прекрасно на компютър и мобилни. Препоръчвам с удоволствие!",
  },
  {
    author: "Евгени В. Генов",
    rating: 5,
    featured: true,
    text: "Страхотни професионалисти и страхотни хора! Много съм доволен от отношението им и начина, по който работят. Личи си, че разбират от SEO и влагат истинско старание. Комуникацията е лесна и приятна - препоръчвам с удоволствие!",
  },
  {
    author: "Николай Цветков",
    rating: 5,
    featured: true,
    text: "Много високо ниво на комуникация, отношение към клиента и професионален подход към целия процес - от констатиране на нуждите до крайния резултат. Продължаваме да работим заедно, защото виждам, че има смисъл нашето партньорство.",
  },
  {
    author: "Niуа",
    rating: 5,
    text: "Много точен и професионален екип! Личи си, че разбират от работата си и имат страхотно отношение към клиентите.",
  },
  {
    author: "Константин Спасов",
    rating: 5,
    text: "Страхотни професионалисти и приветливо обслужване! Най-добрите!",
  },
  {
    author: "Dimitar Dimitrov",
    rating: 5,
    text: "Най-добрата SEO агенция. Препоръчвам!",
  },
] as const;

export const getAuthorInitials = (author: string) => {
  const parts = author.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
};
