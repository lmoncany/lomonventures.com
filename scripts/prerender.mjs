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
const manifestEntries = [];

function pick(html, re) {
  const m = html.match(re);
  return m ? m[1].trim() : null;
}

for (const route of siteRoutes) {
  const result = render(route.path);
  if (result.html.length < 500) {
    throw new Error(
      `Route ${route.path} rendered only ${result.html.length} bytes of markup — refusing to ship an empty page`,
    );
  }
  const outPath = route.path === "/" ? "index.html" : `${route.path.replace(/^\//, "")}/index.html`;
  const page = compose(result);
  written.push(await emit(outPath, page));
  // Unlisted pages (noindex) are prerendered but stay out of the sitemap and manifest.
  if (route.noindex) continue;
  manifestEntries.push({
    path: route.path,
    url: `${SITE_URL}${route.path}`,
    locale: route.locale,
    page: route.page ?? (route.wrapped ? "wrapped" : null) ?? (route.mvp ? "mvp" : null) ?? (route.event ? "event" : null) ?? (route.work ? `work${route.work === "index" ? "" : `/${route.work}`}` : null),
    file: `dist/${outPath}`,
    title: pick(page, /<title[^>]*>([\s\S]*?)<\/title>/i),
    description: pick(page, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i),
    alternates: Object.fromEntries(
      ["en", "fr", "it"].map((locale) => [locale, `${SITE_URL}${localized(locale, route.path)}`]),
    ),
  });
}

// Real 404: noindex, no canonical, served with a 404 status (see Caddyfile).
written.push(await emit("404.html", compose(render("/", { notFound: true }))));

const today = new Date().toISOString().slice(0, 10);
const urls = siteRoutes.filter((route) => !route.noindex).map((route) => {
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
    `    <changefreq>${route.page || route.work || route.wrapped || route.mvp || route.event ? "monthly" : "weekly"}</changefreq>`,
    `    <priority>${route.mvp || route.event ? "0.9" : route.page || route.work || route.wrapped ? "0.7" : "1.0"}</priority>`,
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

// Canonical route manifest. Written to the repo root (committed, consumed by the
// sitemap/SEO tooling and by anything that needs the URL list without a build)
// and copied into dist/ so the deployed output carries the same list.
const manifest = {
  generator: "scripts/prerender.mjs",
  siteUrl: SITE_URL,
  routeCount: manifestEntries.length,
  routes: manifestEntries,
};
const manifestJson = `${JSON.stringify(manifest, null, 2)}\n`;
await writeFile(path.join(root, "routes.manifest.json"), manifestJson, "utf8");
written.push(await emit("routes.manifest.json", manifestJson));

console.log(`prerendered ${siteRoutes.length} routes + 404 + sitemap + robots + manifest:`);
for (const item of written) console.log(`  dist/${item}`);
console.log(`  routes.manifest.json (repo root, ${manifestEntries.length} routes)`);
