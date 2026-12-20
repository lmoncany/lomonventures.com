import { MotionConfig, animate, motion, type MotionValue, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import BrandMark from "./BrandMark";
import { BlurText, ClickSpark, NeonGlyphs, Particles, RotatingText, ScrollVelocity, ShinyText, SpotlightTiltCard } from "./wrapped/fx";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { siteLocales, type SiteLocale } from "../siteContent";
import { SITE_URL, routePath, workPath, wrappedPath } from "../routes";
import { awards, figures, moments, talks, thanked, wrappedCheckoutUrl, wrappedCopy } from "../wrappedContent";

const allChapters = ["wr-intro", "wr-numbers", "wr-thanks", "wr-moments", "wr-awards", "wr-stage", "wr-outro"] as const;
type ChapterId = (typeof allChapters)[number];
/** Only confirmed talks are shown; the "On stage" chapter is hidden until there is one. */
const shownTalks = talks.filter((talk) => talk.confirmed);
const chapterIds: ChapterId[] = allChapters.filter((id) => id !== "wr-stage" || shownTalks.length > 0);
const intlLocale: Record<SiteLocale, string> = { en: "en-US", fr: "fr-FR", it: "it-IT" };

/** A gold laurel wreath drawn in SVG, leaves growing in when it scrolls into view. */
const laurelLeaves = Array.from({ length: 9 }, (_, i) => {
	const angle = ((118 + i * 16.5) * Math.PI) / 180;
	const r = 74;
	return { x: 100 + r * Math.cos(angle), y: 100 + r * Math.sin(angle), rot: (angle * 180) / Math.PI + 90 + 28, size: 1 - i * 0.035 };
});

function Laurel({ stat, grand = false }: { stat: string; grand?: boolean }) {
	const id = grand ? "wr-gold-grand" : "wr-gold";
	return (
		<div className={`wr-laurel${grand ? " wr-laurel--grand" : ""}`} aria-hidden="true">
			<svg viewBox="0 0 200 200" className="wr-laurel__svg">
				<defs>
					<linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
						<stop offset="0%" stopColor="#fff1c9" />
						<stop offset="35%" stopColor="#e9b24a" />
						<stop offset="60%" stopColor="#b9781c" />
						<stop offset="100%" stopColor="#f6d27a" />
					</linearGradient>
				</defs>
				<circle cx="100" cy="100" r="56" className="wr-laurel__disc" />
				<circle cx="100" cy="100" r="56" fill="none" stroke={`url(#${id})`} strokeWidth="2" />
				{[1, -1].map((side) => (
					<g key={side} transform={side === -1 ? "translate(200 0) scale(-1 1)" : undefined}>
						<path d="M 100 182 Q 40 170 30 100" fill="none" stroke={`url(#${id})`} strokeWidth="2.4" strokeLinecap="round" />
						{laurelLeaves.map((leaf, i) => (
							<motion.ellipse
								key={i}
								cx={leaf.x}
								cy={leaf.y}
								rx={13 * leaf.size}
								ry={5.6 * leaf.size}
								fill={`url(#${id})`}
								transform={`rotate(${leaf.rot} ${leaf.x} ${leaf.y})`}
								initial={{ opacity: 0 }}
								whileInView={{ opacity: 1 }}
								viewport={{ once: true }}
								transition={{ duration: 0.35, delay: 0.25 + (8 - i) * 0.07 }}
							/>
						))}
					</g>
				))}
				<path d="M100 14 l4.2 8.6 9.5 1.4 -6.9 6.7 1.6 9.4 -8.4 -4.4 -8.4 4.4 1.6 -9.4 -6.9 -6.7 9.5 -1.4z" fill={`url(#${id})`} />
			</svg>
			<span className={`wr-laurel__stat${stat.length > 4 ? " wr-laurel__stat--long" : ""}`}>{stat}</span>
		</div>
	);
}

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
				<p className="wr-end__price">{w.ownPrice}</p>
				<a className="wr-btn wr-btn--ink" href={wrappedCheckoutUrl || waLink(w.ownMessage)}>
					{w.ownLabel} <Icon name="arrowRight" className="h-4 w-4" />
				</a>
			</SpotlightTiltCard>
		</div>
	);
}

