import { motion, useReducedMotion } from "framer-motion";
import BrandMark from "./BrandMark";
import Icon from "./Icon";
import { homepageCopy, type SiteLocale } from "../siteContent";

const phoneDisplay = "+33 6 58 92 87 52";
const whatsappHref = `https://wa.me/33658928752?text=${encodeURIComponent("Hi, I have a product idea or business workflow I want to build.")}`;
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
		workTitle: string;
		quotesKicker: string;
		tribe: string;
		tribeNote: string;
	}
> = {
	en: {
		seeWork: "See the work",
		stats: [
			["30 days", "to a first useful version"],
			["6", "products in production"],
			["15+ yrs", "building for the web"],
			["100%", "of the code is yours"],
		],
		workTitle: "Real products. Real operations.",
		quotesKicker: "What clients say",
		tribe: "Join the AI Tribe",
		tribeNote: "No form, no funnel. A human answers.",
	},
	fr: {
		seeWork: "Voir les projets",
		stats: [
			["30 jours", "pour une première version utile"],
			["6", "produits en production"],
			["15+ ans", "à construire pour le web"],
			["100 %", "du code vous appartient"],
		],
		workTitle: "De vrais produits. De vraies opérations.",
		quotesKicker: "Ce qu'en disent les clients",
		tribe: "Rejoindre l'AI Tribe",
		tribeNote: "Pas de formulaire, pas de tunnel. Un humain vous répond.",
	},
	it: {
		seeWork: "Guarda i progetti",
		stats: [
			["30 giorni", "per una prima versione utile"],
			["6", "prodotti in produzione"],
			["15+ anni", "di sviluppo web"],
			["100%", "del codice è tuo"],
		],
		workTitle: "Prodotti reali. Operazioni reali.",
		quotesKicker: "Cosa dicono i clienti",
		tribe: "Entra nella AI Tribe",
		tribeNote: "Nessun form, nessun funnel. Risponde una persona.",
	},
};

const featuredQuote = {
	quote:
		"Loïc built both my CRM and my website. The collaboration was excellent, and the product works exactly as we need it to.",
	name: "Thierry Martino",
	role: "Owner · A-Meego & SoulFetish",
};

const quotes = [
	{ quote: "Loïc is a secret weapon in web dev.", name: "Teri Yu", role: "Product @ OpenAI · ex Vibely" },
	{
		quote: "Très à l'écoute, produisant un travail de qualité, soigné et dans les délais impartis à chaque mission.",
		name: "Manuel Rohaut",
		role: "Client",
	},
];

const reveal = (delay = 0) =>
	({
		initial: { opacity: 0, y: 16 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, amount: 0.2 },
		transition: { duration: 0.5, delay },
	}) as const;

function WhatsappGlyph({ className = "h-5 w-5" }: { className?: string }) {
	return (
		<svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
			<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.52 14.15c-.23.64-1.36 1.22-1.86 1.29-.48.07-1.1.1-1.77-.11-.41-.13-.93-.3-1.61-.59-2.83-1.22-4.68-4.07-4.82-4.26-.14-.19-1.13-1.5-1.13-2.86 0-1.36.71-2.03 1-2.34.23-.24.52-.3.7-.3.17 0 .35.002.5.01.17.007.39-.065.61.47.23.55.77 1.88.84 2.02.07.14.12.3.02.48-.09.19-.14.3-.28.46-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.17.28.73 1.2 1.57 1.94 1.08.96 1.99 1.26 2.27 1.4.28.14.44.12.6-.07.17-.19.7-.82.89-1.1.18-.28.37-.23.62-.14.26.09 1.63.77 1.91.91.28.14.47.2.54.32.07.11.07.65-.16 1.29z" />
		</svg>
	);
}

function PrimaryCta({ label, dark = false }: { label: string; dark?: boolean }) {
	return (
		<a href={whatsappHref} target="_blank" rel="noreferrer" className={`hp-btn hp-btn--primary${dark ? " hp-btn--light" : ""}`}>
			<WhatsappGlyph className="h-4 w-4" />
			<span>{label}</span>
		</a>
	);
}

function Kicker({ children }: { children: React.ReactNode }) {
	return <p className="hp-kicker">{children}</p>;
}

/** Drop the "NN / " numbering the old long-form page used in its section labels. */
const bare = (label: string) => label.replace(/^\d+\s*\/\s*/, "");

