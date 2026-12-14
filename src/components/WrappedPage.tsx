import { MotionConfig, animate, motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { PrimaryCta } from "./Sections";
import { homepageCopy, type SiteLocale } from "../siteContent";
import { workPath } from "../routes";
import { talks, topProjects, wrappedCopy, wrappedFigures } from "../wrappedContent";

const allChapters = ["wr-intro", "wr-commits", "wr-top", "wr-records", "wr-milestones", "wr-stage", "wr-outro"] as const;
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

function ScrollProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
	return <motion.div className="wr-progress" style={{ scaleX }} aria-hidden="true" />;
}

export default function WrappedPage({ locale }: { locale: SiteLocale }) {
	const w = wrappedCopy[locale];
	const max = topProjects[0].commits;
	const fmt = (n: number) => new Intl.NumberFormat(intlLocale[locale]).format(n);
	const marquee = topProjects.map((p) => p.name);

	return (
		<MotionConfig reducedMotion="user">
			<main className="wr">
				<ScrollProgress />
				<ChapterRail labels={w.chapters} />

				{/* 01 Intro */}
				<section id="wr-intro" className="wr-chapter wr-intro" aria-labelledby="wr-title">
					<div className="wr-aurora" aria-hidden="true">
						<span />
						<span />
						<span />
					</div>
					<div className="wr-shell">
						<motion.p className="wr-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
							{w.kicker}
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
								{w.title} <em>{w.titleAccent}</em>
							</motion.span>
						</h1>
						<motion.p className="wr-lede" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}>
							{w.intro}
						</motion.p>
						<a className="wr-scroll" href="#wr-commits">
							<span>{w.scroll}</span>
							<Icon name="arrowRight" className="h-4 w-4 wr-scroll__icon" />
						</a>
					</div>
					<div className="wr-marquee" aria-hidden="true">
						<div className="wr-marquee__track">
							{[...marquee, ...marquee].map((name, index) => (
								<span key={`${name}-${index}`}>
									{name} <i>✦</i>
								</span>
							))}
						</div>
					</div>
				</section>

				{/* 02 Commits */}
				<section id="wr-commits" className="wr-chapter wr-commits">
					<div className="wr-shell wr-center">
						<motion.p className="wr-kicker" {...rise()}>
							{w.commitsLead}
						</motion.p>
						<motion.p className="wr-giant" {...rise(0.1)}>
							<CountUp value={wrappedFigures.commits} locale={locale} />
						</motion.p>
						<motion.h2 className="wr-giant__label" {...rise(0.2)}>
							{w.commitsLabel}
						</motion.h2>
						<motion.p className="wr-note" {...rise(0.3)}>
							{w.commitsNote(fmt(wrappedFigures.repos))}
						</motion.p>
					</div>
					<div className="wr-ring" aria-hidden="true" />
				</section>

				{/* 03 Top projects */}
				<section id="wr-top" className="wr-chapter wr-top">
					<div className="wr-shell">
						<motion.p className="wr-kicker" {...rise()}>
							{w.topLead}
						</motion.p>
						<motion.h2 className="wr-title" {...rise(0.08)}>
							{w.topTitle}
						</motion.h2>
						<ol className="wr-chart">
							{topProjects.map((project, index) => (
								<motion.li key={project.slug} {...rise(0.05 * index)}>
									<span className="wr-chart__rank">{String(index + 1).padStart(2, "0")}</span>
									<a className="wr-chart__name" href={workPath(locale, project.slug)}>
										{project.name}
									</a>
									<span className="wr-chart__track" aria-hidden="true">
										<motion.span
											className="wr-chart__bar"
											initial={{ scaleX: 0 }}
											whileInView={{ scaleX: project.commits / max }}
											viewport={{ once: true, amount: 0.6 }}
											transition={{ duration: 1.1, delay: 0.15 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
										/>
									</span>
									<span className="wr-chart__value">
										<CountUp value={project.commits} locale={locale} duration={1.2} /> <small>{w.topUnit}</small>
									</span>
								</motion.li>
							))}
						</ol>
						<p className="wr-note wr-note--left">{w.topNote}</p>
					</div>
				</section>

				{/* 04 Biggest import */}
				<section id="wr-records" className="wr-chapter wr-records">
					<div className="wr-shell wr-center">
						<motion.p className="wr-kicker wr-kicker--ink" {...rise()}>
							{w.recordsLead}
						</motion.p>
						<motion.p className="wr-giant wr-giant--ink" {...rise(0.1)}>
							<CountUp value={wrappedFigures.afocalRecords} locale={locale} duration={2.2} />
						</motion.p>
						<motion.h2 className="wr-giant__label wr-giant__label--ink" {...rise(0.2)}>
							{w.recordsLabel}
						</motion.h2>
						<motion.p className="wr-note wr-note--ink" {...rise(0.3)}>
							{w.recordsNote}
						</motion.p>
						<motion.a className="wr-pill wr-pill--ink" href={workPath(locale, "afocal")} {...rise(0.4)}>
							AFOCAL <Icon name="arrowRight" className="h-4 w-4" />
						</motion.a>
					</div>
				</section>

				{/* 05 Milestones */}
				<section id="wr-milestones" className="wr-chapter wr-milestones">
					<div className="wr-shell">
						<motion.p className="wr-kicker" {...rise()}>
							{w.milestonesLead}
						</motion.p>
						<motion.h2 className="wr-title" {...rise(0.08)}>
							{w.milestonesTitle}
						</motion.h2>
						<ul className="wr-cards">
							{w.milestones.map((item, index) => (
								<motion.li key={item.value} className="wr-card" {...rise(0.08 * index)}>
									<a href={workPath(locale, item.slug)}>
										<span className="wr-card__project">{item.project}</span>
										<strong>{item.value}</strong>
										<span className="wr-card__label">{item.label}</span>
										<Icon name="arrowRight" className="h-5 w-5 wr-card__arrow" />
									</a>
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
									<h3>{talk.url ? <a href={talk.url}>{talk.title[locale]}</a> : talk.title[locale]}</h3>
									<p>
										{talk.host} · {talk.date[locale]}
									</p>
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

				{/* 07 Outro */}
				<section id="wr-outro" className="wr-chapter wr-outro">
					<div className="wr-aurora wr-aurora--soft" aria-hidden="true">
						<span />
						<span />
						<span />
					</div>
					<div className="wr-shell wr-center">
						<motion.p className="wr-kicker" {...rise()}>
							{w.outroKicker}
						</motion.p>
						<motion.h2 className="wr-outro__title" {...rise(0.08)}>
							{w.outroTitle} <em>{w.outroAccent}</em>
						</motion.h2>
						<motion.p className="wr-lede" {...rise(0.16)}>
							{w.outroBody}
						</motion.p>
						<motion.dl className="wr-stats" {...rise(0.22)}>
							{w.outroStats.map(([value, label]) => (
								<div key={label}>
									<dt>{value}</dt>
									<dd>{label}</dd>
								</div>
							))}
						</motion.dl>
						<motion.div className="wr-actions" {...rise(0.3)}>
							<PrimaryCta label={homepageCopy[locale].formSubmit} dark />
							<a className="wr-pill" href={workPath(locale)}>
								{w.seeWork} <Icon name="arrowRight" className="h-4 w-4" />
							</a>
						</motion.div>
					</div>
				</section>
			</main>
		</MotionConfig>
	);
}
