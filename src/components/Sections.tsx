import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import Icon from "./Icon";
import { homepageCopy, localizedPath, type SiteLocale } from "../siteContent";
import { reveal, whatsappHref } from "./sectionUtils";
import { clients, clientsLabel, est8Copy, founderCopy, linkedinUrl, quoted, recommendations, testimonialsCopy, type Recommendation } from "../proofContent";



export function WhatsappGlyph({ className = "h-5 w-5" }: { className?: string }) {
	return (
		<svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
			<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.52 14.15c-.23.64-1.36 1.22-1.86 1.29-.48.07-1.1.1-1.77-.11-.41-.13-.93-.3-1.61-.59-2.83-1.22-4.68-4.07-4.82-4.26-.14-.19-1.13-1.5-1.13-2.86 0-1.36.71-2.03 1-2.34.23-.24.52-.3.7-.3.17 0 .35.002.5.01.17.007.39-.065.61.47.23.55.77 1.88.84 2.02.07.14.12.3.02.48-.09.19-.14.3-.28.46-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.17.28.73 1.2 1.57 1.94 1.08.96 1.99 1.26 2.27 1.4.28.14.44.12.6-.07.17-.19.7-.82.89-1.1.18-.28.37-.23.62-.14.26.09 1.63.77 1.91.91.28.14.47.2.54.32.07.11.07.65-.16 1.29z" />
		</svg>
	);
}

export function PrimaryCta({ label, href = whatsappHref, dark = false }: { label: string; href?: string; dark?: boolean }) {
	const external = href.startsWith("http") || href.startsWith("mailto:");
	return (
		<a
			href={href}
			target={external && !href.startsWith("mailto:") ? "_blank" : undefined}
			rel={external ? "noreferrer" : undefined}
			className={`hp-btn hp-btn--primary${dark ? " hp-btn--light" : ""}`}
		>
			{href.includes("wa.me") ? <WhatsappGlyph className="h-4 w-4" /> : null}
			<span>{label}</span>
			{href.includes("wa.me") ? null : <Icon name={external ? "external" : "arrowRight"} className="h-4 w-4" />}
		</a>
	);
}

export function Kicker({ children }: { children: ReactNode }) {
	return <p className="hp-kicker">{children}</p>;
}


/** Soft drifting colour blobs behind a hero. Pure CSS; paused for reduced motion. */
export function HeroGlow() {
	return (
		<div className="hp-glow" aria-hidden="true">
			<span />
			<span />
			<span />
		</div>
	);
}

const offerPageLabel: Record<SiteLocale, string> = { en: "See the full offer", fr: "Voir l'offre complète", it: "Scopri l'offerta completa" };

export function OfferCards({ locale }: { locale: SiteLocale }) {
	const c = homepageCopy[locale];
	const reduce = useReducedMotion();
	return (
		<div className="hp-offers">
			{c.offers.map(([slug, name, label, body, points, note], index) => (
				<motion.article
					id={slug}
					key={slug}
					className={`hp-card hp-offer${index === 0 ? " hp-offer--featured" : ""}`}
					{...reveal(index * 0.06)}
					whileHover={reduce ? undefined : { y: -4 }}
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
					{index === 0 ? (
						<a className="hp-btn hp-btn--ghost-dark" href={localizedPath(locale, "/mvp")}>
							{offerPageLabel[locale]}
							<Icon name="arrowRight" className="h-4 w-4" />
						</a>
					) : null}
					<PrimaryCta label={c.formSubmit} dark={index === 0} />
				</motion.article>
			))}
		</div>
	);
}

export function Avatar({ rec }: { rec: Recommendation }) {
	if (rec.photo) return <img src={rec.photo} alt="" width={48} height={48} loading="lazy" decoding="async" />;
	const initials = rec.name
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part[0])
		.join("")
		.toUpperCase();
	return (
		<span className="hp-avatar" style={{ ["--hue" as string]: rec.hue }} aria-hidden="true">
			{initials}
		</span>
	);
}

/** Verbatim LinkedIn recommendations: one featured quote and a grid of the rest. */
export function Testimonials({ locale, limit, featured = true }: { locale: SiteLocale; limit?: number; featured?: boolean }) {
	const t = testimonialsCopy[locale];
	const [lead, ...rest] = recommendations;
	const grid = (featured ? rest : recommendations).slice(0, limit);
	return (
		<>
			<motion.header className="hp-head" {...reveal()}>
				<Kicker>{t.kicker}</Kicker>
				<h2>
					{t.titleLead} <span>{t.titleAccent}</span>
				</h2>
			</motion.header>
			{featured ? (
				<motion.figure className="hp-quote" {...reveal()}>
					<blockquote lang={lead.lang}>{quoted(lead)}</blockquote>
					<figcaption>
						<Avatar rec={lead} />
						<span>
							<strong>{lead.name}</strong>
							{lead.role}
						</span>
					</figcaption>
				</motion.figure>
			) : null}
			<div className="hp-quotes">
				{grid.map((rec, index) => (
					<motion.figure className="hp-card" key={rec.name} {...reveal((index % 3) * 0.07)}>
						<span className="hp-chip hp-chip--accent">{rec.highlight[locale]}</span>
						<blockquote lang={rec.lang}>{quoted(rec)}</blockquote>
						<figcaption>
							<Avatar rec={rec} />
							<span>
								<strong>{rec.name}</strong>
								{rec.role}
							</span>
						</figcaption>
					</motion.figure>
				))}
			</div>
			<p className="hp-quotes__note">
				{t.note}{" "}
				<a href={`${linkedinUrl}details/recommendations/`} target="_blank" rel="noreferrer" className="hp-link">
					{t.cta} <Icon name="external" className="h-4 w-4" />
				</a>
			</p>
		</>
	);
}

