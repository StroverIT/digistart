export const LANDING_REVEAL_CLASS = "opacity-0 translate-y-10";
export const LANDING_CARD_CLASS = "opacity-0 translate-y-10";

/** Section headings - matches homepage typography (Unbounded). */
export const LANDING_HEADING_CLASS = "font-heading font-bold tracking-tight";

/** Centered section title sizes (pair with LANDING_HEADING_CLASS). */
export const LANDING_SECTION_TITLE_CENTER_CLASS =
  "mx-auto max-w-3xl text-center text-3xl sm:text-4xl md:text-5xl";

/** Left-aligned section title sizes (pair with LANDING_HEADING_CLASS). */
export const LANDING_SECTION_TITLE_LEFT_CLASS =
  "w-full max-w-xl text-2xl leading-tight sm:text-3xl md:text-5xl";

/**
 * Title + intro: stacked while Unbounded headings need the full width,
 * two columns only when the left word can sit beside the copy.
 */
export const LANDING_SPLIT_HEADER_CLASS =
  "grid grid-cols-1 items-start gap-4 text-center xl:grid-cols-[minmax(min-content,1.4fr)_minmax(0,1fr)] xl:gap-x-12 xl:gap-y-0 xl:text-left";

/** Pair with LANDING_SECTION_TITLE_LEFT_CLASS inside LANDING_SPLIT_HEADER_CLASS. */
export const LANDING_SPLIT_HEADER_TITLE_ALIGN_CLASS = "mx-auto xl:mx-0 xl:max-w-none xl:text-left";

/** Pair with LANDING_BODY_CLASS inside LANDING_SPLIT_HEADER_CLASS. */
export const LANDING_SPLIT_HEADER_BODY_CLASS =
  "mx-auto min-w-0 max-w-lg xl:mx-0 xl:mt-3 xl:max-w-none xl:text-left";

/** Body copy - matches homepage paragraph typography. */
export const LANDING_BODY_CLASS = "text-lg leading-relaxed text-muted-foreground";

/** Frosted glass surface - nav bar, pills, feature chips. */
export const LANDING_GLASS_CLASS =
  "border border-white/50 bg-background/50 shadow-sm shadow-black/5 backdrop-blur-md supports-backdrop-filter:bg-background/40";

/** Smaller glass accent (icon badges on glass pills). */
export const LANDING_GLASS_ACCENT_CLASS =
  "border border-white/40 bg-primary/15 backdrop-blur-sm";
