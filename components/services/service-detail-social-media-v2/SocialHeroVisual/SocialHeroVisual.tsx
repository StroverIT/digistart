import type { FC } from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTENT, SOCIAL_HERO_POSTS } from "./consts";
import type { TSocialHeroVisualProps } from "./types";

/** Phone mockup of a boutique social feed. Illustrative, generic data. */
export const SocialHeroVisual: FC<TSocialHeroVisualProps> = ({ className }) => {
  return (
    <div className={cn("relative mx-auto max-w-md px-3 pb-14 pt-6 sm:px-8", className)} aria-hidden>
      <div className="mx-auto w-[min(100%,17.5rem)] rounded-[2.1rem] bg-[#1d0024] p-2 shadow-2xl shadow-black/20 sm:w-[19rem] sm:rounded-[2.4rem] sm:p-2.5">
        <div className="overflow-hidden rounded-[1.7rem] bg-white sm:rounded-[2rem]">
          <div className="flex items-center justify-between px-4 pb-2 pt-3">
            <div>
              <p className="font-heading text-sm font-bold">{CONTENT.profileNameLabel}</p>
              <p className="text-[11px] text-muted-foreground">{CONTENT.profileMetaLabel}</p>
            </div>
            <span className="flex size-8 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
              T
            </span>
          </div>

          <div className="flex gap-2 px-4 pb-3">
            {[CONTENT.storyOneLabel, CONTENT.storyTwoLabel, CONTENT.storyThreeLabel].map((label) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <span className="flex size-10 items-center justify-center rounded-full bg-linear-to-br from-accent to-[#8a2c9c] p-[2px]">
                  <span className="flex size-full items-center justify-center rounded-full bg-white text-[10px] font-semibold text-accent">
                    {label}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-0.5 bg-black/5">
            {SOCIAL_HERO_POSTS.map((post) => (
              <div
                key={post.nameLabel}
                className={cn("flex aspect-square items-center justify-center text-2xl sm:text-3xl", post.bgClassName)}
              >
                {post.emoji}
              </div>
            ))}
          </div>

          <p className="px-4 py-3 text-xs font-medium text-foreground">{CONTENT.postCaptionLabel}</p>
        </div>
      </div>

      <div className="absolute bottom-2 left-0 flex max-w-[12.5rem] items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-xl shadow-black/10 sm:left-1 sm:max-w-none sm:px-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
          <MessageCircle className="size-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold sm:text-sm">{CONTENT.inquiryToastLabel}</span>
          <span className="block truncate text-[11px] text-muted-foreground">{CONTENT.inquiryHintLabel}</span>
        </span>
      </div>

      <div className="absolute right-0 top-0 rounded-2xl bg-white px-3 py-2 shadow-xl shadow-black/10 sm:right-2">
        <p className="text-xs font-semibold">{CONTENT.publishedToastLabel}</p>
        <p className="text-[11px] text-muted-foreground">{CONTENT.publishedHintLabel}</p>
      </div>
    </div>
  );
};