/** Portrait, short story and a LinkedIn-sourced timeline. */
export function Founder({ locale, showAboutLink = true }: { locale: SiteLocale; showAboutLink?: boolean }) {
	const f = founderCopy[locale];
	const ref = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
	const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -24]);

	return (
		<div className="hp-founder" ref={ref}>
			<motion.figure className="hp-founder__photo" {...reveal()}>
				<motion.img
					src="/images/loic-moncany.webp"
					alt={f.photoAlt}
					width={960}
					height={1200}
					loading="lazy"
					decoding="async"
					style={{ y }}
				/>
				<figcaption className="hp-founder__badge">
					<span className="hp-founder__dot" aria-hidden="true" />
					{f.badge}
				</figcaption>
			</motion.figure>
			<motion.div className="hp-founder__body" {...reveal(0.08)}>
				<Kicker>{f.kicker}</Kicker>
				<h2>
					{f.titleLead} <span>{f.titleAccent}</span>
				</h2>
				{f.paragraphs.map((paragraph) => (
					<p key={paragraph}>{paragraph}</p>
				))}
				<p className="hp-founder__belief">{f.belief}</p>
				<ol className="hp-timeline">
					{f.timeline.map(([years, role, place]) => (
						<li key={place}>
							<span>{years}</span>
							<strong>{place}</strong>
							<em>{role}</em>
						</li>
					))}
				</ol>
				<div className="hp-founder__links">
					<a className="hp-btn hp-btn--ghost" href={linkedinUrl} target="_blank" rel="noreferrer">
						{f.linkedin}
						<Icon name="external" className="h-4 w-4" />
					</a>
					{showAboutLink ? (
						<a className="hp-link" href={localizedPath(locale, "/about")}>
							{f.about} <Icon name="arrowRight" className="h-4 w-4" />
						</a>
					) : null}
				</div>
			</motion.div>
		</div>
	);
}

/** Dark closing card with the orange glow. */
export function FinalCta({
	kicker,
	lead,
	accent,
	body,
	primaryLabel,
	primaryHref,
	secondary,
	note,
}: {
	kicker: string;
	lead: string;
	accent?: string;
	body?: string;
	primaryLabel: string;
	primaryHref?: string;
	secondary?: { label: string; href: string; external?: boolean };
	note?: string;
}) {
	return (
		<motion.div className="hp-final" {...reveal()}>
			<Kicker>{kicker}</Kicker>
			<h2>
				{lead} {accent ? <span>{accent}</span> : null}
			</h2>
			{body ? <p>{body}</p> : null}
			<div className="hp-hero__actions">
				<PrimaryCta label={primaryLabel} href={primaryHref} dark />
				{secondary ? (
					<a
						className="hp-btn hp-btn--ghost-dark"
						href={secondary.href}
						target={secondary.external ? "_blank" : undefined}
						rel={secondary.external ? "noreferrer" : undefined}
					>
						{secondary.label}
						<Icon name={secondary.external ? "external" : "arrowRight"} className="h-4 w-4" />
					</a>
				) : null}
			</div>
			{note ? <small>{note}</small> : null}
		</motion.div>
	);
}

/** The studio's own SaaS, shown as a large product card. */
export function OwnProduct({ locale }: { locale: SiteLocale }) {
	const p = est8Copy[locale];
	const reduce = useReducedMotion();
	return (
		<>
			<motion.header className="hp-head" {...reveal()}>
				<Kicker>{p.kicker}</Kicker>
				<h2>
					{p.titleLead} <span>{p.titleAccent}</span>
				</h2>
				<p>{p.sub}</p>
			</motion.header>
			<motion.article className="hp-card hp-product" {...reveal(0.05)} whileHover={reduce ? undefined : { y: -4 }}>
				<div className="hp-product__body">
					<p className="hp-eyebrow">{p.eyebrow}</p>
					<h3>
						{p.name} <span>· {p.tagline}</span>
					</h3>
					<p>{p.body}</p>
					<ul>
						{p.points.map((point) => (
							<li key={point}>
								<Icon name="check" className="h-4 w-4" />
								{point}
							</li>
						))}
					</ul>
					<div className="hp-product__foot">
						<span className="hp-chip">{p.price}</span>
						<a className="hp-btn hp-btn--primary" href="https://est8.app" target="_blank" rel="noreferrer">
							{p.cta}
							<Icon name="external" className="h-4 w-4" />
						</a>
					</div>
				</div>
				<figure className="hp-product__shot">
					<img src="/images/est8-app.webp" alt={p.imageAlt} width={1300} height={540} loading="lazy" decoding="async" />
				</figure>
			</motion.article>
		</>
	);
}

/** Plain-text client wordmarks, figue-style. */
export function ClientStrip({ locale }: { locale: SiteLocale }) {
	return (
		<motion.p className="hp-clients" {...reveal(0.05)}>
			<span>{clientsLabel[locale]}</span>
			{clients.map((client) =>
				client.logo ? (
					<img key={client.name} src={client.logo} alt={client.name} width={client.width} height={120} loading="lazy" decoding="async" />
				) : (
					<strong key={client.name}>{client.name}</strong>
				),
			)}
		</motion.p>
	);
}
