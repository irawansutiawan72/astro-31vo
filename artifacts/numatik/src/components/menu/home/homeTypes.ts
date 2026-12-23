export type HomeLevel = "sd" | "smp" | "sma";

export interface HomeLinkItem {
  title: string;
  href?: string;
  description: string;
}

export interface HomeGameItem extends HomeLinkItem {
  level: HomeLevel | "all";
  image?: string;
}
