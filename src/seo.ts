import { marketingPages, siteLocales, type MarketingPageKey, type SiteLocale } from "./siteContent";
import { marketingPageKeys, SITE_URL, translatePath, type SiteRoute } from "./routes";
import { findCase, workCopy } from "./workContent";
import { wrappedCopy } from "./wrappedContent";
import { mvpCopy } from "./mvpContent";
import { copy as eventCopy } from "./eventContent";

const homeMeta: Record<SiteLocale, { title: string; description: string }> = {
  en: {
    title: "Ship your software product in 30 days | Lomon Ventures",
    description:
      "Founder-led software studio for business owners with a workflow, idea, spreadsheet, or half-built prototype that needs to become a working product.",
  },
  fr: {
    title: "Lancez votre produit logiciel en 30 jours | Lomon Ventures",
    description:
      "Studio logiciel porté par son fondateur. Nous transformons le processus, l'idée, le tableur ou le prototype inachevé des dirigeants en produit qui fonctionne.",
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
  },
  fr: {
    newsletter: "AI Caramba — la newsletter IA utile",
    resources: "Ressources produit pour dirigeants",
    offers: "Travailler ensemble",
    about: "À propos de Loïc Moncany, fondateur-développeur",
    vibedoctor: "Vibedoctor — réparer votre app construite avec l'IA",
  },
  it: {
    newsletter: "AI Caramba — la newsletter AI utile",
    resources: "Risorse prodotto per imprenditori",
    offers: "Lavorare insieme",
    about: "Chi è Loïc Moncany, founder-developer",
    vibedoctor: "Vibedoctor — sistemiamo la tua app AI",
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

function titleAndDescription(route: SiteRoute) {
  const { locale, page, work } = route;
  if (route.wrapped) {
    const copy = wrappedCopy[locale];
    return { title: `${copy.seoTitle} | Lomon Ventures`, description: copy.seoDescription };
  }
  if (route.event) {
    return { title: `${eventCopy.seoTitle} | Lomon Ventures`, description: truncate(eventCopy.seoDescription) };
  }
  if (route.mvp) {
    const copy = mvpCopy[locale];
    return { title: `${copy.seoTitle} | Lomon Ventures`, description: truncate(copy.seoDescription) };
  }
  if (work) {
    const copy = workCopy[locale];
    const study = work === "index" ? undefined : findCase(work);
    if (!study) return { title: `${copy.seoTitle} | Lomon Ventures`, description: copy.seoDescription };
    const label = { en: "case study", fr: "étude de cas", it: "caso studio" }[locale];
    return {
      title: `${study.name} ${label} | Lomon Ventures`,
      description: truncate(`${study.copy[locale].title} ${study.copy[locale].summary}`),
    };
  }
  if (page) {
    return { title: `${pageTitles[locale][page]} | Lomon Ventures`, description: truncate(marketingPages[locale][page].intro) };
  }
  return homeMeta[locale];
}

export function routeMeta(route: SiteRoute): RouteMeta {
  const { locale } = route;
  const { title, description } = titleAndDescription(route);
  // The event page exists in French only: no hreflang cluster.
  const alternates = route.event ? [] : [
    ...siteLocales.map((item) => ({ hreflang: item, href: `${SITE_URL}${translatePath(route.path, item)}` })),
    { hreflang: "x-default", href: `${SITE_URL}${translatePath(route.path, "en")}` },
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
    email: "hello@lomonventures.com",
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

  const study = route.work && route.work !== "index" ? findCase(route.work) : undefined;
  if (study) {
    graph.push({
      "@type": "CreativeWork",
      "@id": `${meta.canonical}#case-study`,
      name: study.copy[route.locale].title,
      abstract: study.copy[route.locale].summary,
      about: { "@type": "Thing", name: study.name, ...(study.url ? { url: study.url } : {}) },
      creator: { "@id": `${SITE_URL}/#organization` },
      inLanguage: route.locale,
      url: meta.canonical,
    });
  }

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

  if (route.mvp) {
    const copy = mvpCopy[route.locale];
    graph.push({
      "@type": "Service",
      "@id": `${meta.canonical}#service`,
      name: copy.hero.kicker,
      description: truncate(copy.seoDescription, 300),
      serviceType: "Custom software development",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      url: meta.canonical,
    });
    graph.push({
      "@type": "FAQPage",
      "@id": `${meta.canonical}#faq`,
      mainEntity: copy.faq.items.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  if (route.event) {
    // No Event node until the date is fixed: schema.org Event requires a startDate.
    graph.push({
      "@type": "FAQPage",
      "@id": `${meta.canonical}#faq`,
      mainEntity: eventCopy.faq.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export { marketingPageKeys };
