#!/usr/bin/env node
/**
 * Assert the built dist/ is actually indexable. Runs as part of `pnpm build`.
 *
 * The site previously served one index.html for every path, so a regression here
 * is invisible in a browser and only shows up weeks later as missing coverage in
 * Search Console. These assertions fail the build instead.
 */
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const problems = [];

const sitemap = await readFile(path.join(distDir, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const SITE_URL = locs[0]?.replace(/\/$/, "") ?? "";

if (locs.length === 0) problems.push("sitemap.xml contains no <loc> entries");
if (new Set(locs).size !== locs.length) problems.push("sitemap.xml contains duplicate <loc> entries");

function pick(html, re) {
  const m = html.match(re);
  return m ? m[1].trim() : null;
}

const titles = new Map();
// Must match the env var src/entry-server.tsx reads, or the gate silently
// checks for a token the build never injected.
const expectedToken = (process.env.SITE_VERIFICATION_GOOGLE ?? "").trim();
if (expectedToken && !/^[\w-]{20,}$/.test(expectedToken)) {
  problems.push(
    `SITE_VERIFICATION_GOOGLE=${JSON.stringify(expectedToken)} does not look like a Search Console token ` +
      "(expected 20+ chars of [A-Za-z0-9_-], the content attribute value only, not the whole meta tag)",
  );
}

for (const loc of locs) {
  const rel = loc.slice(SITE_URL.length) || "/";
  const file = rel === "/" ? "index.html" : path.join(rel.replace(/^\//, ""), "index.html");
  let html;
  try {
    html = await readFile(path.join(distDir, file), "utf8");
  } catch {
    problems.push(`${loc} is in the sitemap but dist/${file} does not exist`);
    continue;
  }

  const title = pick(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const canonical = pick(html, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i);
  const robots = pick(html, /<meta[^>]+name="robots"[^>]+content="([^"]*)"/i);
  const lang = pick(html, /<html[^>]*\slang="([^"]*)"/i);
  const description = pick(html, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
  const alternates = [...html.matchAll(/rel="alternate"[^>]+hreflang="([^"]+)"/g)].map((m) => m[1]);

  if (!title) problems.push(`${file} has no <title>`);
  if (!description) problems.push(`${file} has no meta description`);
  if (canonical !== loc) problems.push(`${file} canonical ${canonical} != sitemap loc ${loc}`);
  if (!robots || !robots.includes("index")) problems.push(`${file} robots=${robots} is not indexable`);
  if (robots && robots.includes("noindex")) problems.push(`${file} is noindex but is in the sitemap`);
  if (!/<h1[\s>]/i.test(html)) problems.push(`${file} has no H1`);
  if (!html.includes("application/ld+json")) problems.push(`${file} has no JSON-LD`);
  if (html.length < 5000) problems.push(`${file} is only ${html.length} bytes — thin or unrendered`);
  // prerender.mjs keeps the seo-head markers as delimiters and only replaces
  // what is BETWEEN them, so their presence is expected. An unreplaced
  // <!--app-html--> means the markup never got injected.
  if (html.includes("<!--app-html-->")) problems.push(`${file} still contains the unreplaced marker <!--app-html-->`);
  if (/<!--seo-head-start-->\s*<!--seo-head-end-->/.test(html)) {
    problems.push(`${file} has an empty seo-head block — per-route meta was not injected`);
  }

  const seg = rel.split("/")[1] ?? "";
  const wantLang = seg === "fr" || seg === "it" ? seg : "en";
  if (lang !== wantLang) problems.push(`${file} html lang="${lang}", expected "${wantLang}"`);

  // hreflang must be reciprocal and self-referential or Google ignores the cluster.
  for (const want of ["en", "fr", "it", "x-default"]) {
    if (!alternates.includes(want)) problems.push(`${file} is missing hreflang="${want}"`);
  }
  if (!html.includes(`hreflang="${wantLang}" href="${loc}"`)) {
    problems.push(`${file} has no self-referential hreflang for ${loc}`);
  }

  if (expectedToken && !html.includes(`content="${expectedToken}"`)) {
    problems.push(`${file} is missing the google-site-verification meta tag`);
  }

  if (titles.has(title)) problems.push(`${file} duplicates the title of ${titles.get(title)}: ${title}`);
  else titles.set(title, file);
}

// Unlisted pages: prerendered, noindex, and not in the sitemap (see `noindex` in src/routes.ts).
for (const rel of ["/grandir-avec-l-ia", "/fr/grandir-avec-l-ia", "/it/grandir-avec-l-ia"]) {
  const html = await readFile(path.join(distDir, rel.slice(1), "index.html"), "utf8").catch(() => null);
  if (!html) problems.push(`unlisted page ${rel} was not prerendered`);
  else if (!/name="robots"[^>]+content="noindex/i.test(html)) problems.push(`unlisted page ${rel} is not noindex`);
  if (locs.includes(`${SITE_URL}${rel}`)) problems.push(`unlisted page ${rel} is in the sitemap`);
}

// The 404 must be noindex and MUST NOT carry a canonical, or Google folds it
// into the homepage and reports a soft 404.
const notFound = await readFile(path.join(distDir, "404.html"), "utf8");
if (!/name="robots"[^>]+content="noindex/i.test(notFound)) problems.push("404.html is not noindex");
if (/rel="canonical"/i.test(notFound)) problems.push("404.html has a canonical link; it must have none");
if (!notFound.includes('data-not-found="true"')) problems.push("404.html is missing data-not-found");
if (expectedToken && !notFound.includes(`content="${expectedToken}"`)) {
  problems.push("404.html is missing the google-site-verification meta tag");
}

// routes.manifest.json is the canonical URL list other tooling reads. If it
// drifts from the sitemap, a consumer silently works from a stale route set.
try {
  const manifest = JSON.parse(await readFile(path.join(root, "routes.manifest.json"), "utf8"));
  const manifestUrls = (manifest.routes ?? []).map((r) => r.url);
  if (manifest.routeCount !== manifestUrls.length) {
    problems.push(`routes.manifest.json routeCount=${manifest.routeCount} but lists ${manifestUrls.length} routes`);
  }
  for (const loc of locs) {
    if (!manifestUrls.includes(loc)) problems.push(`routes.manifest.json is missing sitemap URL ${loc}`);
  }
  for (const url of manifestUrls) {
    if (!locs.includes(url)) problems.push(`routes.manifest.json lists ${url} which is not in the sitemap`);
  }
  for (const r of manifest.routes ?? []) {
    if (!r.path?.startsWith("/")) problems.push(`routes.manifest.json entry ${r.url} has no absolute path`);
    if (!r.title) problems.push(`routes.manifest.json entry ${r.url} has no title`);
    if (!r.description) problems.push(`routes.manifest.json entry ${r.url} has no description`);
  }
} catch (err) {
  problems.push(`routes.manifest.json could not be read: ${err.message}`);
}

// Every internal link must resolve to a built page or file, and every #fragment
// to an id on the target page. A dead in-page anchor fails silently in a browser.
const pageHtml = new Map();
async function readTarget(pathname) {
  const candidates =
    pathname === "/"
      ? ["index.html"]
      : [pathname.slice(1), path.join(pathname.slice(1), "index.html"), `${pathname.slice(1)}.html`];
  for (const rel of candidates) {
    if (pageHtml.has(rel)) return pageHtml.get(rel);
    try {
      const body = await readFile(path.join(distDir, rel), "utf8");
      pageHtml.set(rel, body);
      return body;
    } catch {
      /* try the next candidate */
    }
  }
  return null;
}
for (const loc of locs) {
  const rel = loc.slice(SITE_URL.length) || "/";
  const source = await readTarget(rel);
  if (!source) continue;
  const hrefs = new Set([...source.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]));
  for (const href of hrefs) {
    const [pathname, fragment] = href.split("#");
    const target = await readTarget(pathname || rel);
    if (target === null) {
      problems.push(`${rel} links to ${href}, which is not in dist/`);
    } else if (fragment && !target.includes(`id="${fragment}"`)) {
      problems.push(`${rel} links to ${href}, but that page has no id="${fragment}"`);
    }
  }
}

const robotsTxt = await readFile(path.join(distDir, "robots.txt"), "utf8");
if (!robotsTxt.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) problems.push("robots.txt does not declare the sitemap");
if (/^\s*Disallow:\s*\/\s*$/m.test(robotsTxt)) problems.push("robots.txt blanket-disallows the whole site");

// A stray *.html at the dist root would be 308-redirected by cleanUrls.
const rootFiles = await readdir(distDir);
for (const name of rootFiles) {
  if (/^google[\w-]+\.html$/i.test(name)) {
    problems.push(
      `dist/${name}: HTML-file Search Console verification cannot work with vercel.json cleanUrls ` +
        "(it 308-redirects to the extensionless path, which then 404s). Use SITE_VERIFICATION_GOOGLE instead.",
    );
  }
}

console.log(`verify-dist: ${locs.length} sitemap URLs, ${titles.size} unique titles, ${problems.length} problems`);
for (const p of problems) console.error(`  ✗ ${p}`);
if (problems.length) {
  console.error("verify-dist FAILED — refusing to ship a non-indexable build");
  process.exit(1);
}
console.log("verify-dist OK");
