import type { MarketingPageKey, SiteLocale } from "./siteContent";
import { siteLocales } from "./siteContent";

export const SITE_URL = "https://lomonventures.com";

export const marketingPageKeys: MarketingPageKey[] = [
  "newsletter",
  "resources",
  "offers",
  "about",
  "vibedoctor",
  "roastmysaas",
];

export interface SiteRoute {
  /** Path as served, always with a leading slash and no trailing slash (except "/"). */
  path: string;
  locale: SiteLocale;
  page?: MarketingPageKey;
}

export function routePath(locale: SiteLocale, page?: MarketingPageKey) {
  const base = locale === "en" ? "" : `/${locale}`;
  const leaf = page ? `/${page}` : "";
  return `${base}${leaf}` || "/";
}

/** Every URL the site exposes. Drives prerendering, the sitemap and hreflang. */
export const siteRoutes: SiteRoute[] = siteLocales.flatMap((locale) => [
  { path: routePath(locale), locale },
  ...marketingPageKeys.map((page) => ({ path: routePath(locale, page), locale, page })),
]);

/** Parse a pathname into a route. Unknown marketing pages fall back to the locale homepage. */
export function parsePath(pathname: string): SiteRoute {
  const parts = pathname.split("/").filter(Boolean);
  const locale: SiteLocale = parts[0] === "fr" || parts[0] === "it" ? (parts.shift() as SiteLocale) : "en";
  const candidate = parts[0] as MarketingPageKey | undefined;
  const page = candidate && marketingPageKeys.includes(candidate) ? candidate : undefined;
  return { path: routePath(locale, page), locale, page };
}
