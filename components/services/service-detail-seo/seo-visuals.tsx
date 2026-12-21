import { ArrowUpRight, CheckCircle2, MapPin, Search, Star, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Illustrative UI mockups for the SEO landing page. They are drawn in code (not
 * screenshots) so they stay crisp, on-brand and clearly generic: no real client
 * data or invented results.
 */

export function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative w-full rounded-3xl bg-linear-to-br from-primary/40 via-primary/15 to-white p-4 sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Window({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-black/5 bg-white text-foreground shadow-xl shadow-black/10",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-muted/40 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-300" />
        <span className="size-2.5 rounded-full bg-amber-300" />
        <span className="size-2.5 rounded-full bg-emerald-300" />
      </div>
      {children}
    </div>
  );
}

/** Google results page: competitors on top, "your site" pushed down. */
export function SerpMockup({
  highlightYou = "bottom",
  compact = false,
}: {
  highlightYou?: "top" | "bottom";
  compact?: boolean;
}) {
  const competitors = compact
    ? ["konkurent-1.bg", "konkurent-2.bg"]
    : ["konkurent-1.bg", "konkurent-2.bg", "konkurent-3.bg"];
  const youStatus =
    highlightYou === "top"
      ? compact
        ? "Позиция 1"
        : "Позиция 1 · клиентите идват при теб"
      : compact
        ? "Страница 2"
        : "Страница 2 · почти никой не стига дотук";
  const you = (
    <div
      key="you"
      className={cn(
        "rounded-xl border-2",
        compact ? "p-2.5" : "p-3",
        highlightYou === "top" ? "border-primary bg-primary/10" : "border-dashed border-red-300 bg-red-50",
      )}
    >
      <p className="text-[11px] text-muted-foreground">tvoyat-sait.bg</p>
      <p className="text-sm font-semibold text-[#1a0dab]">Твоят бизнес · Услуга в София</p>
      <p className="mt-1 text-xs text-muted-foreground">{youStatus}</p>
    </div>
  );
  const rows = competitors.map((domain, index) => (
    <div key={domain} className={cn("rounded-xl", compact ? "p-2.5" : "p-3")}>
      <p className="text-[11px] text-muted-foreground">{domain}</p>
      <p className="text-sm font-semibold text-[#1a0dab]">Конкурент {index + 1} · Услуга в София</p>
      <div className="mt-2 h-1.5 w-4/5 rounded-full bg-muted" />
      {compact ? null : <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-muted" />}
    </div>
  ));

  return (
    <Frame className={compact ? "p-3 sm:p-4" : undefined}>
      <Window>
        <div className={cn(compact ? "space-y-1.5 p-3" : "space-y-2 p-4 sm:p-5")}>
          <div
            className={cn(
              "flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm",
              compact ? "mb-2" : "mb-3",
            )}
          >
            <Search className="size-4 text-muted-foreground" aria-hidden />
            <span>услуга софия</span>
          </div>
          {highlightYou === "top" ? [you, ...rows] : [...rows, you]}
        </div>
      </Window>
    </Frame>
  );
}

/** PageSpeed-style score rings. */
export function SpeedMockup() {
  const scores = [
    { label: "Скорост", value: 96 },
    { label: "Достъпност", value: 100 },
    { label: "Добри практики", value: 100 },
    { label: "SEO", value: 100 },
  ];
  return (
    <Frame>
      <Window>
        <div className="grid grid-cols-2 gap-6 p-6 sm:grid-cols-4">
          {scores.map((score) => (
            <div key={score.label} className="flex flex-col items-center gap-2 text-center">
              <div
                className="flex size-16 items-center justify-center rounded-full sm:size-20"
                style={{
                  background: `conic-gradient(rgb(16 185 129) ${score.value * 3.6}deg, rgb(209 250 229) 0deg)`,
                }}
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-white font-heading text-lg font-bold text-emerald-600 sm:size-16 sm:text-xl">
                  {score.value}
                </span>
              </div>
              <span className="text-xs font-medium text-muted-foreground">{score.label}</span>
            </div>
          ))}
        </div>
        <ul className="space-y-2 border-t border-black/5 p-5 text-sm">
          {["Компресирани снимки", "Индексирани страници", "Без счупени линкове"].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-emerald-500" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </Window>
    </Frame>
  );
}

/** Keyword research table. */
export function KeywordsMockup() {
  const rows = [
    { keyword: "услуга софия", intent: "Купува", fit: "Висок" },
    { keyword: "услуга цена", intent: "Сравнява", fit: "Висок" },
    { keyword: "услуга наблизо", intent: "Купува", fit: "Висок" },
    { keyword: "как да избера услуга", intent: "Проучва", fit: "Среден" },
  ];
  return (
    <Frame>
      <Window>
        <div className="p-4 sm:p-5">
          <p className="mb-3 font-heading text-sm font-bold">Ключови думи за страница „Услуга“</p>
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="text-muted-foreground">
              <tr className="border-b border-black/5">
                <th className="py-2 font-medium">Търсене</th>
                <th className="py-2 font-medium">Намерение</th>
                <th className="py-2 font-medium">Приоритет</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.keyword} className="border-b border-black/5 last:border-0">
                  <td className="py-2.5 font-medium">{row.keyword}</td>
                  <td className="py-2.5 text-muted-foreground">{row.intent}</td>
                  <td className="py-2.5">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        row.fit === "Висок" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700",
                      )}
                    >
                      {row.fit}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Window>
    </Frame>
  );
}

