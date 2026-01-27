import { defineRouting } from "next-intl/routing";
import { locales } from "../model/i18n.types";

export enum E_ROUTES {
  HOME = "/",
  NOT_FOUND = "/404",
}

export enum E_NAV_LINKS {
  HIGHLIGHTS = "/highlights",
  MATCH_FORECAST = "/match-forecast",
  DEEP_DATA = "/deep-data",
  TEAM_STATS = "/team-stats",
}

export enum E_FOOTER_LINKS {
  TERMS_AND_CONDITIONS = "/terms-and-conditions",
  PRIVACY_POLICY = "/privacy-policy",
  ACCESSIBILITY = "/accessibility",
  LEGAL = "/legal",
}

export const defaultLocale = "en";

export const routing = defineRouting({
  locales,
  defaultLocale,
  localeDetection: true,
  localePrefix: "always",
  alternateLinks: true,
});
