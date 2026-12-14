import { MotionConfig, animate, motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import BrandMark from "./BrandMark";
import { BlurText, ClickSpark, DecryptedText, Particles, RotatingText, ScrollScene, ScrollVelocity, ShinyText, SpotlightTiltCard } from "./wrapped/fx";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { siteLocales, type SiteLocale } from "../siteContent";
import { SITE_URL, routePath, workPath, wrappedPath } from "../routes";
import { talks, thanked, wrappedCopy, wrappedFigures } from "../wrappedContent";

const allChapters = ["wr-intro", "wr-commits", "wr-thanks", "wr-records", "wr-milestones", "wr-stage", "wr-outro"] as const;
type ChapterId = (typeof allChapters)[number];
/** Only confirmed talks are shown; the "On stage" chapter is hidden until there is one. */
const shownTalks = talks.filter((talk) => talk.confirmed);
const chapterIds: ChapterId[] = allChapters.filter((id) => id !== "wr-stage" || shownTalks.length > 0);
const intlLocale: Record<SiteLocale, string> = { en: "en-US", fr: "fr-FR", it: "it-IT" };

const rise = (delay = 0) =>
	({
		initial: { opacity: 0, y: 28 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, amount: 0.3 },
		transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
	}) as const;

/**
 * A number that counts up the first time it scrolls into view. The prerendered
 * markup and reduced-motion users get the final value straight away.
 */
function CountUp({ value, locale, duration = 1.8 }: { value: number; locale: SiteLocale; duration?: number }) {
	const ref = useRef<HTMLSpanElement>(null);
	const inView = useInView(ref, { once: true, amount: 0.6 });
	const reduce = useReducedMotion();
	const format = (n: number) => new Intl.NumberFormat(intlLocale[locale]).format(Math.round(n));

	useEffect(() => {
		const node = ref.current;
		if (!node || !inView || reduce) return;
		const controls = animate(0, value, {
			duration,
			ease: [0.16, 1, 0.3, 1],
			onUpdate: (latest) => {
				node.textContent = format(latest);
			},
		});
		return () => controls.stop();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [inView, reduce, value, duration]);

	return (
		<span ref={ref} className="wr-num">
			{format(value)}
		</span>
	);
}

/** Dots on the right edge: where you are in the story, and a jump to each chapter. */
function ChapterRail({ labels }: { labels: string[] }) {
	const [active, setActive] = useState(0);
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) setActive(chapterIds.indexOf(entry.target.id as ChapterId));
				}
			},
			{ rootMargin: "-45% 0px -45% 0px" },
		);
		chapterIds.forEach((id) => {
			const node = document.getElementById(id);
			if (node) observer.observe(node);
		});
		return () => observer.disconnect();
	}, []);

	return (
		<nav className="wr-rail" aria-label="Chapters">
			<ol>
				{chapterIds.map((id, index) => (
					<li key={id}>
						<a href={`#${id}`} aria-current={active === index ? "step" : undefined}>
							<span className="wr-rail__label">{labels[allChapters.indexOf(id)]}</span>
							<span className="wr-rail__dot" aria-hidden="true" />
						</a>
					</li>
				))}
			</ol>
		</nav>
	);
}

const waNumber = "33658928752";
const waLink = (text: string) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