/** Shown after a Stripe payment (Stripe redirects to /wrapped?paid=1). Read after mount so the prerendered markup is unchanged. */
function PaidBanner({ locale }: { locale: SiteLocale }) {
	const w = wrappedCopy[locale];
	const [paid, setPaid] = useState(false);
	useEffect(() => {
		setPaid(new URLSearchParams(window.location.search).get("paid") === "1");
	}, []);
	if (!paid) return null;
	return (
		<motion.div className="wr-paid" role="status" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
			<strong>{w.paidTitle}</strong>
			<span>{w.paidBody}</span>
			<button type="button" aria-label={w.close} onClick={() => setPaid(false)}>
				×
			</button>
		</motion.div>
	);
}

/** Case-study screenshots drifting behind a chapter at low opacity, with a little parallax. */
function BgShots({ images }: { images: string[] }) {
	const ref = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
	const yA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);
	const yB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 120]);
	return (
		<div ref={ref} className="wr-bgshots" aria-hidden="true">
			{images.map((src, index) => (
				<motion.img key={src} src={src} alt="" loading="lazy" decoding="async" className={`wr-bgshots__img wr-bgshots__img--${index}`} style={{ y: index % 2 ? yB : yA }} />
			))}
		</div>
	);
}

/** One moment per team: a horizontal reel driven by vertical scroll on wide screens. */
type Award = (typeof awards)[number];

/** Hero figure decoration: bars that rise when the card comes into view. */
function GrowthBars() {
	const heights = [18, 26, 22, 38, 34, 52, 64, 100];
	return (
		<span className="wr-growth" aria-hidden="true">
			{heights.map((h, i) => (
				<motion.i
					key={i}
					style={{ height: `${h}%` }}
					initial={{ scaleY: 0 }}
					whileInView={{ scaleY: 1 }}
					viewport={{ once: true, amount: 0.4 }}
					transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.2 + i * 0.07 }}
				/>
			))}
		</span>
	);
}

/** "Machines around the world" decoration: a slowly turning wireframe globe. */
function Globe() {
	return (
		<svg className="wr-globe" viewBox="0 0 200 200" aria-hidden="true">
			<circle cx="100" cy="100" r="92" />
			<ellipse cx="100" cy="100" rx="92" ry="34" />
			<ellipse cx="100" cy="100" rx="92" ry="66" />
			<g className="wr-globe__spin">
				<ellipse cx="100" cy="100" rx="30" ry="92" />
				<ellipse cx="100" cy="100" rx="62" ry="92" />
				<line x1="100" y1="8" x2="100" y2="192" />
			</g>
			<circle className="wr-globe__dot" cx="58" cy="70" r="5" />
			<circle className="wr-globe__dot" cx="136" cy="118" r="5" />
			<circle className="wr-globe__dot" cx="112" cy="54" r="4" />
		</svg>
	);
}

/** A curved, glowing line that sweeps in between two chapters. */
export function WaveDivider({ flip = false }: { flip?: boolean }) {
	const d = "M0 60 C 240 10, 420 10, 720 52 S 1200 100, 1440 40";
	const ref = useRef<HTMLDivElement>(null);
	// observed on an unclipped wrapper: a fully clipped element never reports as in view
	const inView = useInView(ref, { once: true, amount: 0.3 });
	return (
		<div ref={ref} className={`wr-wave${flip ? " wr-wave--flip" : ""}`} aria-hidden="true">
			<motion.div
				className="wr-wave__reveal"
				initial={{ clipPath: "inset(-50% 100% -50% 0%)" }}
				animate={inView ? { clipPath: "inset(-50% 0% -50% 0%)" } : undefined}
				transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
			>
				<svg viewBox="0 0 1440 110" preserveAspectRatio="none">
					<defs>
						<linearGradient id="wr-wave-grad" x1="0" x2="1" y1="0" y2="0">
							<stop offset="0" stopColor="#f05a00" stopOpacity="0" />
							<stop offset="0.25" stopColor="#ff6b1a" />
							<stop offset="0.6" stopColor="#e0306a" />
							<stop offset="1" stopColor="#7b2ff7" stopOpacity="0" />
						</linearGradient>
					</defs>
					<path className="wr-wave__glow" d={d} />
					<path className="wr-wave__line" d={d} />
				</svg>
			</motion.div>
		</div>
	);
}

