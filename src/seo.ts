import { marketingPages, siteLocales, type MarketingPageKey, type SiteLocale } from "./siteContent";
import { marketingPageKeys, routePath, SITE_URL, type SiteRoute } from "./routes";

const homeMeta: Record<SiteLocale, { title: string; description: string }> = {
  en: {
    title: "Ship your software product in 30 days | Lomon Ventures",
    description:
      "Founder-led software studio for business owners with a workflow, idea, spreadsheet, or half-built prototype that needs to become a working product.",
  },
  fr: {
    title: "Lancez votre produit logiciel en 30 jours | Lomon Ventures",
    description:
      "Studio logiciel dirigé par son fondateur, pour les dirigeants qui ont un workflow, une idée, un tableur ou un prototype à moitié construit à transformer en produit qui fonctionne.",
  },
  it: {
    title: "Lancia il tuo prodotto software in 30 giorni | Lomon Ventures",
    description:
      "Studio software guidato dal fondatore, per imprenditori con un workflow, un'idea, un foglio di calcolo o un prototipo incompleto da trasformare in un prodotto funzionante.",
  },
};

const ogLocales: Record<SiteLocale, string> = { en: "en_US", fr: "fr_FR", it: "it_IT" };

/**
 * SERP titles, not H1s. The H1s on these pages run 60-110 characters, which
 * Google truncates; these are written to fit ~60 including the brand suffix.
 */
const pageTitles: Record<SiteLocale, Record<MarketingPageKey, string>> = {
  en: {
    newsletter: "AI Caramba — a practical AI newsletter",
    resources: "Product resources for business owners",
    offers: "Ways to work together",
    about: "About Loïc Moncany, founder-developer",
    vibedoctor: "Vibedoctor — fix your AI-built app",
    roastmysaas: "RoastMySaas — blunt SaaS page audit",
  },
  fr: {
    newsletter: "AI Caramba — la newsletter IA utile",
    resources: "Ressources produit pour dirigeants",
    offers: "Travailler ensemble",
    about: "À propos de Loïc Moncany, fondateur-développeur",
    vibedoctor: "Vibedoctor — réparer votre app construite avec l'IA",
    roastmysaas: "RoastMySaas — audit SaaS sans détour",
  },
  it: {
    newsletter: "AI Caramba — la newsletter AI utile",
    resources: "Risorse prodotto per imprenditori",
    offers: "Lavorare insieme",
    about: "Chi è Loïc Moncany, founder-developer",
    vibedoctor: "Vibedoctor — sistemiamo la tua app AI",
    roastmysaas: "RoastMySaas — audit SaaS diretto",
  },
};

export interface RouteMeta {
  path: string;
  locale: SiteLocale;
  title: string;
  description: string;
  canonical: string;
  ogLocale: string;
  alternates: { hreflang: string; href: string }[];
}

function truncate(value: string, max = 158) {
  const clean = value.replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
}

export function routeMeta(route: SiteRoute): RouteMeta {
  const { locale, page } = route;
  const base = page ? marketingPages[locale][page] : undefined;
  const title = page ? `${pageTitles[locale][page]} | Lomon Ventures` : homeMeta[locale].title;
  const description = base ? truncate(base.intro) : homeMeta[locale].description;
  const alternates = [
    ...siteLocales.map((item) => ({ hreflang: item, href: `${SITE_URL}${routePath(item, page)}` })),
    { hreflang: "x-default", href: `${SITE_URL}${routePath("en", page)}` },
  ];

  return {
    path: route.path,
    locale,
    title,
    description,
    canonical: `${SITE_URL}${route.path}`,
    ogLocale: ogLocales[locale],
    alternates,
  };
}

/** Marketing pages are services; the homepage is the organization. */
export function routeJsonLd(route: SiteRoute, meta: RouteMeta) {
  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Lomon Ventures",
    url: SITE_URL,
    email: "lomonventures@gmail.com",
    founder: { "@type": "Person", name: "Loïc Moncany" },
    address: { "@type": "PostalAddress", addressCountry: "IT" },
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    inLanguage: route.locale,
    isPartOf: { "@id": `${SITE_URL}/#organization` },
  };

  const graph: Record<string, unknown>[] = [organization, webpage];

  if (route.page && route.page !== "about" && route.page !== "newsletter" && route.page !== "resources") {
    const page = marketingPages[route.locale][route.page];
    graph.push({
      "@type": "Service",
      "@id": `${meta.canonical}#service`,
      name: page.title,
      description: truncate(page.intro, 300),
      serviceType: page.eyebrow,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      url: meta.canonical,
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export { marketingPageKeys };
