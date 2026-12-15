import { motion, useReducedMotion } from "framer-motion";
import Icon from "./Icon";
import { Avatar, FinalCta, HeroGlow, Kicker, PrimaryCta } from "./Sections";
import { reveal } from "./sectionUtils";
import { homepageCopy, type SiteLocale } from "../siteContent";
import { quoted, recommendations } from "../proofContent";
import { caseStudies, findCase, moreWork, workCopy, type CaseSlug, type CaseStudy } from "../workContent";
import { workPath, wrappedPath } from "../routes";
import { wrappedCopy } from "../wrappedContent";

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Card linking to a case study; used on the Work index and the homepage. */
export function CaseCard({ study, locale, index = 0 }: { study: CaseStudy; locale: SiteLocale; index?: number }) {
	const reduce = useReducedMotion();
	const c = study.copy[locale];
	return (
		<motion.article className="hp-card hp-work__card hp-case-card" {...reveal((index % 2) * 0.08)} whileHover={reduce ? undefined : { y: -4 }}>
			<figure>
				<img
					src={study.cover.src}
					alt={study.cover.alt[locale]}
					width={study.cover.width}
					height={study.cover.height}
					loading="lazy"
					decoding="async"
				/>
			</figure>
			{study.logo ? (
				<img className="hp-case-card__logo" src={study.logo.src} alt={study.name} width={study.logo.width} height={120} loading="lazy" decoding="async" />
			) : null}
			<p className="hp-eyebrow">
				{study.name} · {c.sector}
			</p>
			<h3>{c.title}</h3>
			<p>{c.summary}</p>
			{c.metrics[0] ? (
				<p className="hp-case-card__metric">
					<strong>{c.metrics[0][0]}</strong> {c.metrics[0][1]}
				</p>
			) : null}
			<a href={workPath(locale, study.slug)} className="hp-link hp-case-card__link">
				{workCopy[locale].read} <Icon name="arrowRight" className="h-4 w-4" />
			</a>
		</motion.article>
	);
}

export function CaseGrid({ locale, only }: { locale: SiteLocale; only?: CaseSlug[] }) {
	const list = only ? only.map((slug) => findCase(slug)).filter((item): item is CaseStudy => Boolean(item)) : caseStudies;
	return (
		<div className="hp-work">
			{list.map((study, index) => (
				<CaseCard key={study.slug} study={study} locale={locale} index={index} />
			))}
		</div>
	);
}

function WorkCta({ locale }: { locale: SiteLocale }) {
	const w = workCopy[locale];
	return (
		<section className="hp-section">
			<div className="hp-shell">
				<FinalCta kicker={w.nav} lead={w.ctaLead} accent={w.ctaAccent} body={w.ctaBody} primaryLabel={homepageCopy[locale].formSubmit} />
			</div>
		</section>
	);
}

export function WorkIndex({ locale }: { locale: SiteLocale }) {
	const w = workCopy[locale];
	return (
		<main className="hp">
			<section className="hp-hero hp-hero--page">
				<HeroGlow />
				<div className="hp-shell">
					<motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
						<Kicker>{w.kicker}</Kicker>
						<h1 className="hp-hero__title hp-hero__title--page">
							{w.title} <span className="hp-hero__accent">{w.titleAccent}</span>
						</h1>
						<p className="hp-hero__sub">{w.intro}</p>
						<div className="hp-hero__actions">
							<a className="hp-btn hp-btn--ghost" href={wrappedPath(locale)}>
								{wrappedCopy[locale].nav} <Icon name="arrowRight" className="h-4 w-4" />
							</a>
						</div>
					</motion.div>
					<dl className="hp-stats">
						{w.stats.map(([value, label], index) => (
							<motion.div key={label} {...reveal(0.1 + index * 0.06)}>
								<dt>{value}</dt>
								<dd>{label}</dd>
							</motion.div>
						))}
					</dl>
				</div>
			</section>

			<section className="hp-section hp-section--soft">
				<div className="hp-shell">
					<CaseGrid locale={locale} />
				</div>
			</section>

			<section className="hp-section">
				<div className="hp-shell">
					<motion.header className="hp-head" {...reveal()}>
						<h2>
							{w.moreTitle} <span>{w.moreSub}</span>
						</h2>
					</motion.header>
					<ul className="hp-more">
						{moreWork.map((item, index) => (
							<motion.li className="hp-card" key={item.name} {...reveal((index % 3) * 0.06)}>
								<h3>{item.name}</h3>
								<p>{item.text[locale]}</p>
							</motion.li>
						))}
					</ul>
				</div>
			</section>

			<WorkCta locale={locale} />
		</main>
	);
}