function AwardCard({ award, grand = false, locale }: { award: Award; grand?: boolean; locale: SiteLocale }) {
	const w = wrappedCopy[locale];
	return (
		<SpotlightTiltCard className="wr-award__inner">
			<Laurel stat={typeof award.stat === "string" ? award.stat : award.stat[locale]} grand={grand} />
			<div className="wr-award__body">
				{!grand && award.client ? (
					<p className="wr-award__client">
						{award.client.logo ? <img src={award.client.logo} alt={award.client.name} width={award.client.width} height={120} loading="lazy" decoding="async" /> : <strong>{award.client.name}</strong>}
					</p>
				) : null}
				{grand && award.mystery ? (
					<p className="wr-award__client wr-award__client--mystery" aria-label={w.awardsMystery}>
						<img src={award.mystery.src} alt="" width={award.mystery.width} height={award.mystery.height} loading="lazy" decoding="async" />
					</p>
				) : null}
				<p className="wr-award__meta">
					<span className="wr-award__winner">
						<span aria-hidden="true">★</span> {w.awardsWinner} · 2026
					</span>
					<span className="wr-award__category">{award.category[locale]}</span>
				</p>
				<h3 className="wr-award__title">{award.title[locale]}</h3>
				<p className="wr-award__text">{award.text[locale]}</p>
			</div>
		</SpotlightTiltCard>
	);
}

const GALLERY_CARD = 330;
const GALLERY_GAP = 34;

/** One card on the curved gallery: its place on the arc follows the scroll position. */
function GalleryCard({ award, index, offset, locale }: { award: Award; index: number; offset: MotionValue<number>; locale: SiteLocale }) {
	const x = useTransform(offset, (o) => (index - o) * (GALLERY_CARD + GALLERY_GAP));
	const y = useTransform(offset, (o) => (index - o) ** 2 * 16);
	const z = useTransform(offset, (o) => -(Math.abs(index - o) ** 1.5) * 90);
	const rotateY = useTransform(offset, (o) => (o - index) * 16);
	const rotateZ = useTransform(offset, (o) => (index - o) * 2.4);
	const opacity = useTransform(offset, (o) => Math.max(0, Math.min(1, 1.25 - (Math.abs(index - o) - 1.6) * 0.5)));
	return (
		<motion.li className="wr-award wr-gallery__card" style={{ x, y, z, rotateY, rotateZ, opacity }}>
			<AwardCard award={award} locale={locale} />
		</motion.li>
	);
}

/**
 * Awards 2..n. On wide screens with motion allowed, a curved gallery that turns as the page
 * scrolls (sticky stage); otherwise, after mount or on the server, a plain grid.
 */
