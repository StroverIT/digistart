export type TClientLogoSize = "default" | "square" | "wide";

export type TClientLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
  size?: TClientLogoSize;
  /** Logos with light/white artwork that need a dark tile */
  darkTile?: boolean;
};

export type TClientsLogosSectionProps = {
  className?: string;
};
