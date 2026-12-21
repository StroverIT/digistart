"use client";

import type { FC } from "react";
import { useRef } from "react";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { LANDING_REVEAL_CLASS } from "@/components/services/service-detail-ready-store-v2/landing-animation-classes";
import { useSectionScrollAnimations } from "@/components/services/service-pas-landing/use-section-scroll-animations";
import { cn } from "@/lib/utils";
import { gbContainerClass, gbLabelClass } from "../shared";
import {
  CONTENT,
  getAuthorInitials,
  GOOGLE_MAPS_REVIEWS_URL,
  GOOGLE_REVIEWS,
  OVERALL_RATING,
  STAR_COUNT,
} from "./consts";
import type { TGoogleReview, TReviewsSectionProps } from "./types";

const AVATAR_TONES = [
  "bg-primary/25 text-accent",
  "bg-accent/10 text-accent",
  "bg-chart-2/15 text-accent",
  "bg-primary/15 text-foreground",
] as const;

const Stars: FC<{ rating?: number; className?: string; sizeClass?: string }> = ({
  rating = OVERALL_RATING,
  className,
  sizeClass = "size-4",
}) => (
  <div
    className={cn("flex items-center gap-0.5", className)}
    role="img"
    aria-label={`${rating} от ${STAR_COUNT} звезди`}
  >
    {Array.from({ length: STAR_COUNT }, (_, index) => (
      <Star
        key={index}
        className={cn(
          sizeClass,
          index < rating ? "fill-amber-400 text-amber-400" : "text-border",
        )}
      />
    ))}
  </div>
);

const GoogleMark: FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className={cn("size-5 shrink-0", className)}
  >
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
    />
  </svg>
);

const ReviewCard: FC<{ review: TGoogleReview; toneIndex: number }> = ({
  review,
  toneIndex,
}) => {
  const initials = getAuthorInitials(review.author);
  const tone = AVATAR_TONES[toneIndex % AVATAR_TONES.length];

  return (
    <li
      data-animate-reveal
      className={cn(
        "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border/70 bg-card p-6 shadow-(--shadow-soft)",
        "transition-[transform,border-color,box-shadow] duration-300",
        "hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_18px_40px_-24px_oklch(0.32_0.16_320/0.35)]",
        review.featured && "sm:p-7 lg:min-h-[17rem]",
        LANDING_REVEAL_CLASS,
      )}
    >
      <Quote
        aria-hidden
        className="pointer-events-none absolute -right-1 -top-1 size-16 text-primary/20 sm:size-20"
        strokeWidth={1.25}
      />

      <div className="relative flex items-start justify-between gap-3">
        <Stars rating={review.rating} />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <GoogleMark className="size-3.5" />
          Google
        </span>
      </div>

      <p
        className={cn(
          "relative mt-5 flex-1 text-sm leading-relaxed text-foreground sm:text-[0.95rem]",
          review.featured && "sm:text-base sm:leading-relaxed",
        )}
      >
        “{review.text}”
      </p>

      <div className="relative mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold",
            tone,
          )}
          aria-hidden
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{review.author}</p>
          <p className="text-xs text-muted-foreground">{CONTENT.verifiedLabel}</p>
        </div>
      </div>
    </li>
  );
};

export const ReviewsSection: FC<TReviewsSectionProps> = ({ className, containerClassName = gbContainerClass }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const featuredReviews = GOOGLE_REVIEWS.filter((review) => review.featured);
  const compactReviews = GOOGLE_REVIEWS.filter((review) => !review.featured);

  useSectionScrollAnimations(sectionRef, {
    staggerReveal: 0.1,
    itemStart: "top 88%",
  });

  return (
    <section
      ref={sectionRef}
      id="reviews"
      aria-label={CONTENT.eyebrowLabel}
      className={cn("relative overflow-hidden py-12 md:py-28", className)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-soft)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-primary/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />

      <div className={containerClassName}>
        <div className="mx-auto max-w-2xl text-center">
          <span data-animate-reveal className={cn(gbLabelClass, LANDING_REVEAL_CLASS)}>
            {CONTENT.eyebrowLabel}
          </span>
          <h2
            data-animate-reveal
            className={cn(
              "mt-5 font-heading text-2xl font-normal tracking-tight text-foreground md:text-4xl",
              LANDING_REVEAL_CLASS,
            )}
          >
            {CONTENT.titlePrefixLabel}{" "}
            <span className="font-accent italic text-accent">{CONTENT.titleAccentLabel}</span>
          </h2>
        </div>

        <div
          data-animate-reveal
          className={cn(
            "mx-auto mt-8 flex max-w-3xl flex-col items-center justify-between gap-5 rounded-3xl border border-border/60 bg-card/90 px-5 py-5 shadow-(--shadow-soft) backdrop-blur-sm sm:mt-10 sm:flex-row sm:px-7 sm:py-6",
            LANDING_REVEAL_CLASS,
          )}
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-border/70 sm:size-16">
              <GoogleMark className="size-8" />
            </div>
            <div className="text-left">
              <div className="flex flex-wrap items-end gap-x-2 gap-y-1">
                <p className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {CONTENT.ratingValueLabel}
                </p>
                <Stars className="mb-1.5" sizeClass="size-4 sm:size-5" />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{CONTENT.reviewsCountLabel}</span>{" "}
                {CONTENT.sourceLabel} · {CONTENT.perfectScoreLabel}
              </p>
            </div>
          </div>

          <a
            href={GOOGLE_MAPS_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground transition hover:opacity-90 sm:w-auto"
          >
            {CONTENT.ctaLabel}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <ul className="mt-6 grid list-none gap-4 p-0 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {featuredReviews.map((review, index) => (
            <ReviewCard key={review.author} review={review} toneIndex={index} />
          ))}
        </ul>

        <ul className="mt-4 grid list-none gap-4 p-0 sm:grid-cols-3 lg:gap-5">
          {compactReviews.map((review, index) => (
            <ReviewCard
              key={review.author}
              review={review}
              toneIndex={index + featuredReviews.length}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};
