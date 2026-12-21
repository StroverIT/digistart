import { CheckCircle2, Clock, Mail, Phone, Search } from "lucide-react";
import { Frame, Window } from "@/components/services/service-detail-seo/seo-visuals";
import { cn } from "@/lib/utils";

/**
 * Illustrative website mockups for the /services/websites page, drawn in code
 * so they stay crisp and on-brand. Generic example data only.
 */

/** A website homepage: the "before" is slow and unclear, the "after" fast with a clear CTA. */
export function SiteMockup({ variant }: { variant: "before" | "after" }) {
  const good = variant === "after";
  return (
    <Frame>
      <Window>
        <div className="relative p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="font-heading text-sm font-bold">tvoyat-biznes.bg</span>
            <div className="flex gap-2">
              {["Услуги", "Цени", "Контакти"].map((item) => (
                <span key={item} className="hidden text-xs text-muted-foreground sm:inline">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div
            className={cn(
              "mt-4 rounded-xl p-5",
              good ? "bg-linear-to-br from-accent to-[#8a2c9c] text-white" : "bg-muted",
            )}
          >
            {good ? (
              <>
                <p className="font-heading text-lg font-bold leading-tight">
                  Счетоводство за малък бизнес в София
                </p>
                <p className="mt-1 text-xs text-white/80">Отговаряме до 1 час в работно време</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground">
                    <Phone className="size-3.5" aria-hidden /> Обади се
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold">
                    <Mail className="size-3.5" aria-hidden /> Запитване
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="h-3 w-4/5 rounded-full bg-black/10" />
                <div className="mt-2 h-3 w-3/5 rounded-full bg-black/10" />
                <div className="mt-2 h-3 w-2/3 rounded-full bg-black/10" />
                <p className="mt-4 text-xs text-muted-foreground">Добре дошли на нашия сайт...</p>
              </>
            )}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={cn("h-14 rounded-lg", good ? "bg-primary/30" : "bg-muted")}
              />
            ))}
          </div>

          <div
            className={cn(
              "mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold",
              good ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600",
            )}
          >
            {good ? (
              <>
                <CheckCircle2 className="size-4" aria-hidden /> Зарежда бързо · ясно какво да направиш
              </>
            ) : (
              <>
                <Clock className="size-4" aria-hidden /> Зарежда бавно · не е ясно какво да направиш
              </>
            )}
          </div>
        </div>
      </Window>
    </Frame>
  );
}

/** Brand-led custom design: colour palette, type and page sections. */
export function DesignMockup() {
  const colors = ["#32003E", "#530063", "#A1F4BE", "#F4E2F7"];
  return (
    <Frame>
      <Window>
        <div className="grid gap-4 p-5 sm:grid-cols-[1fr_1.3fr] sm:p-6">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Цветове на бранда</p>
              <div className="mt-2 flex gap-2">
                {colors.map((color) => (
                  <span
                    key={color}
                    className="size-9 rounded-lg ring-1 ring-black/5"
                    style={{ background: color }}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">Шрифт</p>
              <p className="mt-1 font-heading text-3xl font-bold">Аа</p>
            </div>
            <span className="inline-flex rounded-full bg-accent px-4 py-2 text-xs font-bold text-white">
              Бутон за действие
            </span>
          </div>
          <div className="space-y-2 rounded-xl border border-black/5 p-3">
            <div className="h-16 rounded-lg bg-linear-to-br from-accent to-[#8a2c9c]" />
            <div className="grid grid-cols-2 gap-2">
              <div className="h-12 rounded-lg bg-primary/40" />
              <div className="h-12 rounded-lg bg-[#F4E2F7]" />
            </div>
            <div className="h-3 w-3/4 rounded-full bg-muted" />
            <div className="h-3 w-1/2 rounded-full bg-muted" />
          </div>
        </div>
      </Window>
    </Frame>
  );
}

/** Phone mockup of the site: mobile-first layout. */
export function MobileMockup() {
  return (
    <Frame className="flex justify-center">
      <div className="w-56 rounded-[2.5rem] bg-[#1d0024] p-2.5 shadow-xl shadow-black/20 sm:w-64">
        <div className="space-y-3 rounded-[2rem] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="font-heading text-xs font-bold">tvoyat-biznes.bg</span>
            <span className="h-1.5 w-6 rounded-full bg-muted" />
          </div>
          <div className="rounded-xl bg-linear-to-br from-accent to-[#8a2c9c] p-4 text-white">
            <p className="font-heading text-sm font-bold leading-tight">Счетоводство за малък бизнес</p>
            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground">
              <Phone className="size-3" aria-hidden /> Обади се
            </span>
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl bg-muted/60 p-2.5">
              <span className="size-8 rounded-lg bg-primary/40" />
              <span className="h-2.5 flex-1 rounded-full bg-black/10" />
            </div>
          ))}
          <div className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 py-2 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="size-3.5" aria-hidden /> Удобен на телефон
          </div>
        </div>
      </div>
    </Frame>
  );
}

/** Google result + new inquiry notification: ready for Google and leads. */
export function LeadsMockup() {
  return (
    <Frame>
      <div className="space-y-4">
        <Window>
          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm">
              <Search className="size-4 text-muted-foreground" aria-hidden />
              счетоводител софия
            </div>
            <div className="mt-3 rounded-xl border-2 border-primary bg-primary/10 p-3">
              <p className="text-[11px] text-muted-foreground">tvoyat-biznes.bg</p>
              <p className="text-sm font-semibold text-[#1a0dab]">Счетоводство за малък бизнес в София</p>
              <p className="mt-1 text-xs text-muted-foreground">Заглавие, описание и schema от първия ден</p>
            </div>
          </div>
        </Window>
        <div className="ml-auto flex w-11/12 items-center gap-3 rounded-2xl bg-white p-4 text-foreground shadow-xl shadow-black/10">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Mail className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold">Ново запитване от сайта</p>
            <p className="truncate text-xs text-muted-foreground">„Здравейте, търся счетоводител за ЕООД...“</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

