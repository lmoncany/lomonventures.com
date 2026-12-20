import { MotionConfig, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import BrandMark from "./BrandMark";
import Icon from "./Icon";
import { WaveDivider } from "./WrappedPage";
import { BlurText, ClickSpark, Particles, RotatingText, ScrollVelocity, ShinyText, SpotlightTiltCard } from "./wrapped/fx";
import { siteLocales, type SiteLocale } from "../siteContent";
import { SITE_URL, eventPath, routePath } from "../routes";
import { eventCopy, eventDate, registerUrl, speakers, type Speaker } from "../eventContent";

const intlLocale: Record<SiteLocale, string> = { en: "en-US", fr: "fr-FR", it: "it-IT" };
const waNumber = "33658928752";
const waLink = (text: string) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
const mailLink = (subject: string, body: string) => `mailto:hello@lomonventures.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const rise = (delay = 0) =>
	({
		initial: { opacity: 0, y: 28 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, amount: 0.3 },
		transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
	}) as const;

function registerHref(locale: SiteLocale) {
	const e = eventCopy[locale];
	return registerUrl ?? mailLink(e.registerSubject, e.registerMessage);
}

function formatDate(locale: SiteLocale) {
	if (!eventDate) return eventCopy[locale].dateSoon;
	return new Intl.DateTimeFormat(intlLocale[locale], { dateStyle: "full", timeStyle: "short", timeZone: "Europe/Paris" }).format(new Date(eventDate));
}

function ScrollProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
	return <motion.div className="wr-progress ev-progress" style={{ scaleX }} aria-hidden="true" />;
}

/** The page runs without the site header: a brand link home, languages and a close button. */
function TopBar({ locale }: { locale: SiteLocale }) {
	const e = eventCopy[locale];
	return (
		<div className="wr-topbar">
			<a className="wr-topbar__brand" href={routePath(locale)}>
				<BrandMark className="h-7 w-7" />
				<span>Lomon Ventures</span>
			</a>
			<div className="wr-topbar__right">
				<nav className="wr-topbar__langs" aria-label="Language">
					{siteLocales.map((item) => (
						<a key={item} href={eventPath(item)} hrefLang={item} lang={item} aria-current={item === locale ? "page" : undefined}>
							{item.toUpperCase()}
						</a>
					))}
				</nav>
				<a className="wr-topbar__close" href={routePath(locale)} aria-label={e.close} title={e.close}>
					<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
						<path d="M6 6l12 12M18 6 6 18" />
					</svg>
				</a>
			</div>
		</div>
	);
}

/** Growth rings behind the hero title, like a tree's: they widen slowly, one after another. */
function GrowthRings() {
	return (
		<div className="ev-rings" aria-hidden="true">
			{Array.from({ length: 6 }, (_, i) => (
				<span key={i} style={{ animationDelay: `${i * -1.6}s` }} />
			))}
		</div>
	);
}

/** Program: a vertical timeline whose line fills as you scroll through it. */
function Timeline({ locale }: { locale: SiteLocale }) {
	const e = eventCopy[locale];
	const ref = useRef<HTMLOListElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
	const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
	return (
		<ol ref={ref} className="ev-timeline">
			<span className="ev-timeline__rail" aria-hidden="true">
				<motion.span style={{ scaleY: fill }} />
			</span>
			{e.program.map((slot, index) => (
				<motion.li key={slot.at} className={`ev-slot${slot.pause ? " ev-slot--pause" : ""}`} {...rise(Math.min(index, 2) * 0.06)}>
					<span className="ev-slot__dot" aria-hidden="true" />
					<time className="ev-slot__at">{slot.at}</time>
					<div className="ev-slot__card">
						<h3>{slot.title}</h3>
						<p>{slot.text}</p>
						{slot.who ? <span className="ev-slot__who">{slot.who}</span> : null}
					</div>
				</motion.li>
			))}
		</ol>
	);
}

function Avatar({ speaker }: { speaker: Speaker }) {
	if (speaker.photo)
		return (
			<span className="ev-avatar ev-avatar--photo">
				<span className="ev-avatar__ring" aria-hidden="true" />
				<img src={speaker.photo} alt="" width={480} height={480} loading="lazy" decoding="async" />
			</span>
		);
	if (speaker.logo)
		return (
			<span className="ev-avatar ev-avatar--logo">
				<img src={speaker.logo.src} alt="" width={speaker.logo.width} height={speaker.logo.height} loading="lazy" decoding="async" />
			</span>
		);
	return (
		<span className="ev-avatar ev-avatar--initials" aria-hidden="true">
			{speaker.initials}
		</span>
	);
}

function ShareButton({ locale }: { locale: SiteLocale }) {
	const e = eventCopy[locale];
	const [copied, setCopied] = useState(false);
	const url = `${SITE_URL}${eventPath(locale)}`;
	const share = async () => {
		if (navigator.share) {
			try {
				await navigator.share({ title: "Grandir avec l'IA", url });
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
		<>
			<button type="button" className="wr-btn" onClick={share}>
				{copied ? e.copiedLabel : e.shareLabel}
			</button>
			<span className="sr-only" aria-live="polite">
				{copied ? e.copiedLabel : ""}
			</span>
		</>
	);
}

export default function EventPage({ locale }: { locale: SiteLocale }) {
	const e = eventCopy[locale];
	const facts = e.facts.map((fact) => (fact.value ? fact : { ...fact, value: formatDate(locale) }));

	return (
		<MotionConfig reducedMotion="user">
			<ClickSpark>
				<main className="wr ev">
					<ScrollProgress />
					<TopBar locale={locale} />

					{/* Hero */}
					<section id="ev-hero" className="wr-chapter ev-hero" aria-labelledby="ev-title">
						<div className="wr-aurora ev-aurora" aria-hidden="true">
							<span />
							<span />
							<span />
						</div>
						<GrowthRings />
						<Particles count={50} colors={["#ff6b1a", "#2dd4bf", "#ffd166", "#a8a3b0"]} />
						<div className="wr-shell wr-center">
							<motion.p className="wr-kicker ev-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
								<span className="ev-live" aria-hidden="true" />
								<ShinyText>{e.kicker}</ShinyText>
							</motion.p>
							<h1 id="ev-title" className="ev-hero__title">
								<motion.span className="ev-hero__name" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
									Grandir
								</motion.span>
								<motion.span className="ev-hero__avec" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
									avec l'IA
								</motion.span>
							</h1>
							{e.subtitle ? (
								<motion.p className="ev-hero__subtitle" lang={locale} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
									{e.subtitle}
								</motion.p>
							) : null}
							<motion.p className="ev-hero__for" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
								{e.forLead} <em><RotatingText words={e.audienceWords} /></em>
							</motion.p>
							<BlurText as="p" className="wr-lede" text={e.lede} delay={0.5} stagger={0.025} />
							<motion.dl className="ev-facts" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }}>
								{facts.map((fact) => (
									<div key={fact.label} className="ev-fact">
										<dt>{fact.label}</dt>
										<dd>{fact.value}</dd>
									</div>
								))}
							</motion.dl>
							<motion.div className="ev-cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.85 }}>
								<a className="wr-btn ev-btn--hot" href={registerHref(locale)}>
									{e.register} <Icon name="arrowRight" className="h-4 w-4" />
								</a>
								<a className="wr-btn" href="#ev-program">
									{e.seeProgram}
								</a>
							</motion.div>
							{e.languageNote ? <p className="ev-hero__note">{e.languageNote}</p> : null}
						</div>
					</section>

					<ScrollVelocity rows={[e.ticker]} />

					{/* Why now */}
					<section id="ev-why" className="wr-chapter ev-why">
						<div className="wr-shell">
							<motion.p className="wr-kicker" {...rise()}>
								{e.whyLead}
							</motion.p>
							<h2 className="wr-title ev-title">
								<BlurText text={e.whyTitle} /> <em><BlurText text={e.whyAccent} delay={0.3} /></em>
							</h2>
							<motion.p className="wr-lede ev-lede--left" {...rise(0.1)}>
								{e.whyBody}
							</motion.p>
							<ul className="ev-themes">
								{e.themes.map((theme, index) => (
									<motion.li
										key={theme.title}
										initial={{ opacity: 0, y: 40, scale: 0.95 }}
										whileInView={{ opacity: 1, y: 0, scale: 1 }}
										viewport={{ once: true, amount: 0.3 }}
										transition={{ type: "spring", stiffness: 170, damping: 20, delay: index * 0.08 }}
									>
										<SpotlightTiltCard className="ev-card ev-theme">
											<span className="ev-theme__num" aria-hidden="true">
												{String(index + 1).padStart(2, "0")}
											</span>
											<h3>{theme.title}</h3>
											<p>{theme.text}</p>
										</SpotlightTiltCard>
									</motion.li>
								))}
							</ul>
						</div>
					</section>

					<WaveDivider />

					{/* Program */}
					<section id="ev-program" className="wr-chapter ev-program">
						<div className="wr-shell ev-program__grid">
							<div className="ev-program__head">
								<motion.p className="wr-kicker" {...rise()}>
									{e.programLead}
								</motion.p>
								<h2 className="wr-title ev-title">
									<BlurText text={e.programTitle} /> <em><BlurText text={e.programAccent} delay={0.25} /></em>
								</h2>
								<motion.p className="ev-note" {...rise(0.1)}>
									{e.programNote}
								</motion.p>
								<motion.span className="ev-clock" aria-hidden="true" {...rise(0.2)}>
									3h
								</motion.span>
							</div>
							<Timeline locale={locale} />
						</div>
					</section>

					<WaveDivider flip />

					{/* Speakers */}
					<section id="ev-speakers" className="wr-chapter ev-speakers">
						<div className="wr-aurora wr-aurora--soft" aria-hidden="true">
							<span />
							<span />
							<span />
						</div>
						<div className="wr-shell wr-center">
							<motion.p className="wr-kicker" {...rise()}>
								{e.speakersLead}
							</motion.p>
							<h2 className="wr-title wr-title--center ev-title">
								<BlurText text={e.speakersTitle} /> <em><BlurText text={e.speakersAccent} delay={0.25} /></em>
							</h2>
							<ul className="ev-speakers__grid">
								{speakers.map((speaker, index) => (
									<motion.li
										key={speaker.name}
										initial={{ opacity: 0, y: 50, rotate: index % 2 ? 2 : -2 }}
										whileInView={{ opacity: 1, y: 0, rotate: 0 }}
										viewport={{ once: true, amount: 0.3 }}
										transition={{ type: "spring", stiffness: 160, damping: 20, delay: index * 0.1 }}
									>
										<SpotlightTiltCard className="ev-card ev-speaker">
											<Avatar speaker={speaker} />
											<p className="ev-speaker__role">{speaker.role[locale]}</p>
											<h3 className="ev-speaker__name">{speaker.name}</h3>
											{speaker.org !== speaker.name ? <p className="ev-speaker__org">{speaker.org}</p> : null}
											<p className="ev-speaker__topic">{speaker.topic[locale]}</p>
										</SpotlightTiltCard>
									</motion.li>
								))}
								<motion.li {...rise(0.3)}>
									<a className="ev-card ev-speaker ev-speaker--you" href="#ev-share">
										<span className="ev-avatar ev-avatar--you" aria-hidden="true">
											+
										</span>
										<h3 className="ev-speaker__name">{e.youTitle}</h3>
										<p className="ev-speaker__topic">{e.youText}</p>
										<span className="ev-speaker__more">
											{e.shareCta} <Icon name="arrowRight" className="h-4 w-4" />
										</span>
									</a>
								</motion.li>
							</ul>
						</div>
					</section>

					{/* Audience */}
					<section id="ev-audience" className="wr-chapter ev-audience">
						<div className="wr-shell">
							<motion.p className="wr-kicker" {...rise()}>
								{e.audienceLead}
							</motion.p>
							<h2 className="wr-title ev-title">
								<BlurText text={e.audienceTitle} /> <em><BlurText text={e.audienceAccent} delay={0.25} /></em>
							</h2>
							<ul className="ev-audience__grid">
								{e.audience.map((group, index) => (
									<motion.li key={group.title} className={`ev-who ev-who--${index}`} {...rise(index * 0.08)}>
										<span className="ev-who__bar" aria-hidden="true" />
										<h3>{group.title}</h3>
										<p>{group.text}</p>
									</motion.li>
								))}
							</ul>
						</div>
					</section>

					<WaveDivider />

					{/* Share an experience */}
					<section id="ev-share" className="wr-chapter ev-share">
						<div className="wr-shell">
							<motion.div {...rise()}>
								<SpotlightTiltCard className="ev-card ev-share__card">
									<p className="wr-kicker ev-share__kicker">{e.shareLead}</p>
									<h2 className="ev-share__title">{e.shareTitle}</h2>
									<p className="ev-share__body">{e.shareBody}</p>
									<div className="ev-cta ev-cta--left">
										<a className="wr-btn wr-btn--ink" href={mailLink(e.shareCta, e.shareMessage)}>
											{e.shareCta} <Icon name="arrowRight" className="h-4 w-4" />
										</a>
										<a className="wr-btn" href={waLink(e.shareMessage)} target="_blank" rel="noreferrer">
											WhatsApp
										</a>
									</div>
								</SpotlightTiltCard>
							</motion.div>
						</div>
					</section>

					{/* FAQ */}
					<section id="ev-faq" className="ev-faq">
						<div className="wr-shell">
							<motion.h2 className="wr-title ev-title" {...rise()}>
								{e.faqTitle}
							</motion.h2>
							<div className="ev-faq__list">
								{e.faq.map(([question, answer]) => (
									<details key={question} className="ev-faq__item">
										<summary>
											{question}
											<span className="ev-faq__plus" aria-hidden="true" />
										</summary>
										<p>{answer}</p>
									</details>
								))}
							</div>
						</div>
					</section>

					<ScrollVelocity rows={["Grandir avec l'IA ✦ " + e.audience.map((group) => group.title).join(" ✦ ") + " ✦ "]} />

					{/* Final call */}
					<section id="ev-final" className="wr-chapter ev-final">
						<div className="wr-aurora ev-aurora" aria-hidden="true">
							<span />
							<span />
							<span />
						</div>
						<Particles count={60} colors={["#ff6b1a", "#2dd4bf", "#ffd166", "#a8a3b0"]} />
						<div className="wr-shell wr-center">
							<motion.p className="wr-kicker" {...rise()}>
								{e.finalKicker}
							</motion.p>
							<h2 className="wr-outro__title ev-final__title">
								<span className="wr-outro__line">
									<BlurText text={e.finalTitle} stagger={0.1} />
								</span>{" "}
								<em>
									<BlurText text={e.finalAccent} delay={0.35} stagger={0.1} />
								</em>
							</h2>
							<motion.p className="wr-lede" {...rise(0.15)}>
								{e.finalBody}
							</motion.p>
							<motion.div className="ev-cta" {...rise(0.25)}>
								<a className="wr-btn ev-btn--hot ev-btn--big" href={registerHref(locale)}>
									{e.register} <Icon name="arrowRight" className="h-4 w-4" />
								</a>
								<ShareButton locale={locale} />
							</motion.div>
						</div>
					</section>
				</main>
			</ClickSpark>
		</MotionConfig>
	);
}