function AwardsGallery({ locale }: { locale: SiteLocale }) {
	const w = wrappedCopy[locale];
	const rest = awards.slice(1);
	const outer = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion();
	const [curved, setCurved] = useState(false);
	useEffect(() => {
		const query = window.matchMedia("(min-width: 900px)");
		const update = () => setCurved(query.matches && !reduce);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, [reduce]);
	// Measured by hand: the stage only gets its height after mount, which useScroll's target misses.
	const { scrollY } = useScroll();
	const span = useRef({ top: 0, length: 1 });
	useEffect(() => {
		if (!curved) return;
		const measure = () => {
			const node = outer.current;
			if (!node) return;
			span.current = { top: node.getBoundingClientRect().top + window.scrollY, length: Math.max(1, node.offsetHeight - window.innerHeight) };
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(document.body);
		window.addEventListener("resize", measure);
		return () => {
			ro.disconnect();
			window.removeEventListener("resize", measure);
		};
	}, [curved]);
	const progress = useTransform(scrollY, (y) => Math.max(0, Math.min(1, (y - span.current.top) / span.current.length)));
	const offset = useTransform(progress, [0.04, 0.94], [0, rest.length - 1], { clamp: true });
	const smooth = useSpring(offset, { stiffness: 120, damping: 24, mass: 0.4 });
	const bar = useTransform(progress, [0.04, 0.94], [0, 1], { clamp: true });
	if (!curved)
		return (
			<div className="wr-shell">
				<ul className="wr-awards__grid">
					{rest.map((award, index) => (
						<motion.li
							key={award.title.en}
							className="wr-award"
							initial={{ opacity: 0, y: 50, scale: 0.94 }}
							whileInView={{ opacity: 1, y: 0, scale: 1 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ type: "spring", stiffness: 150, damping: 18, delay: (index % 3) * 0.12 }}
						>
							<AwardCard award={award} locale={locale} />
						</motion.li>
					))}
				</ul>
			</div>
		);
	return (
		<div ref={outer} className="wr-gallery" style={{ height: `${100 + rest.length * 42}svh` }}>
			<div className="wr-gallery__stage">
				<ul className="wr-gallery__ring">
					{rest.map((award, index) => (
						<GalleryCard key={award.title.en} award={award} index={index} offset={smooth} locale={locale} />
					))}
				</ul>
				<div className="wr-gallery__foot">
					<span className="wr-gallery__bar">
						<motion.span style={{ scaleX: bar }} />
					</span>
					<span className="wr-gallery__hint">{w.awardsHint}</span>
				</div>
			</div>
		</div>
	);
}

function Moments({ locale }: { locale: SiteLocale }) {
	const w = wrappedCopy[locale];
	const outer = useRef<HTMLElement>(null);
	const track = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion();
	const [distance, setDistance] = useState(0);
	useEffect(() => {
		const measure = () => {
			const node = track.current;
			if (!node) return;
			const wide = window.matchMedia("(min-width: 900px)").matches;
			setDistance(wide && !reduce ? Math.max(0, node.scrollWidth - window.innerWidth + 80) : 0);
		};
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, [reduce]);
	const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
	const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
	return (
		<section id="wr-moments" ref={outer} className="wr-moments" style={distance ? { height: `calc(100svh + ${distance}px)` } : undefined}>
			<div className="wr-moments__sticky">
				<div className="wr-shell">
					<motion.p className="wr-kicker" {...rise()}>
						{w.milestonesLead}
					</motion.p>
					<h2 className="wr-title">
						<BlurText text={w.milestonesTitle} />
					</h2>
				</div>
				<motion.div ref={track} className="wr-moments__track" style={{ x }}>
					{moments.map((moment, index) => (
						<motion.article
							key={moment.slug}
							className="wr-moment"
							initial={{ opacity: 0, y: 50, rotate: index % 2 ? 2 : -2 }}
							whileInView={{ opacity: 1, y: 0, rotate: 0 }}
							viewport={{ once: true, amount: 0.3 }}
							transition={{ type: "spring", stiffness: 160, damping: 20, delay: Math.min(index, 3) * 0.08 }}
						>
							<SpotlightTiltCard className="wr-moment__inner">
								<img className="wr-moment__bg" src={moment.image} alt="" loading="lazy" decoding="async" aria-hidden="true" />
								<span className="wr-moment__num" aria-hidden="true">
									{String(index + 1).padStart(2, "0")}
								</span>
								<span className="wr-moment__logo">
									{moment.logo ? <img src={moment.logo} alt={moment.name} width={moment.width} height={120} loading="lazy" decoding="async" /> : <strong>{moment.name}</strong>}
								</span>
								<p className="wr-moment__text">{moment.text[locale]}</p>
								<a className="wr-moment__link" href={workPath(locale, moment.slug)}>
									<span className="sr-only">{moment.name}: </span>
									{w.momentLink} <Icon name="arrowRight" className="h-4 w-4" />
								</a>
							</SpotlightTiltCard>
						</motion.article>
					))}
				</motion.div>
			</div>
		</section>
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
	// Placeholder tiles render only in a preview build (VITE_WRAPPED_PREVIEW=1), never on the live site.
	const shownFigures = figures.filter((figure) => figure.confirmed || import.meta.env.VITE_WRAPPED_PREVIEW === "1");

	return (
		<MotionConfig reducedMotion="user">
			<ClickSpark>
			<main className="wr">
				<ScrollProgress />
				<TopBar locale={locale} close={w.close} />
				<PaidBanner locale={locale} />
				<ChapterRail labels={w.chapters} />

				{/* 01 Intro */}
				<section id="wr-intro" className="wr-chapter wr-intro" aria-labelledby="wr-title">
					<div className="wr-aurora" aria-hidden="true">
						<span />
						<span />
						<span />
					</div>
					<NeonGlyphs />
					<Particles count={50} />
					<BgShots images={["/images/afocal-home.webp", "/images/hans-lucas-app.webp", "/images/odyssey-home.webp", "/images/a-meego-screenshot.webp"]} />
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
						<a className="wr-scroll" href="#wr-numbers">
							<span>{w.scroll}</span>
							<Icon name="arrowRight" className="h-4 w-4 wr-scroll__icon" />
						</a>
					</div>
				</section>

				<ScrollVelocity rows={[w.tickerA, marquee.join(" ✦ ") + " ✦ "]} />

				{/* 02 Numbers: no client named */}
				<section id="wr-numbers" className="wr-chapter wr-numbers">
					<BgShots images={["/images/dataflow-home.webp", "/images/mixologiq-screenshot.webp", "/images/est8-app.webp"]} />
					<div className="wr-shell">
						<motion.p className="wr-kicker" {...rise()}>
							{w.numbersLead}
						</motion.p>
						<h2 className="wr-title">
							<BlurText text={w.numbersTitle} />
						</h2>
						<div className="wr-figures">
							{shownFigures.map((figure, index) => (
								<motion.div
									key={figure.label.en}
									className={`wr-figure wr-figure--n${index}${index === 0 ? " wr-figure--hero" : ""}${index === 1 ? " wr-figure--accent" : ""}${figure.confirmed ? "" : " wr-figure--placeholder"}`}
									initial={{ opacity: 0, y: 40, scale: 0.94 }}
									whileInView={{ opacity: 1, y: 0, scale: 1 }}
									viewport={{ once: true, amount: 0.35 }}
									transition={{ type: "spring", stiffness: 180, damping: 20, delay: (index % 3) * 0.08 }}
								>
									<SpotlightTiltCard className="wr-figure__inner">
										<span className="wr-figure__tag" aria-hidden="true">
											{String(index + 1).padStart(2, "0")}
											<i>/{String(shownFigures.length).padStart(2, "0")}</i>
										</span>
										{index === 0 ? <GrowthBars /> : null}
										{index === 1 ? <Globe /> : null}
										<p className={`wr-figure__value${index === 0 ? " wr-giant--flow" : ""}`}>
											{figure.display?.[locale] ?? (
												<>
													{figure.prefix}
													<CountUp value={figure.value} locale={locale} duration={index === 0 ? 2 : 1.4} />
													{figure.suffix}
												</>
											)}
										</p>
										<p className="wr-figure__label">{figure.label[locale]}</p>
									</SpotlightTiltCard>
								</motion.div>
							))}
						</div>
					</div>
				</section>

				<WaveDivider />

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
						<h2 className="wr-title wr-title--center wr-title--line">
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

				<WaveDivider flip />

				{/* 04 One moment per team */}
				<Moments locale={locale} />

				<WaveDivider />

				{/* 05 Awards: our own, each from a confirmed fact */}
				<section id="wr-awards" className="wr-chapter wr-awards">
					<div className="wr-aurora wr-aurora--soft" aria-hidden="true">
						<span />
						<span />
						<span />
					</div>
					<div className="wr-shell wr-center">
						<motion.p className="wr-kicker" {...rise()}>
							{w.awardsLead}
						</motion.p>
						<h2 className="wr-title wr-title--center">
							<BlurText text={w.awardsTitle} />
						</h2>
						<motion.div className="wr-award wr-award--grand" initial={{ opacity: 0, y: 50, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", stiffness: 150, damping: 18 }}>
							<AwardCard award={awards[0]} grand locale={locale} />
						</motion.div>
					</div>
					<AwardsGallery locale={locale} />
				</section>

				<WaveDivider flip />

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
								<motion.li key={talk.title.en} className={`wr-talk${talk.image ? " wr-talk--image" : ""}`} {...rise(0.1 * index)}>
									{talk.image ? (
										<img className="wr-talk__image" src={talk.image.src} alt={talk.image.alt[locale]} width={talk.image.width} height={talk.image.height} loading="lazy" decoding="async" />
									) : null}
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
					<BgShots images={["/images/listingvid-home.webp", "/images/afocal-catalog.webp"]} />
					<div className="wr-shell wr-center">
						<motion.p className="wr-kicker" {...rise()}>
							{w.outroKicker}
						</motion.p>
						<h2 className="wr-outro__title">
							<span className="wr-outro__line"><BlurText text={w.outroTitle} stagger={0.1} /></span> <em><BlurText text={w.outroAccent} delay={0.35} stagger={0.1} /></em>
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
