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

/**
 * Search Console ownership token, supplied by the Node prerender script.
 *
 * The HTML-file verification method cannot work on this deployment: vercel.json
 * sets `cleanUrls: true`, so Vercel 308-redirects /googleXXXX.html to the
 * extensionless /googleXXXX, and Google treats a redirect as a failed check.
 * The meta-tag method has no such conflict, so the token travels in the head of
 * every prerendered page. Set GOOGLE_SITE_VERIFICATION in the Vercel project
 * env (Production + Preview) and redeploy; with no token set, nothing is
 * emitted and the markup is unchanged.
 */
function buildHead(route: SiteRoute, notFound: boolean, verificationToken: string) {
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
    `<meta name="robots" content="${notFound ? "noindex, follow" : "index, follow"}" />`,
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
    `<meta name="theme-color" content="#f7f5f1" />`,
    `<meta name="msapplication-TileColor" content="#f7f5f1" />`,
  ];

  if (verificationToken) {
    tags.push(`<meta name="google-site-verification" content="${escapeAttr(verificationToken)}" />`);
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

export function render(
  pathname: string,
  options: { notFound?: boolean; verificationToken?: string } = {},
): RenderResult {
  const notFound = options.notFound ?? false;
  const verificationToken = (options.verificationToken ?? "").trim();
  const route = parsePath(pathname);
  const html = renderToString(
    <StrictMode>
      <App route={route} notFound={notFound} />
    </StrictMode>,
  );

  return { html, head: buildHead(route, notFound, verificationToken), lang: route.locale, notFound };
}
