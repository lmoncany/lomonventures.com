import { motion } from "framer-motion";
import Icon from "./Icon";
import { FinalCta, Founder, HeroGlow, Kicker, OfferCards, PrimaryCta, Testimonials } from "./Sections";
import { bare, reveal, whatsappHref } from "./sectionUtils";
import { chromeCopy, homepageCopy, localizedPath, marketingPages, type MarketingPageKey, type SiteLocale } from "../siteContent";
import { quoted, recommendations } from "../proofContent";

interface MarketingPageProps {
	locale: SiteLocale;
	pageKey: MarketingPageKey;
}

const local: Record<SiteLocale, { explore: string; seeWork: string; rescueKicker: string }> = {
	en: { explore: "Explore", seeWork: "See the work", rescueKicker: "A rescue that shipped" },
	fr: { explore: "Découvrir", seeWork: "Voir nos réalisations", rescueKicker: "Un sauvetage réussi" },
	it: { explore: "Scopri", seeWork: "Guarda i progetti", rescueKicker: "Un salvataggio riuscito" },
};

/** French and Italian pages inherit some English hrefs; keep visitors in their language. */
const localize = (locale: SiteLocale, href: string) =>
	href.startsWith("/") && !/^\/(fr|it)(\/|#|$)/.test(href) ? localizedPath(locale, href) : href;

const slug = (title: string) =>
	title
		.toLowerCase()
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "");

export default function MarketingPage({ locale, pageKey }: MarketingPageProps) {
	const page = marketingPages[locale][pageKey];
	const chrome = chromeCopy[locale];
	const home = homepageCopy[locale];
	const l = local[locale];
	const rescue = recommendations.find((rec) => rec.name === "Mathilde JEANNEROT");

	const sectionCards = (
		<section className="hp-section">
			<div className="hp-shell">
				<ol className="hp-steps hp-steps--three">
					{page.sections.map(([title, body, href], index) => (
						<motion.li className="hp-card" id={slug(title)} key={title} {...reveal(index * 0.06)}>
							<span className="hp-steps__num">0{index + 1}</span>
							<h3>{title}</h3>
							<p>{body}</p>
							{href ? (
								<a className="hp-link" href={href}>
									{l.explore} <Icon name="arrowRight" className="h-4 w-4" />
								</a>
							) : null}
						</motion.li>
					))}
				</ol>
			</div>
		</section>
	);

	return (
		<main className="hp">
			<section className="hp-hero hp-hero--page">
				<HeroGlow />
				<div className="hp-shell">
					<motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
						<Kicker>{page.eyebrow}</Kicker>
						<h1 className="hp-hero__title hp-hero__title--page">{page.title}</h1>
						<p className="hp-hero__sub">{page.intro}</p>
						<div className="hp-hero__actions">
							<PrimaryCta label={page.primary} href={localize(locale, page.primaryHref)} />
							<a className="hp-btn hp-btn--ghost" href={localizedPath(locale, "/work")}>
								{l.seeWork}
							</a>
						</div>
						<p className="hp-hero__note">{page.note}</p>
					</motion.div>
				</div>
			</section>

			{pageKey === "offers" ? (
				<>
					<section className="hp-section hp-section--soft">
						<div className="hp-shell">
							<OfferCards locale={locale} />
						</div>
					</section>
					<section className="hp-section">
						<div className="hp-shell">
							<motion.header className="hp-head" {...reveal()}>
								<Kicker>{bare(home.s03kicker)}</Kicker>
								<h2>
									{home.s03h2Lead} <span>{home.s03h2Accent}</span>
								</h2>
								<p>{home.s03sub}</p>
							</motion.header>
							<ol className="hp-steps">
								{home.process.map(([period, title, body, marker], index) => (
									<motion.li className="hp-card" key={title} {...reveal(index * 0.06)}>
										<span className="hp-steps__num">0{index + 1}</span>
										<p className="hp-eyebrow">{period}</p>
										<h3>{title}</h3>
										<p>{body}</p>
										<span className="hp-chip">{marker}</span>
									</motion.li>
								))}
							</ol>
						</div>
					</section>
					<section className="hp-section hp-section--soft">
						<div className="hp-shell">
							<Testimonials locale={locale} featured={false} limit={3} />
						</div>
					</section>
				</>
			) : (
				sectionCards
			)}

			{pageKey === "about" ? (
				<>
					<section className="hp-section hp-section--soft">
						<div className="hp-shell">
							<Founder locale={locale} showAboutLink={false} />
						</div>
					</section>
					<section className="hp-section">
						<div className="hp-shell">
							<Testimonials locale={locale} />
						</div>
					</section>
				</>
			) : null}

			{pageKey === "vibedoctor" && rescue ? (
				<section className="hp-section hp-section--soft">
					<div className="hp-shell">
						<motion.figure className="hp-quote" {...reveal()}>
							<Kicker>{l.rescueKicker}</Kicker>
							<blockquote lang={rescue.lang}>{quoted(rescue)}</blockquote>
							<figcaption>
								<span>
									<strong>{rescue.name}</strong>
									{rescue.role}
								</span>
							</figcaption>
						</motion.figure>
					</div>
				</section>
			) : null}

			<section className="hp-section">
				<div className="hp-shell">
					<FinalCta
						kicker="Lomon Ventures"
						lead={chrome.closing}
						primaryLabel={chrome.cta}
						primaryHref={whatsappHref}
						secondary={pageKey === "offers" ? undefined : { label: chrome.closingCta, href: localizedPath(locale, "/offers") }}
					/>
				</div>
			</section>
		</main>
	);
}
