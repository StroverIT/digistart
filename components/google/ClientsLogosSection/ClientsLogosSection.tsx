import type { CSSProperties, FC } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  CLIENT_LOGOS,
  CONTENT,
  LOGO_SIZE_CLASS,
  MARQUEE_DURATION_SECONDS,
} from "./consts";
import type { TClientLogo, TClientsLogosSectionProps } from "./types";

const marqueeStyle = {
  ["--clients-marquee-duration"]: `${MARQUEE_DURATION_SECONDS}s`,
} as CSSProperties;

const LogoItem: FC<{ logo: TClientLogo }> = ({ logo }) => (
  <li
    className={cn(
      "flex h-20 shrink-0 items-center justify-center px-6 sm:h-24 sm:px-8",
      logo.darkTile && "rounded-xl bg-zinc-950 px-5 sm:px-6",
    )}
  >
    <Image
      src={logo.src}
      alt={logo.description ? `${logo.name} - ${logo.description}` : logo.name}
      width={logo.width}
      height={logo.height}
      className={cn(
        "object-contain grayscale",
        LOGO_SIZE_CLASS[logo.size ?? "default"],
      )}
    />
  </li>
);

export const ClientsLogosSection: FC<TClientsLogosSectionProps> = ({
  className,
  containerClassName = "mx-auto mb-6 w-full max-w-[1200px] px-4 text-center sm:px-6 md:px-12",
}) => {
  const loopedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      aria-label={CONTENT.ariaLabel}
      className={cn("relative overflow-hidden border-y border-border bg-card py-10", className)}
    >
      <div className={cn(containerClassName, "mb-6 text-center")}>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:text-sm">
          {CONTENT.eyebrowLabel}
        </p>
        <p className="sr-only">{CONTENT.screenReaderLabel}</p>
      </div>

      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-card to-transparent sm:w-20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-card to-transparent sm:w-20"
        />

        <div className="overflow-hidden">
          <ul
            className="clients-marquee-track flex w-max items-center gap-2 sm:gap-4"
            style={marqueeStyle}
          >
            {loopedLogos.map((logo, index) => (
              <LogoItem key={`${logo.name}-${index}`} logo={logo} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