/** Google Maps local pack. */
export function LocalPackMockup() {
  const places = [
    { name: "Твоят бизнес", rating: "4.9", you: true },
    { name: "Конкурент А", rating: "4.4", you: false },
    { name: "Конкурент Б", rating: "4.1", you: false },
  ];
  return (
    <Frame>
      <Window>
        <div
          className="relative h-32 bg-[url('/services/google-business/sofia-rank-map.webp')] bg-cover bg-center sm:h-40"
          aria-hidden
        >
          <MapPin className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-full fill-primary text-accent" />
        </div>
        <ul className="divide-y divide-black/5">
          {places.map((place) => (
            <li
              key={place.name}
              className={cn("flex items-center justify-between px-4 py-3", place.you && "bg-primary/10")}
            >
              <div>
                <p className="text-sm font-semibold">{place.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  {place.rating}
                  <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden />
                  · София
                </p>
              </div>
              {place.you ? (
                <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">
                  Обади се
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </Window>
    </Frame>
  );
}

/** Search Console-style growth chart for the monthly report. */
export function ReportMockup() {
  const bars = [18, 22, 21, 28, 34, 33, 41, 47, 52, 58, 66, 74];
  return (
    <Window className="mx-auto max-w-5xl">
      <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-8">
        {[
          { label: "Кликове от Google", tone: "text-accent" },
          { label: "Показвания", tone: "text-emerald-600" },
          { label: "Запитвания от сайта", tone: "text-amber-600" },
        ].map((metric) => (
          <div key={metric.label} className="rounded-xl border border-black/5 p-4">
            <p className="text-xs text-muted-foreground">{metric.label}</p>
            <p className={cn("mt-1 flex items-center gap-1 font-heading text-2xl font-bold", metric.tone)}>
              <ArrowUpRight className="size-5" aria-hidden />
              расте
            </p>
          </div>
        ))}
      </div>
      <div className="flex h-44 items-end gap-1.5 px-5 pb-6 sm:h-56 sm:gap-3 sm:px-8" aria-hidden>
        {bars.map((height, index) => (
          <div
            key={index}
            className="flex-1 rounded-t-md bg-linear-to-t from-accent/70 to-primary"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <p className="border-t border-black/5 px-5 py-3 text-center text-xs text-muted-foreground sm:px-8">
        Илюстрация на месечния отчет
      </p>
    </Window>
  );
}

/** Audit checklist with issues found. */
export function AuditMockup() {
  const items = [
    { ok: false, text: "3 страници без заглавие (title)" },
    { ok: false, text: "Бавно зареждане на телефон" },
    { ok: false, text: "Липсват структурирани данни" },
    { ok: true, text: "Сайтът е в Google Search Console" },
    { ok: true, text: "Има sitemap.xml" },
    { ok: false, text: "Непълен Google Business профил" },
  ];
  return (
    <Frame>
      <Window>
        <div className="p-5 sm:p-6">
          <p className="font-heading text-base font-bold">SEO одит · tvoyat-sait.bg</p>
          <p className="mb-4 text-xs text-muted-foreground">Примерен резултат</p>
          <ul className="space-y-2.5 text-sm">
            {items.map((item) => (
              <li key={item.text} className="flex items-start gap-2">
                {item.ok ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-hidden />
                ) : (
                  <TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />
                )}
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </Window>
    </Frame>
  );
}
