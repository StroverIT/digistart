import type { FC } from "react";
import { Search, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { ADS_HERO_PRODUCTS, CONTENT } from "./consts";
import type { TAdsHeroVisualProps } from "./types";

/** Laptop + phone mockup of Google and Meta ads. Illustrative, generic data. */
export const AdsHeroVisual: FC<TAdsHeroVisualProps> = ({ className }) => {
  return (
    <div className={cn("relative px-2 pb-10 sm:px-6", className)} aria-hidden>
      <div className="rounded-2xl bg-[#1d0024] p-2 shadow-2xl shadow-black/20 sm:rounded-3xl sm:p-2.5">
        <div className="overflow-hidden rounded-xl bg-white sm:rounded-2xl">
          <div className="flex items-center justify-between border-b border-black/5 px-4 py-2.5">
            <span className="font-heading text-xs font-bold sm:text-sm">{CONTENT.storeDomainLabel}</span>
            <ShoppingBag className="size-4 text-foreground" />
          </div>

          <div className="space-y-3 p-3 sm:p-4">
            <div className="flex items-center gap-2 rounded-full border border-black/10 px-3 py-2 text-xs sm:text-sm">
              <Search className="size-3.5 text-muted-foreground" />
              <span>{CONTENT.searchQueryLabel}</span>
            </div>

            <div className="rounded-xl border-2 border-primary bg-primary/10 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-accent">{CONTENT.adBadgeLabel}</p>
              <p className="mt-1 text-sm font-semibold text-[#1a0dab]">{CONTENT.adTitleLabel}</p>
              <p className="mt-1 text-xs text-muted-foreground">{CONTENT.adHintLabel}</p>
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {CONTENT.shoppingLabel}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {ADS_HERO_PRODUCTS.map((product) => (
                <div key={product.nameLabel} className="overflow-hidden rounded-lg border border-black/5">
                  <div className={cn("flex h-14 items-center justify-center text-2xl sm:h-16 sm:text-3xl", product.bgClassName)}>
                    {product.emoji}
                  </div>
                  <div className="px-1.5 py-1.5">
                    <p className="truncate text-[11px] font-medium">{product.nameLabel}</p>
                    <p className="font-heading text-xs font-bold">{product.priceLabel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-2 right-0 w-28 rounded-[1.6rem] bg-[#1d0024] p-1.5 shadow-2xl shadow-black/25 sm:w-36 sm:rounded-[2rem]">
        <div className="space-y-2 rounded-[1.3rem] bg-white p-2.5 sm:rounded-[1.6rem] sm:p-3">
          <div className="flex h-16 items-center justify-center rounded-lg bg-[#F4E2F7] text-3xl sm:h-20 sm:text-4xl">
            👟
          </div>
          <p className="text-[11px] font-semibold leading-tight">{CONTENT.metaAdTitleLabel}</p>
          <span className="block rounded-md bg-accent py-1.5 text-center text-[11px] font-bold text-white">
            {CONTENT.metaAdCtaLabel}
          </span>
        </div>
      </div>

      <div className="absolute -left-1 bottom-6 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-xl shadow-black/10 sm:-left-2 sm:px-4">
        <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-sm">🛒</span>
        <span className="text-xs font-semibold sm:text-sm">
          {CONTENT.orderToastLabel} <b className="font-heading">{CONTENT.orderAmountLabel}</b>
        </span>
      </div>
    </div>
  );
};