export default function Homepage({ locale }: { locale: SiteLocale }) {
	const c = homepageCopy[locale];
	const l = local[locale];
	const reduce = useReducedMotion();
	const lift = reduce ? undefined : { y: -4 };

	return (
		<main className="hp">
			<section className="hp-hero">
				<div className="hp-shell">
					<motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
						<a className="hp-pill" href="#offers">
							<span className="hp-pill__tag">30d</span>
							{c.chip}
							<Icon name="arrowRight" className="h-3.5 w-3.5" />
						</a>
						<h1 className="hp-hero__title">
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
						<p className="hp-hero__note">{c.actionNote}</p>
					</motion.div>

					<div className="hp-seen" aria-label={c.seenOnLabel}>
						<p>{c.seenOnLabel}</p>
						<div>
							{seenOn.map((item) => (
								<img key={item.name} src={item.src} alt={item.name} loading="lazy" />
							))}
						</div>
					</div>

					<dl className="hp-stats">
						{l.stats.map(([value, label]) => (
							<div key={label}>
								<dt>{value}</dt>
								<dd>{label}</dd>
							</div>
						))}
					</dl>
				</div>
			</section>

			<section id="portfolio" className="hp-section">
				<div className="hp-shell">
					<motion.header className="hp-head" {...reveal()}>
						<Kicker>{bare(c.s06kicker)}</Kicker>
						<h2>{l.workTitle}</h2>
					</motion.header>
					<div className="hp-work">
						{[
							{ eyebrow: c.case1eyebrow, lead: c.case1h2Lead, accent: c.case1h2Accent, body: c.case1body, cta: c.case1cta, href: "https://a-meego.com", img: "/images/a-meego-screenshot.webp", alt: "A-Meego website screenshot" },
							{ eyebrow: c.case2eyebrow, lead: c.case2h2Lead, accent: c.case2h2Accent, body: c.case2body, cta: c.case2cta, href: "https://mixologiq.com", img: "/images/mixologiq-screenshot.webp", alt: "Mixologiq website screenshot" },
						].map((item, index) => (
							<motion.article className="hp-card hp-work__card" key={item.href} {...reveal(index * 0.08)} whileHover={lift}>
								<figure>
									<img src={item.img} alt={item.alt} width={1440} height={1000} loading="lazy" decoding="async" />
								</figure>
								<p className="hp-eyebrow">{item.eyebrow}</p>
								<h3>
									{item.lead} <span>{item.accent}</span>
								</h3>
								<p>{item.body}</p>
								<a href={item.href} target="_blank" rel="noreferrer" className="hp-link">
									{item.cta} <Icon name="external" className="h-4 w-4" />
								</a>
							</motion.article>
						))}
					</div>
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
					<div className="hp-offers">
						{c.offers.map(([slug, name, label, body, points, note], index) => (
							<motion.article
								id={slug}
								key={slug}
								className={`hp-card hp-offer${index === 0 ? " hp-offer--featured" : ""}`}
								{...reveal(index * 0.06)}
								whileHover={lift}
							>
								{index === 0 ? <span className="hp-offer__badge">{c.offerFeaturedLabel}</span> : null}
								<p className="hp-eyebrow">{label}</p>
								<h3>{name}</h3>
								<p>{body}</p>
								<ul>
									{points.map((point) => (
										<li key={point}>
											<Icon name="check" className="h-4 w-4" />
											{point}
										</li>
									))}
								</ul>
								<small>{note}</small>
								<PrimaryCta label={c.formSubmit} dark={index === 0} />
							</motion.article>
						))}
					</div>
				</div>
			</section>

			<section className="hp-section hp-section--soft">
				<div className="hp-shell">
					<motion.figure className="hp-quote" {...reveal()}>
						<Kicker>{l.quotesKicker}</Kicker>
						<blockquote>“{featuredQuote.quote}”</blockquote>
						<figcaption>
							<img src="/logos/a-meego.png" alt="" width={40} height={40} loading="lazy" />
							<span>
								<strong>{featuredQuote.name}</strong>
								{featuredQuote.role}
							</span>
						</figcaption>
					</motion.figure>
					<div className="hp-quotes">
						{quotes.map((q, index) => (
							<motion.figure className="hp-card" key={q.name} {...reveal(index * 0.06)}>
								<blockquote>“{q.quote}”</blockquote>
								<figcaption>
									<strong>{q.name}</strong> · {q.role}
								</figcaption>
							</motion.figure>
						))}
					</div>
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

			<section id="brief" className="hp-section hp-section--tight">
				<div className="hp-shell">
					<motion.div className="hp-final" {...reveal()}>
						<Kicker>{c.briefKicker}</Kicker>
						<h2>
							{c.briefH2Lead} <span>{c.briefH2Accent}</span>
						</h2>
						<p>{c.briefIntro}</p>
						<div className="hp-hero__actions">
							<PrimaryCta label={`${c.formSubmit} · ${phoneDisplay}`} dark />
							<a className="hp-btn hp-btn--ghost-dark" href={tribeHref} target="_blank" rel="noreferrer">
								{l.tribe}
								<Icon name="external" className="h-4 w-4" />
							</a>
						</div>
						<small>{l.tribeNote}</small>
					</motion.div>
				</div>
			</section>
		</main>
	);
}
