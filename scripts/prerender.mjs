#!/usr/bin/env node
/**
 * Prerender every known route to a real HTML file, plus a real 404 page and a
 * real sitemap. Runs after `vite build` (client) and `vite build --ssr`.
 *
 * Why this exists: the site used to serve a single index.html for every path
 * via a Vercel catch-all rewrite. Crawlers saw one URL with one title, and
 * unknown paths answered HTTP 200, so there was nothing distinct to index.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");

const { render, siteRoutes, SITE_URL } = await import(path.join(root, "dist-ssr", "entry-server.js"));
const template = await readFile(path.join(distDir, "index.html"), "utf8");

for (const marker of ["<!--seo-head-start-->", "<!--seo-head-end-->", "<!--app-html-->"]) {
  if (!template.includes(marker)) {
    throw new Error(`dist/index.html is missing ${marker} — prerender cannot inject per-route output`);
  }
}

function compose(result) {
  return template
    .replace(
      /<!--seo-head-start-->[\s\S]*<!--seo-head-end-->/,
      `<!--seo-head-start-->\n    ${result.head}\n    <!--seo-head-end-->`,
    )
    .replace("<!--app-html-->", result.html)
    .replace(
      /<html lang="[^"]*">/,
      `<html lang="${result.lang}"${result.notFound ? ' data-not-found="true"' : ""}>`,
    );
}

async function emit(outPath, contents) {
  const target = path.join(distDir, outPath);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents, "utf8");
  return outPath;
}

function stripLocale(routePath) {
  return routePath.replace(/^\/(fr|it)/, "") || "/";
}

function localized(locale, routePath) {
  const bare = stripLocale(routePath);
  if (locale === "en") return bare;
  return bare === "/" ? `/${locale}` : `/${locale}${bare}`;
}

const written = [];

/**
 * Search Console ownership token. Read here rather than in the app so the
 * browser bundle keeps no build-env coupling. HTML-file verification is not an
 * option on this deployment (vercel.json cleanUrls 308-redirects
 * /googleXXXX.html to /googleXXXX, which Google scores as a failed check), so
 * the meta tag is the supported route. Unset means no tag and unchanged markup.
 */
const verificationToken = (process.env.GOOGLE_SITE_VERIFICATION ?? "").trim();
if (verificationToken && !/^[\w-]{20,}$/.test(verificationToken)) {
  throw new Error(
    `GOOGLE_SITE_VERIFICATION=${JSON.stringify(verificationToken)} does not look like a Search Console token ` +
      "(expected 20+ chars of [A-Za-z0-9_-], the content attribute value only, not the whole meta tag)",
  );
}
console.log(
  verificationToken
    ? `google-site-verification: injecting token (${verificationToken.length} chars)`
    : "google-site-verification: GOOGLE_SITE_VERIFICATION unset, no tag emitted",
);

for (const route of siteRoutes) {
  const result = render(route.path, { verificationToken });
  if (result.html.length < 500) {
    throw new Error(
      `Route ${route.path} rendered only ${result.html.length} bytes of markup — refusing to ship an empty page`,
    );
  }
  const outPath = route.path === "/" ? "index.html" : `${route.path.replace(/^\//, "")}/index.html`;
  written.push(await emit(outPath, compose(result)));
}

// Real 404: noindex, no canonical, served by Vercel with a 404 status.
written.push(await emit("404.html", compose(render("/", { notFound: true, verificationToken }))));

const today = new Date().toISOString().slice(0, 10);
const urls = siteRoutes.map((route) => {
  const alternates = ["en", "fr", "it"]
    .map(
      (locale) =>
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${SITE_URL}${localized(locale, route.path)}" />`,
    )
    .join("\n");
  return [
    "  <url>",
    `    <loc>${SITE_URL}${route.path}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    `    <changefreq>${route.page ? "monthly" : "weekly"}</changefreq>`,
    `    <priority>${route.page ? "0.7" : "1.0"}</priority>`,
    alternates,
    "  </url>",
  ].join("\n");
});

written.push(
  await emit(
    "sitemap.xml",
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      ...urls,
      "</urlset>",
      "",
    ].join("\n"),
  ),
);

written.push(
  await emit(
    "robots.txt",
    ["# robots.txt for lomonventures.com", "", "User-agent: *", "Allow: /", "", `Sitemap: ${SITE_URL}/sitemap.xml`, ""].join("\n"),
  ),
);

console.log(`prerendered ${siteRoutes.length} routes + 404 + sitemap + robots:`);
for (const item of written) console.log(`  dist/${item}`);
