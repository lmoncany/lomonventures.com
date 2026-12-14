import BrandMark from "./BrandMark";
import Icon from "./Icon";
import { HeroGlow, Kicker } from "./Sections";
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
		<main className="hp">
			<section className="hp-hero hp-hero--page hp-hero--404">
				<HeroGlow />
				<div className="hp-shell">
					<span className="hp-tile hp-tile--brand hp-404__mark" aria-hidden="true">
						<BrandMark className="h-10 w-10" />
					</span>
					<Kicker>{page.code}</Kicker>
					<h1 className="hp-hero__title hp-hero__title--page">{page.title}</h1>
					<p className="hp-hero__sub">{page.intro}</p>
					<div className="hp-hero__actions">
						<a className="hp-btn hp-btn--primary" href={localizedPath(locale)}>
							{page.cta}
							<Icon name="arrowRight" className="h-4 w-4" />
						</a>
						<a className="hp-btn hp-btn--ghost" href={localizedPath(locale, "/offers")}>
							{chrome.closingCta}
						</a>
					</div>
				</div>
			</section>
		</main>
	);
}
