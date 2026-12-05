import BrandMark from "./BrandMark";
import Icon from "./Icon";
import { chromeCopy, localizedPath, type SiteLocale } from "../siteContent";

const copy: Record<SiteLocale, { code: string; title: string; intro: string; cta: string }> = {
  en: {
    code: "404",
    title: "That page does not exist.",
    intro: "The link is wrong, outdated, or the page was removed. The useful parts of the site are one click away.",
    cta: "Back to the homepage",
  },
  fr: {
    code: "404",
    title: "Cette page n'existe pas.",
    intro: "Le lien est erroné, obsolète, ou la page a été supprimée. Le reste du site est à un clic.",
    cta: "Retour à l'accueil",
  },
  it: {
    code: "404",
    title: "Questa pagina non esiste.",
    intro: "Il link è errato, obsoleto, oppure la pagina è stata rimossa. Il resto del sito è a un clic di distanza.",
    cta: "Torna alla home",
  },
};

export default function NotFound({ locale }: { locale: SiteLocale }) {
  const page = copy[locale];
  const chrome = chromeCopy[locale];

  return (
    <main className="marketing-page">
      <section className="marketing-hero">
        <div className="poc-hero__grid" />
        <div className="poc-orb poc-orb--one" />
        <div className="poc-shell marketing-hero__inner">
          <p className="poc-kicker">Lomon Ventures</p>
          <p className="marketing-hero__code" aria-hidden="true">{page.code}</p>
          <h1>{page.title}</h1>
          <p className="marketing-hero__intro">{page.intro}</p>
          <a className="poc-cta" href={localizedPath(locale)}>
            <span>{page.cta}</span>
            <Icon name="arrowRight" className="h-5 w-5" />
          </a>
        </div>
      </section>
      <section className="marketing-close">
        <div className="poc-shell">
          <BrandMark className="h-12 w-12" />
          <h2>{chrome.closing}</h2>
          <a href={localizedPath(locale, "/offers")}>
            {chrome.closingCta} <Icon name="arrowRight" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