/** End of the story: share it, reply to Loïc, or ask for your own Wrapped. */
function EndCards({ locale }: { locale: SiteLocale }) {
	const w = wrappedCopy[locale];
	const [copied, setCopied] = useState(false);
	const url = `${SITE_URL}${wrappedPath(locale)}`;
	const share = async () => {
		if (navigator.share) {
			try {
				await navigator.share({ title: w.seoTitle, url });
				return;
			} catch {
				/* cancelled: fall back to copying */
			}
		}
		await navigator.clipboard?.writeText(url);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2400);
	};
	return (
		<div className="wr-end">
			<SpotlightTiltCard className="wr-end__card">
				<p className="wr-end__title">{w.shareTitle}</p>
				<div className="wr-end__row">
					<button type="button" className="wr-btn wr-btn--accent" onClick={share}>
						{w.shareLabel}
					</button>
					<a className="wr-btn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">
						LinkedIn
					</a>
					<button
						type="button"
						className="wr-btn"
						onClick={async () => {
							await navigator.clipboard?.writeText(url);
							setCopied(true);
							window.setTimeout(() => setCopied(false), 2400);
						}}
					>
						{copied ? w.copiedLabel : w.copyLabel}
					</button>
				</div>
				<p className="sr-only" aria-live="polite">
					{copied ? w.copiedLabel : ""}
				</p>
			</SpotlightTiltCard>
			<SpotlightTiltCard className="wr-end__card">
				<p className="wr-end__title">{w.replyTitle}</p>
				<div className="wr-end__row">
					<a className="wr-btn wr-btn--accent" href={waLink(w.replyMessage)} target="_blank" rel="noreferrer">
						WhatsApp
					</a>
					<a className="wr-btn" href={`mailto:hello@lomonventures.com?subject=${encodeURIComponent("2026 Wrapped")}&body=${encodeURIComponent(w.replyMessage)}`}>
						Email
					</a>
				</div>
			</SpotlightTiltCard>
			<SpotlightTiltCard className="wr-end__card wr-end__card--hot">
				<p className="wr-end__title">{w.ownTitle}</p>
				<p className="wr-end__body">{w.ownBody}</p>
				<a className="wr-btn wr-btn--ink" href={waLink(w.ownMessage)} target="_blank" rel="noreferrer">
					{w.ownLabel} <Icon name="arrowRight" className="h-4 w-4" />
				</a>
			</SpotlightTiltCard>
		</div>
	);
}

/** The page runs without the site header: a brand link home, languages and a close button. */
function TopBar({ locale, close }: { locale: SiteLocale; close: string }) {
	return (
		<div className="wr-topbar">
			<a className="wr-topbar__brand" href={routePath(locale)}>
				<BrandMark className="h-7 w-7" />
				<span>Lomon Ventures</span>
			</a>
			<div className="wr-topbar__right">
				<nav className="wr-topbar__langs" aria-label="Language">
					{siteLocales.map((item) => (
						<a key={item} href={wrappedPath(item)} hrefLang={item} lang={item} aria-current={item === locale ? "page" : undefined}>
							{item.toUpperCase()}
						</a>
					))}
				</nav>
				<a className="wr-topbar__close" href={routePath(locale)} aria-label={close} title={close}>
					<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
						<path d="M6 6l12 12M18 6 6 18" />
					</svg>
				</a>
			</div>
		</div>
	);
}

function ScrollProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
	return <motion.div className="wr-progress" style={{ scaleX }} aria-hidden="true" />;
}

