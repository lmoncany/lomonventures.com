import type { MarketingPageKey, SiteLocale } from "./siteContent";
import { siteLocales } from "./siteContent";
import { caseSlugs, type CaseSlug } from "./workContent";

export const SITE_URL = "https://lomonventures.com";

export const marketingPageKeys: MarketingPageKey[] = [
  "newsletter",
  "resources",
  "offers",
  "about",
  "vibedoctor",
];

export interface SiteRoute {
  /** Path as served, always with a leading slash and no trailing slash (except "/"). */
  path: string;
  locale: SiteLocale;
  page?: MarketingPageKey;
  /** "index" for /work, or a case-study slug for /work/<slug>. */
  work?: "index" | CaseSlug;
  /** The 2026 year-in-review page. */
  wrapped?: boolean;
  /** The dedicated "MVP in 30 days" offer page. */
  mvp?: boolean;
  /** The "Grandir avec l'IA" online conference. */
  event?: boolean;
  /** Prerendered and reachable by link, but noindex and kept out of the sitemap. */
  noindex?: boolean;
}

export function routePath(locale: SiteLocale, page?: MarketingPageKey) {
  const base = locale === "en" ? "" : `/${locale}`;
  const leaf = page ? `/${page}` : "";
  return `${base}${leaf}` || "/";
}

export function workPath(locale: SiteLocale, slug?: CaseSlug) {
  const base = locale === "en" ? "" : `/${locale}`;
  return `${base}/work${slug ? `/${slug}` : ""}`;
}

export function wrappedPath(locale: SiteLocale) {
  return `${locale === "en" ? "" : `/${locale}`}/wrapped`;
}

export function mvpPath(locale: SiteLocale) {
  return `${locale === "en" ? "" : `/${locale}`}/mvp`;
}

export const EVENT_SLUG = "grandir-avec-l-ia";

export function eventPath(locale: SiteLocale) {
  return `${locale === "en" ? "" : `/${locale}`}/${EVENT_SLUG}`;
}

/** The same route in another language. */
export function translatePath(path: string, locale: SiteLocale) {
  const bare = path.replace(/^\/(fr|it)(?=\/|$)/, "") || "/";
  if (locale === "en") return bare;
  return bare === "/" ? `/${locale}` : `/${locale}${bare}`;
}

/** Every URL the site exposes. Drives prerendering, the sitemap and hreflang. */
export const siteRoutes: SiteRoute[] = siteLocales.flatMap((locale) => [
  { path: routePath(locale), locale },
  ...marketingPageKeys.map((page) => ({ path: routePath(locale, page), locale, page })),
  { path: workPath(locale), locale, work: "index" as const },
  ...caseSlugs.map((slug) => ({ path: workPath(locale, slug), locale, work: slug })),
  { path: wrappedPath(locale), locale, wrapped: true },
  { path: mvpPath(locale), locale, mvp: true },
  // French-only event page (the EN and IT paths redirect to it in the Caddyfile).
  ...(locale === "fr" ? [{ path: eventPath(locale), locale, event: true, noindex: true }] : []),
]);

/** Parse a pathname into a route. Unknown marketing pages fall back to the locale homepage. */
export function parsePath(pathname: string): SiteRoute {
  const parts = pathname.split("/").filter(Boolean);
  const locale: SiteLocale = parts[0] === "fr" || parts[0] === "it" ? (parts.shift() as SiteLocale) : "en";
  if (parts[0] === "work") {
    const slug = caseSlugs.find((item) => item === parts[1]);
    if (!parts[1]) return { path: workPath(locale), locale, work: "index" };
    if (slug) return { path: workPath(locale, slug), locale, work: slug };
  }
  if (parts[0] === "wrapped" && !parts[1]) return { path: wrappedPath(locale), locale, wrapped: true };
  if (parts[0] === "mvp" && !parts[1]) return { path: mvpPath(locale), locale, mvp: true };
  if (parts[0] === EVENT_SLUG && !parts[1]) return { path: eventPath("fr"), locale: "fr", event: true, noindex: true };
  const candidate = parts[0] as MarketingPageKey | undefined;
  const page = candidate && marketingPageKeys.includes(candidate) ? candidate : undefined;
  return { path: routePath(locale, page), locale, page };
}