export function CaseStudyPage({ locale, slug }: { locale: SiteLocale; slug: CaseSlug }) {
	const study = findCase(slug) ?? caseStudies[0];
	const w = workCopy[locale];
	const c = study.copy[locale];
	const quote = study.quoteFrom ? recommendations.find((rec) => rec.name === study.quoteFrom) : undefined;
	const position = caseStudies.indexOf(study);
	const next = caseStudies[(position + 1) % caseStudies.length];

	return (
		<main className="hp">
			<section className="hp-hero hp-hero--page hp-hero--case">
				<HeroGlow />
				<div className="hp-shell">
					<motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
						<a className="hp-back" href={workPath(locale)}>
							<Icon name="arrowRight" className="h-3.5 w-3.5" /> {w.back}
						</a>
						{study.logo ? (
							<img className="hp-case-logo" src={study.logo.src} alt={study.name} width={study.logo.width} height={120} decoding="async" />
						) : null}
						<Kicker>
							{study.name} · {c.sector}
						</Kicker>
						<h1 className="hp-hero__title hp-hero__title--page">{c.title}</h1>
						<p className="hp-hero__sub">{c.summary}</p>
						<div className="hp-hero__actions">
							<PrimaryCta label={homepageCopy[locale].formSubmit} />
							{study.url ? (
								<a className="hp-btn hp-btn--ghost" href={study.url} target="_blank" rel="noreferrer">
									{host(study.url)} <Icon name="external" className="h-4 w-4" />
								</a>
							) : null}
						</div>
					</motion.div>
					<motion.figure className="hp-case-cover" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
						<img src={study.cover.src} alt={study.cover.alt[locale]} width={study.cover.width} height={study.cover.height} decoding="async" />
					</motion.figure>
					<dl className="hp-stats hp-stats--case">
						{c.metrics.map(([value, label], index) => (
							<motion.div key={label} {...reveal(0.1 + index * 0.06)}>
								<dt>{value}</dt>
								<dd>{label}</dd>
							</motion.div>
						))}
					</dl>
				</div>
			</section>

			<section className="hp-section hp-section--soft">
				<div className="hp-shell hp-case">
					<aside className="hp-case__meta">
						<dl>
							<div>
								<dt>{w.stack}</dt>
								<dd className="hp-case__chips">
									{study.stack.map((item) => (
										<span className="hp-chip" key={item}>
											{item}
										</span>
									))}
								</dd>
							</div>
							<div>
								<dt>2026</dt>
								<dd>{study.period}</dd>
							</div>
						</dl>
					</aside>
					<div className="hp-case__body">
						<motion.section {...reveal()}>
							<Kicker>{w.challenge}</Kicker>
							<p className="hp-case__lede">{c.challenge}</p>
						</motion.section>
						<motion.section {...reveal()}>
							<Kicker>{w.built}</Kicker>
							<ol className="hp-case__built">
								{c.built.map(([title, body], index) => (
									<li className="hp-card" key={title}>
										<span className="hp-steps__num">0{index + 1}</span>
										<h3>{title}</h3>
										<p>{body}</p>
									</li>
								))}
							</ol>
						</motion.section>
						{study.gallery?.map((image) => (
							<motion.figure className="hp-case-cover hp-case-cover--inline" key={image.src} {...reveal()}>
								<img src={image.src} alt={image.alt[locale]} width={image.width} height={image.height} loading="lazy" decoding="async" />
							</motion.figure>
						))}
						<motion.section {...reveal()}>
							<Kicker>{w.outcome}</Kicker>
							<p className="hp-case__lede">{c.outcome}</p>
						</motion.section>
						{quote ? (
							<motion.figure className="hp-quote hp-quote--case" {...reveal()}>
								<blockquote lang={quote.lang}>{quoted(quote)}</blockquote>
								<figcaption>
									<Avatar rec={quote} />
									<span>
										<strong>{quote.name}</strong>
										{quote.role}
									</span>
								</figcaption>
							</motion.figure>
						) : null}
					</div>
				</div>
			</section>

			<section className="hp-section hp-section--tight">
				<div className="hp-shell hp-case-next">
					<a className="hp-link" href={workPath(locale)}>
						{w.back}
					</a>
					<a className="hp-case-next__link" href={workPath(locale, next.slug)}>
						<small>{w.next}</small>
						<span>
							{next.name} <Icon name="arrowRight" className="h-5 w-5" />
						</span>
					</a>
				</div>
			</section>

			<WorkCta locale={locale} />
		</main>
	);
}
