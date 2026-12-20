import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { routeMeta, routeJsonLd } from "./seo";
import { siteRoutes, parsePath, SITE_URL, type SiteRoute } from "./routes";

export { siteRoutes, parsePath, SITE_URL };

export interface RenderResult {
  html: string;
  head: string;
  lang: string;
  notFound: boolean;
}

function escapeAttr(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHead(route: SiteRoute, notFound: boolean) {
  const meta = routeMeta(route);
  const title = notFound ? "Page not found | Lomon Ventures" : meta.title;
  const description = notFound
    ? "The page you requested does not exist on lomonventures.com."
    : meta.description;
  const image = "https://lomonventures.com/og-validation.png";

  const tags = [
    `<title>${escapeAttr(title)}</title>`,
    `<meta name="title" content="${escapeAttr(title)}" />`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<meta name="author" content="Lomon Ventures" />`,
    `<meta name="robots" content="${notFound || route.noindex ? "noindex, follow" : "index, follow"}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Lomon Ventures" />`,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
    `<meta property="twitter:card" content="summary_large_image" />`,
    `<meta property="twitter:url" content="${escapeAttr(meta.canonical)}" />`,
    `<meta property="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta property="twitter:description" content="${escapeAttr(description)}" />`,
    `<meta property="twitter:image" content="${image}" />`,
    `<meta name="theme-color" content="#fcfbfd" />`,
    `<meta name="msapplication-TileColor" content="#fcfbfd" />`,
  ];

  // Search Console HTML-tag verification. Set SITE_VERIFICATION_GOOGLE in the
  // Vercel project env to the token Google shows under "HTML tag" (the
  // content="..." value only, not the whole tag) and redeploy. Verification
  // then holds on every prerendered route, including / and the locale homes.
  const googleVerification = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env?.SITE_VERIFICATION_GOOGLE?.trim();
  if (googleVerification) {
    tags.push(
      `<meta name="google-site-verification" content="${escapeAttr(googleVerification)}" />`,
    );
  }

  if (!notFound) {
    tags.push(`<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`);
    for (const alternate of meta.alternates) {
      tags.push(
        `<link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeAttr(alternate.href)}" />`,
      );
    }
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(routeJsonLd(route, meta))}</script>`,
    );
  }

  return tags.join("\n    ");
}

export function render(pathname: string, options: { notFound?: boolean } = {}): RenderResult {
  const notFound = options.notFound ?? false;
  const route = parsePath(pathname);
  const html = renderToString(
    <StrictMode>
      <App route={route} notFound={notFound} />
    </StrictMode>,
  );

  return { html, head: buildHead(route, notFound), lang: route.locale, notFound };
}