export default function WrappedPage({ locale }: { locale: SiteLocale }) {
	const w = wrappedCopy[locale];
	const marquee = thanked.map((p) => p.name);

	return (
		<MotionConfig reducedMotion="user">
			<ClickSpark>
			<main className="wr">
				<ScrollProgress />
				<TopBar locale={locale} close={w.close} />
				<ChapterRail labels={w.chapters} />

				{/* 01 Intro */}
				<section id="wr-intro" className="wr-chapter wr-intro" aria-labelledby="wr-title">
					<div className="wr-aurora" aria-hidden="true">
						<span />
						<span />
						<span />
					</div>
					<Particles />
					<div className="wr-shell">
						<motion.p className="wr-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
							<ShinyText>{w.kicker}</ShinyText>
						</motion.p>
						<h1 id="wr-title" className="wr-intro__title">
							<motion.span
								className="wr-intro__year"
								aria-hidden="true"
								initial={{ opacity: 0, scale: 0.92 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
							>
								2026
							</motion.span>
							<motion.span className="wr-intro__line" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}>
								<span className="sr-only">2026 Wrapped. </span>
								{w.title} <em><RotatingText words={w.titleWords} /></em>
							</motion.span>
						</h1>
						<BlurText as="p" className="wr-lede" text={w.intro} delay={0.5} stagger={0.03} />
						<a className="wr-scroll" href="#wr-commits">
							<span>{w.scroll}</span>
							<Icon name="arrowRight" className="h-4 w-4 wr-scroll__icon" />
						</a>
					</div>
				</section>

				<ScrollVelocity rows={[w.tickerA, marquee.join(" ✦ ") + " ✦ "]} />

				{/* 02 Commits */}
				<section id="wr-commits" className="wr-chapter wr-commits">
					<Particles count={60} />
					<ScrollScene className="wr-shell wr-center">
						<motion.p className="wr-kicker" {...rise()}>
							{w.commitsLead}
						</motion.p>
						<motion.p className="wr-giant wr-giant--flow" {...rise(0.1)}>
							<CountUp value={wrappedFigures.commits} locale={locale} />
						</motion.p>
						<h2 className="wr-giant__label">
							<BlurText text={w.commitsLabel} delay={0.3} />
						</h2>
						<motion.p className="wr-note" {...rise(0.3)}>
							{w.commitsNote}
						</motion.p>
					</ScrollScene>
					<div className="wr-ring" aria-hidden="true" />
				</section>

				{/* 03 Thank you */}
				<section id="wr-thanks" className="wr-chapter wr-thanks">
					<div className="wr-aurora wr-aurora--soft" aria-hidden="true">
						<span />
						<span />
						<span />
					</div>
					<div className="wr-shell wr-center">
						<p className="wr-thanks__word" aria-hidden="true">
							<ShinyText>{w.thanksLead}</ShinyText>
						</p>
						<h2 className="wr-title wr-title--center">
							<span className="sr-only">{w.thanksLead}. </span>
							<BlurText text={w.thanksTitle} />
						</h2>
						<ul className="wr-logos">
							{thanked.map((client, index) => (
								<motion.li
									key={client.name}
									initial={{ opacity: 0, y: 30, scale: 0.85 }}
									whileInView={{ opacity: 1, y: 0, scale: 1 }}
									viewport={{ once: true, amount: 0.4 }}
									transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.1 + index * 0.08 }}
								>
									{(() => {
										const inner = client.logo ? (
											<img src={client.logo} alt={client.name} width={client.width} height={120} loading="lazy" decoding="async" />
										) : (
											<span className="wr-logos__word">{client.name}</span>
										);
										const style = { animationDelay: `${index * -0.7}s` };
										if (client.slug)
											return (
												<a className="wr-logos__tile" href={workPath(locale, client.slug)} style={style}>
													{inner}
												</a>
											);
										if (client.url)
											return (
												<a className="wr-logos__tile" href={client.url} target="_blank" rel="noreferrer" style={style}>
													{inner}
												</a>
											);
										return (
											<span className="wr-logos__tile" style={style}>
												{inner}
											</span>
										);
									})()}
								</motion.li>
							))}
						</ul>
						<motion.p className="wr-lede" {...rise(0.2)}>
							{w.thanksBody}
						</motion.p>
						<p className="wr-thanks__wish">
							<BlurText text={w.thanksWish} delay={0.2} stagger={0.09} />
						</p>
					</div>
				</section>

				{/* 04 Biggest import */}
				<section id="wr-records" className="wr-chapter wr-records">
					<ScrollScene className="wr-shell wr-center">
						<motion.p className="wr-kicker wr-kicker--ink" {...rise()}>
							{w.recordsLead}
						</motion.p>
						<motion.p className="wr-giant wr-giant--ink" {...rise(0.1)}>
							<CountUp value={wrappedFigures.afocalRecords} locale={locale} duration={2.2} />
						</motion.p>
						<h2 className="wr-giant__label wr-giant__label--ink">
							<BlurText text={w.recordsLabel} delay={0.3} stagger={0.05} />
						</h2>
						<motion.p className="wr-note wr-note--ink" {...rise(0.3)}>
							{w.recordsNote}
						</motion.p>
						<motion.a className="wr-pill wr-pill--ink" href={workPath(locale, "afocal")} {...rise(0.4)}>
							AFOCAL <Icon name="arrowRight" className="h-4 w-4" />
						</motion.a>
					</ScrollScene>
				</section>

				{/* 05 Milestones */}
				<section id="wr-milestones" className="wr-chapter wr-milestones">
					<div className="wr-shell">
						<motion.p className="wr-kicker" {...rise()}>
							{w.milestonesLead}
						</motion.p>
						<h2 className="wr-title">
							<BlurText text={w.milestonesTitle} />
						</h2>
						<ul className="wr-cards">
							{w.milestones.map((item, index) => (
								<motion.li key={item.value} className="wr-card" {...rise(0.08 * index)}>
									<SpotlightTiltCard className="wr-card__inner">
										<a href={workPath(locale, item.slug)}>
											<span className="wr-card__project">{item.project}</span>
											<strong>
												<DecryptedText text={item.value} />
											</strong>
											<span className="wr-card__label">{item.label}</span>
											<Icon name="arrowRight" className="h-5 w-5 wr-card__arrow" />
										</a>
									</SpotlightTiltCard>
								</motion.li>
							))}
						</ul>
					</div>
				</section>

				{/* 06 On stage */}
				{shownTalks.length > 0 ? (
				<section id="wr-stage" className="wr-chapter wr-stage">
					<div className="wr-shell">
						<motion.p className="wr-kicker" {...rise()}>
							{w.stageLead}
						</motion.p>
						<motion.h2 className="wr-title" {...rise(0.08)}>
							{w.stageTitle}
						</motion.h2>
						<ul className="wr-talks">
							{shownTalks.map((talk, index) => (
								<motion.li key={talk.title.en} className="wr-talk" {...rise(0.1 * index)}>
									<span className="wr-talk__badge">
										<span className="wr-talk__live" aria-hidden="true" />
										{talk.format[locale]}
									</span>
									<h3 lang={talk.titleLang}>
										{talk.url ? (
											<a href={talk.url} target="_blank" rel="noreferrer">
												{talk.title[locale]}
											</a>
										) : (
											talk.title[locale]
										)}
									</h3>
									<p className="wr-talk__meta">
										{talk.host} · {talk.date[locale]}
									</p>
									{talk.with ? <p>{talk.with[locale]}</p> : null}
									<div className="wr-talk__wave" aria-hidden="true">
										{Array.from({ length: 28 }, (_, i) => (
											<span key={i} style={{ animationDelay: `${(i % 7) * -0.18}s`, height: `${30 + ((i * 37) % 70)}%` }} />
										))}
									</div>
								</motion.li>
							))}
						</ul>
					</div>
				</section>
				) : null}

				<ScrollVelocity rows={[w.tickerB]} />

				{/* 07 Outro */}
				<section id="wr-outro" className="wr-chapter wr-outro">
					<div className="wr-aurora wr-aurora--soft" aria-hidden="true">
						<span />
						<span />
						<span />
					</div>
					<Particles count={70} />
					<div className="wr-shell wr-center">
						<motion.p className="wr-kicker" {...rise()}>
							{w.outroKicker}
						</motion.p>
						<h2 className="wr-outro__title">
							<BlurText text={w.outroTitle} stagger={0.1} /> <em><BlurText text={w.outroAccent} delay={0.35} stagger={0.1} /></em>
						</h2>
						<motion.figure className="wr-founder" {...rise(0.16)}>
							<span className="wr-founder__ring" aria-hidden="true" />
							<img src="/images/loic-moncany.webp" alt="Loïc Moncany" width={480} height={480} loading="lazy" decoding="async" />
							<figcaption>
								<strong>Loïc Moncany</strong>
								<span>{w.signRole}</span>
							</figcaption>
						</motion.figure>
						<motion.p className="wr-lede" {...rise(0.2)}>
							{w.outroBody}
						</motion.p>
						<motion.dl className="wr-stats" {...rise(0.22)}>
							{w.outroStats.map(([value, label], index) => (
								<motion.div
									key={label}
									initial={{ opacity: 0, scale: 0.6 }}
									whileInView={{ opacity: 1, scale: 1 }}
									viewport={{ once: true, amount: 0.6 }}
									transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.3 + index * 0.1 }}
								>
									<dt>{value}</dt>
									<dd>{label}</dd>
								</motion.div>
							))}
						</motion.dl>
						<EndCards locale={locale} />
						<a className="wr-pill wr-pill--quiet" href={workPath(locale)}>
							{w.seeWork} <Icon name="arrowRight" className="h-4 w-4" />
						</a>
					</div>
				</section>
			</main>
			</ClickSpark>
		</MotionConfig>
	);
}
