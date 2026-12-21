import { Code2, ShoppingBag } from "lucide-react";

const PRODUCTS = [
  { emoji: "👟", name: "Маратонки", price: "€59", bg: "bg-[#F4E2F7]" },
  { emoji: "👜", name: "Чанта", price: "€45", bg: "bg-[#E3F8EC]" },
  { emoji: "🧥", name: "Яке", price: "€89", bg: "bg-[#FFF1D6]" },
];

/** Laptop + phone mockup of a custom online store (illustrative, generic data). */
export function StoreHeroVisual() {
  return (
    <div className="relative px-2 pb-10 sm:px-6" aria-hidden>
      {/* Laptop */}
      <div className="rounded-2xl bg-[#1d0024] p-2 shadow-2xl shadow-black/20 sm:rounded-3xl sm:p-2.5">
        <div className="overflow-hidden rounded-xl bg-white sm:rounded-2xl">
          <div className="flex items-center justify-between border-b border-black/5 px-4 py-2.5">
            <span className="font-heading text-xs font-bold sm:text-sm">tvoyat-magazin.bg</span>
            <div className="flex items-center gap-3 text-[11px] text-muted-foreground sm:text-xs">
              <span className="hidden sm:inline">Нови</span>
              <span className="hidden sm:inline">Разпродажба</span>
              <ShoppingBag className="size-4 text-foreground" />
            </div>
          </div>
          <div className="m-3 rounded-xl bg-linear-to-br from-accent to-[#8a2c9c] p-4 text-white sm:m-4 sm:p-5">
            <p className="font-heading text-base font-bold leading-tight sm:text-xl">Пролетна колекция</p>
            <span className="mt-2 inline-flex rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground sm:text-xs">
              Разгледай
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 px-3 pb-4 sm:gap-3 sm:px-4">
            {PRODUCTS.map((product) => (
              <div key={product.name} className="overflow-hidden rounded-lg border border-black/5">
                <div className={`flex h-16 items-center justify-center text-3xl sm:h-24 sm:text-5xl ${product.bg}`}>
                  {product.emoji}
                </div>
                <div className="px-2 py-1.5">
                  <p className="truncate text-[11px] font-medium sm:text-xs">{product.name}</p>
                  <p className="font-heading text-xs font-bold sm:text-sm">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phone */}
      <div className="absolute -bottom-2 right-0 w-28 rounded-[1.6rem] bg-[#1d0024] p-1.5 shadow-2xl shadow-black/25 sm:w-36 sm:rounded-[2rem]">
        <div className="space-y-2 rounded-[1.3rem] bg-white p-2.5 sm:rounded-[1.6rem] sm:p-3">
          <div className="flex h-16 items-center justify-center rounded-lg bg-[#F4E2F7] text-3xl sm:h-20 sm:text-4xl">👟</div>
          <p className="text-[11px] font-semibold leading-tight">Маратонки · €59</p>
          <span className="block rounded-md bg-accent py-1.5 text-center text-[11px] font-bold text-white">Купи</span>
        </div>
      </div>

      {/* Order toast */}
      <div className="absolute -left-1 bottom-6 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-xl shadow-black/10 sm:-left-2 sm:px-4">
        <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-sm">🛒</span>
        <span className="text-xs font-semibold sm:text-sm">
          Нова поръчка <b className="font-heading">€59</b>
        </span>
      </div>
    </div>
  );
}

const PLATFORMS = [
  { label: "Код", className: "text-accent", code: true },
  { label: "WordPress", className: "text-[#21759B]" },
  { label: "WooCommerce", className: "text-[#7F54B3]" },
  { label: "Shopify", className: "text-[#5E8E3E]" },
  { label: "Magento", className: "text-[#EE672F]" },
];

/** Strip of the technologies we build stores with. */
export function PlatformsStrip() {
  return (
    <div className="mt-8 flex flex-col items-center gap-3">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Изграждаме с</p>
      <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
        {PLATFORMS.map((platform) => (
          <li
            key={platform.label}
            className={`flex items-center gap-1.5 text-lg font-bold tracking-tight sm:text-xl ${platform.className}`}
          >
            {platform.code ? <Code2 className="size-5" aria-hidden /> : null}
            {platform.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
