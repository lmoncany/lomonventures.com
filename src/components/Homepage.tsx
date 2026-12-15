import { motion } from "framer-motion";
import BrandMark from "./BrandMark";
import Icon from "./Icon";
import { ClientStrip, Founder, FinalCta, HeroGlow, Kicker, OfferCards, OwnProduct, PrimaryCta, Testimonials } from "./Sections";
import { bare, reveal } from "./sectionUtils";
import { CaseGrid } from "./WorkPages";
import { homepageCopy, localizedPath, type SiteLocale } from "../siteContent";
import { workCopy } from "../workContent";

const phoneDisplay = "+33 6 58 92 87 52";
const tribeHref = "https://chat.whatsapp.com/JENTh7jL87qEF8layXTVWA?mode=gi_t";

const seenOn = [
	{ name: "TVM Malta", src: "/logos/tvm.webp" },
	{ name: "France.tv", src: "/logos/france-tv.svg" },
	{ name: "French Touch Malta", src: "/logos/french-touch-malta.png" },
	{ name: "CoCoHub", src: "/logos/cocohub.svg" },
	{ name: "Flowr Agency", src: "/logos/flowr-agency.png" },
];

/** Strings only the homepage uses; everything else comes from homepageCopy. */
const local: Record<
	SiteLocale,
	{
		seeWork: string;
		stats: [string, string][];
		workTitle: [string, string];
		byline: string;
		tribe: string;
		tribeNote: string;
	}
> = {
	en: {
		seeWork: "See the work",
		stats: [
			["6", "products in production"],
			["1", "SaaS of our own: est8"],
			["4", "countries with clients"],
			["15+ yrs", "building for the web"],
		],
		workTitle: ["Real products", "for real businesses."],
		byline: "15+ years · 20+ products built in 2026 · 2,700+ commits shipped",
		tribe: "Join the AI Tribe",
		tribeNote: "No form, no funnel. A human answers.",
	},
	fr: {
		seeWork: "Voir nos réalisations",
		stats: [
			["6", "produits en production"],
			["1", "SaaS maison : est8"],
			["4", "pays où nous avons des clients"],
			["15+ ans", "d'expérience dans le web"],
		],
		workTitle: ["De vrais produits", "au service de vraies entreprises."],
		byline: "15+ ans d'expérience · 20+ produits créés en 2026 · 2 700+ mises à jour livrées",
		tribe: "Rejoindre l'AI Tribe",
		tribeNote: "Ni formulaire, ni tunnel de vente. Un humain vous répond.",
	},
	it: {
		seeWork: "Guarda i progetti",
		stats: [
			["6", "prodotti in produzione"],
			["1", "SaaS nostro: est8"],
			["4", "paesi con clienti"],
			["15+ anni", "di sviluppo web"],
		],
		workTitle: ["Prodotti veri", "per aziende vere."],
		byline: "15+ anni · 20+ prodotti costruiti nel 2026 · 2.700+ commit consegnati",
		tribe: "Entra nella AI Tribe",
		tribeNote: "Nessun form, nessun funnel. Risponde una persona.",
	},
};

export default function Homepage({ locale }: { locale: SiteLocale }) {
	const c = homepageCopy[locale];
	const l = local[locale];

	return (
		<main className="hp">
			<section className="hp-hero">
				<HeroGlow />
				<div className="hp-shell">
					<motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
						<a className="hp-pill" href="#offers">
							<span className="hp-pill__tag">30d</span>
							{c.chip}
							<Icon name="arrowRight" className="h-3.5 w-3.5" />
						</a>
						<h1 className={`hp-hero__title${c.h1Accent.length > 28 ? " hp-hero__title--long" : ""}`}>
							<span>
								{c.h1Lead.replace(/\n/g, " ")}{" "}
								<span className="hp-tile hp-tile--brand" aria-hidden="true">
									<BrandMark className="h-[0.62em] w-[0.62em]" />
								</span>
							</span>
							<span className="hp-hero__accent">{c.h1Accent}</span>
						</h1>
						<p className="hp-hero__sub">{c.sub.trim()}</p>
						<div className="hp-hero__actions">
							<PrimaryCta label={c.formSubmit} />
							<a className="hp-btn hp-btn--ghost" href="#portfolio">
								{l.seeWork}
							</a>
						</div>
						<a className="hp-byline" href={localizedPath(locale, "/work")}>
							<span className="hp-byline__faces" aria-hidden="true">
								<img src="/images/loic-moncany.webp" alt="" width={36} height={36} />
								<img src="/images/thierry-martino.webp" alt="" width={36} height={36} />
							</span>
							{l.byline}
						</a>
					</motion.div>

					<div className="hp-seen" aria-label={c.seenOnLabel}>
						<p>{c.seenOnLabel}</p>
						<div className="hp-marquee">
							{[0, 1].map((copy) => (
								<div className="hp-marquee__track" key={copy} aria-hidden={copy === 1 ? true : undefined}>
									{seenOn.map((item) => (
										<img key={item.name} src={item.src} alt={copy === 0 ? item.name : ""} loading="lazy" />
									))}
								</div>
							))}
						</div>
					</div>

					<dl className="hp-stats">
						{l.stats.map(([value, label], index) => (
							<motion.div key={label} {...reveal(0.1 + index * 0.06)}>
								<dt>{value}</dt>
								<dd>{label}</dd>
							</motion.div>
						))}
					</dl>
				</div>
			</section>

			<section id="products" className="hp-section">
				<div className="hp-shell">
					<OwnProduct locale={locale} />
				</div>
			</section>

			<section id="portfolio" className="hp-section hp-section--soft">
				<div className="hp-shell">
					<motion.header className="hp-head" {...reveal()}>
						<Kicker>{bare(c.s06kicker)}</Kicker>
						<h2>
							{l.workTitle[0]} <span>{l.workTitle[1]}</span>
						</h2>
					</motion.header>
					<ClientStrip locale={locale} />
					<CaseGrid locale={locale} only={["afocal", "mixologiq", "a-meego", "dataflow"]} />
					<p className="hp-work__more">
						<a className="hp-btn hp-btn--ghost" href={localizedPath(locale, "/work")}>
							{workCopy[locale].allWork} <Icon name="arrowRight" className="h-4 w-4" />
						</a>
					</p>
				</div>
			</section>

			<section id="founder" className="hp-section">
				<div className="hp-shell">
					<Founder locale={locale} />
				</div>
			</section>

			<section id="how-it-works" className="hp-section hp-section--soft">
				<div className="hp-shell">
					<motion.header className="hp-head" {...reveal()}>
						<Kicker>{bare(c.s03kicker)}</Kicker>
						<h2>
							{c.s03h2Lead} <span>{c.s03h2Accent}</span>
						</h2>
						<p>{c.s03sub}</p>
					</motion.header>
					<ol className="hp-steps">
						{c.process.map(([period, title, body, marker], index) => (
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

			<section id="offers" className="hp-section">
				<div className="hp-shell">
					<motion.header className="hp-head" {...reveal()}>
						<Kicker>{bare(c.s04kicker)}</Kicker>
						<h2>
							{c.s04h2Lead} <span>{c.s04h2Accent}</span>
						</h2>
						<p>{c.s04sub}</p>
					</motion.header>
					<OfferCards locale={locale} />
				</div>
			</section>

			<section id="recommendations" className="hp-section hp-section--soft">
				<div className="hp-shell">
					<Testimonials locale={locale} />
				</div>
			</section>

			<section className="hp-section">
				<div className="hp-shell hp-faq">
					<header className="hp-head hp-head--left">
						<Kicker>{bare(c.s11kicker)}</Kicker>
						<h2>
							{c.s11h2Lead} <span>{c.s11h2Accent}</span>
						</h2>
					</header>
					<div className="hp-faq__list">
						{c.faqs.map(([question, answer], index) => (
							<details key={question} open={index === 0}>
								<summary>
									{question}
									<span aria-hidden="true">+</span>
								</summary>
								<p>{answer}</p>
							</details>
						))}
					</div>
				</div>
			</section>

			<section id="brief" className="hp-section">
				<div className="hp-shell">
					<FinalCta
						kicker={c.briefKicker}
						lead={c.briefH2Lead}
						accent={c.briefH2Accent}
						body={c.briefIntro}
						primaryLabel={`${c.formSubmit} · ${phoneDisplay}`}
						secondary={{ label: l.tribe, href: tribeHref, external: true }}
						note={l.tribeNote}
					/>
				</div>
			</section>
		</main>
	);
}
