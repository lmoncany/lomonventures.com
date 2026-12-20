import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import BrandMark from "./BrandMark";
import Icon from "./Icon";
import { BlurText, ClickSpark, Particles, RotatingText, ScrollVelocity, SpotlightTiltCard } from "./wrapped/fx";
import { SITE_URL, eventPath, routePath } from "../routes";
import { communityUrl, copy as c, eventDate, program, speakers, talkCount, ticket, ticketUrl, type Speaker } from "../eventContent";

const img = (name: string) => `/images/grandir/${name}.webp`;
const mailLink = (subject: string, body: string) => `mailto:hello@lomonventures.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const registerHref = ticketUrl ?? mailLink(c.registerSubject, c.registerMessage);
const communityHref = communityUrl ?? mailLink(c.communitySubject, c.communityMessage);
const pageUrl = `${SITE_URL}${eventPath("fr")}`;

const dateLabel = eventDate
	? new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short", timeZone: "Europe/Paris" }).format(new Date(eventDate))
	: c.dateSoon;

const rise = (delay = 0) =>
	({
		initial: { opacity: 0, y: 28 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, amount: 0.25 },
		transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
	}) as const;

/** Talks get a running number, like on a conference stage; pauses and live moments don't. */
let counter = 0;
const numberedProgram = program.map((act) => ({
	...act,
	talks: act.talks.map((talk) => ({ ...talk, n: !talk.kind || talk.kind === "talk" ? String(++counter).padStart(2, "0") : null })),
}));

function ScrollProgress() {
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
	return <motion.div className="gx-progress" style={{ scaleX }} aria-hidden="true" />;
}

function TopBar() {
	return (
		<header className="gx-top">
			<a className="gx-top__brand" href={routePath("fr")}>
				<BrandMark className="h-7 w-7" />
				<span>Lomon Ventures</span>
			</a>
			<div className="gx-top__right">
				<a className="gx-btn gx-btn--primary gx-btn--sm" href={registerHref}>
					{c.register} · {ticket.price}
				</a>
				<a className="gx-top__close" href={routePath("fr")} aria-label={c.close} title={c.close}>
					<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
						<path d="M6 6l12 12M18 6 6 18" />
					</svg>
				</a>
			</div>
		</header>
	);
}

/** The event's mark: growth rings. */
function Mark() {
	return (
		<span className="gx-mark" aria-hidden="true">
			<svg viewBox="0 0 40 40">
				<circle cx="20" cy="20" r="18" />
				<circle cx="20" cy="20" r="11" />
				<circle cx="20" cy="20" r="4" />
			</svg>
		</span>
	);
}

function SpeakerCard({ speaker }: { speaker: Speaker }) {
	return (
		<SpotlightTiltCard className={`gx-speaker${speaker.open ? " gx-speaker--open" : ""}`}>
			<div className="gx-speaker__media">
				{speaker.photo ? (
					<img src={speaker.photo} alt={speaker.name} width={480} height={480} loading="lazy" decoding="async" />
				) : speaker.logo ? (
					<img className="gx-speaker__logo" src={speaker.logo.src} alt={speaker.name} width={speaker.logo.width} height={speaker.logo.height} loading="lazy" decoding="async" />
				) : speaker.open ? (
					<span className="gx-speaker__soon">{c.speakersSoon}</span>
				) : (
					<span className="gx-speaker__initials" aria-hidden="true">
						{speaker.initials}
					</span>
				)}
			</div>
			<div className="gx-speaker__body">
				<p className="gx-speaker__role">{speaker.role}</p>
				<h3 className="gx-speaker__name">{speaker.name}</h3>
				{speaker.org ? <p className="gx-speaker__org">{speaker.org}</p> : null}
				{speaker.talk ? <p className="gx-speaker__talk">«&nbsp;{speaker.talk}&nbsp;»</p> : null}
			</div>
		</SpotlightTiltCard>
	);
}

function ShareButton() {
	const [copied, setCopied] = useState(false);
	const share = async () => {
		if (navigator.share) {
			try {
				await navigator.share({ title: "Grandir avec l'IA", url: pageUrl });
				return;
			} catch {
				/* cancelled: fall back to copying */
			}
		}
		await navigator.clipboard?.writeText(pageUrl);
		setCopied(true);
		window.setTimeout(() => setCopied(false), 2400);
	};
	return (
		<>
			<button type="button" className="gx-btn gx-btn--ghost gx-btn--lg" onClick={share}>
				{copied ? c.copiedLabel : c.shareLabel}
			</button>
			<span className="sr-only" aria-live="polite">
				{copied ? c.copiedLabel : ""}
			</span>
		</>
	);
}

function Check() {
	return (
		<svg className="gx-check" viewBox="0 0 20 20" aria-hidden="true">
			<circle cx="10" cy="10" r="10" />
			<path d="M6 10.5l2.6 2.5L14 7.5" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export default function EventPage() {
	const numbers = c.numbers.map((n) => (n.value ? n : { ...n, value: String(talkCount) }));
	return (
		<MotionConfig reducedMotion="user">
			<ClickSpark color="#2457ff">
				<main className="gx" lang="fr">
					<ScrollProgress />
					<TopBar />

					{/* Hero */}
					<section className="gx-hero" aria-labelledby="gx-title">
						<div className="gx-grid-bg" aria-hidden="true" />
						<Particles count={40} colors={["#2457ff", "#00b3ff", "#9db4ff"]} />
						<div className="gx-shell gx-hero__grid">
							<div className="gx-hero__text">
								<motion.p className="gx-edition" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
									<Mark />
									<strong>{c.edition}</strong>
									<span>{c.badge}</span>
								</motion.p>
								<h1 id="gx-title" className="gx-title">
									<motion.span className="gx-title__a" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
										{c.titleA}
									</motion.span>
									<motion.span className="gx-title__b" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
										{c.titleB}
									</motion.span>
								</h1>
								<motion.p className="gx-for" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
									{c.forLead} <RotatingText words={c.forWho} />
								</motion.p>
								<BlurText as="p" className="gx-lede" text={c.lede} delay={0.4} stagger={0.02} />
								<motion.dl className="gx-meta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
									<div>
										<dt>Date</dt>
										<dd>{dateLabel}</dd>
									</div>
									<div>
										<dt>Billet</dt>
										<dd>
											{ticket.price} <small>replay inclus</small>
										</dd>
									</div>
								</motion.dl>
								<motion.div className="gx-cta gx-cta--left" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
									<a className="gx-btn gx-btn--primary gx-btn--lg" href={registerHref}>
										{c.register} <Icon name="arrowRight" className="h-4 w-4" />
									</a>
									<a className="gx-btn gx-btn--ghost gx-btn--lg" href="#programme">
										{c.seeProgram}
									</a>
								</motion.div>
							</div>
							<div className="gx-collage" aria-hidden="true">
								<motion.img className="gx-collage__a" src={img("family")} alt="" width={1600} height={1067} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }} />
								<motion.img className="gx-collage__b" src={img("teen")} alt="" width={1280} height={1600} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4 }} />
								<motion.img className="gx-collage__c" src={img("classroom")} alt="" width={1600} height={1067} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55 }} />
								<motion.span className="gx-chip gx-chip--live" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }}>
									<i /> En direct
								</motion.span>
								<motion.span className="gx-chip gx-chip--talk" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.15 }}>
									Talk 04 · À quel âge&nbsp;?
								</motion.span>
							</div>
						</div>
					</section>

					{/* Numbers */}
					<section className="gx-numbers" aria-label="La conférence en chiffres">
						<div className="gx-shell">
							<dl className="gx-numbers__grid">
								{numbers.map((n, i) => (
									<motion.div key={n.label} {...rise(i * 0.08)}>
										<dt>{n.label}</dt>
										<dd>{n.value}</dd>
									</motion.div>
								))}
							</dl>
						</div>
					</section>

					{/* Worries */}
					<section className="gx-section gx-worries">
						<div className="gx-shell">
							<motion.p className="gx-kicker" {...rise()}>
								{c.worriesLead}
							</motion.p>
							<h2 className="gx-h2">
								<BlurText text={c.worriesTitle} /> <em><BlurText text={c.worriesAccent} delay={0.25} /></em>
							</h2>
							<ul className="gx-bubbles">
								{c.worries.map((w, i) => (
									<motion.li
										key={w.text}
										className={`gx-bubble gx-bubble--${i % 3}`}
										initial={{ opacity: 0, y: 30, scale: 0.96 }}
										whileInView={{ opacity: 1, y: 0, scale: 1 }}
										viewport={{ once: true, amount: 0.3 }}
										transition={{ type: "spring", stiffness: 170, damping: 20, delay: (i % 4) * 0.07 }}
									>
										<span className="gx-bubble__who">{w.who}</span>
										<p>{w.text}</p>
									</motion.li>
								))}
							</ul>
							<motion.p className="gx-answer" {...rise(0.1)}>
								{c.worriesAnswer}
							</motion.p>
						</div>
					</section>

					{/* Stage band */}
					<section className="gx-stage" aria-label="Citation">
						<img className="gx-stage__img" src={img("stage")} alt="" width={1600} height={900} loading="lazy" decoding="async" />
						<div className="gx-shell">
							<motion.blockquote className="gx-stage__quote" {...rise()}>
								<p>«&nbsp;{c.quote}&nbsp;»</p>
								<footer>{c.quoteBy}</footer>
							</motion.blockquote>
						</div>
					</section>

					{/* Programme */}
					<section id="programme" className="gx-section gx-program">
						<div className="gx-shell">
							<motion.p className="gx-kicker" {...rise()}>
								{c.programLead}
							</motion.p>
							<h2 className="gx-h2">
								<BlurText text={c.programTitle} /> <em><BlurText text={c.programAccent} delay={0.25} /></em>
							</h2>
							<motion.p className="gx-note" {...rise(0.1)}>
								{c.programNote}
							</motion.p>
							<div className="gx-acts">
								{numberedProgram.map((act) => (
									<motion.article key={act.num} className="gx-act" {...rise()}>
										<header className="gx-act__head">
											<span className="gx-act__num" aria-hidden="true">
												{act.num}
											</span>
											<h3>
												<span className="sr-only">Acte {act.num}&nbsp;: </span>
												{act.name}
											</h3>
											<p>{act.line}</p>
										</header>
										<ol className="gx-talks">
											{act.talks.map((talk) => (
												<li key={talk.at} className={`gx-talk${talk.kind ? ` gx-talk--${talk.kind}` : ""}`}>
													<time className="gx-talk__at">{talk.at}</time>
													<div className="gx-talk__body">
														<p className="gx-talk__tag">{talk.n ? `Talk ${talk.n}` : talk.kind === "pause" ? "Pause" : "En direct"}</p>
														<h4>{talk.title}</h4>
														<p>{talk.text}</p>
														{talk.who ? <span className="gx-talk__who">{talk.who}</span> : null}
													</div>
												</li>
											))}
										</ol>
									</motion.article>
								))}
							</div>
						</div>
					</section>

					<ScrollVelocity rows={["Grandir avec l'IA ✦ 1re édition ✦ Parents ✦ Profs ✦ Animateurs ✦ Grands-parents ✦ "]} />

					{/* Speakers */}
					<section className="gx-section gx-speakers">
						<div className="gx-shell">
							<motion.p className="gx-kicker" {...rise()}>
								{c.speakersLead}
							</motion.p>
							<h2 className="gx-h2">
								<BlurText text={c.speakersTitle} /> <em><BlurText text={c.speakersAccent} delay={0.25} /></em>
							</h2>
							<ul className="gx-speakers__grid">
								{speakers.map((speaker, i) => (
									<motion.li key={speaker.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ type: "spring", stiffness: 160, damping: 20, delay: (i % 3) * 0.08 }}>
										<SpeakerCard speaker={speaker} />
									</motion.li>
								))}
							</ul>
							<p className="gx-note gx-note--center">{c.speakersNote}</p>
						</div>
					</section>

					{/* Ticket */}
					<section id="billet" className="gx-section gx-ticket">
						<div className="gx-shell">
							<motion.p className="gx-kicker" {...rise()}>
								{c.ticketLead}
							</motion.p>
							<h2 className="gx-h2">
								<BlurText text={c.ticketTitle} /> <em><BlurText text={c.ticketAccent} delay={0.25} /></em>
							</h2>
							<div className="gx-ticket__grid">
								<motion.div className="gx-pass" {...rise()}>
									<div className="gx-pass__top">
										<span className="gx-pass__name">
											<Mark /> Grandir avec l'IA
										</span>
										<span className="gx-pass__edition">{c.edition}</span>
									</div>
									<p className="gx-pass__price">{ticket.price}</p>
									<p className="gx-pass__note">{ticket.note}</p>
									<ul className="gx-pass__list">
										{ticket.includes.map((item) => (
											<li key={item}>
												<Check />
												{item}
											</li>
										))}
									</ul>
									<div className="gx-pass__cut" aria-hidden="true" />
									<p className="gx-pass__date">{dateLabel}</p>
									<a className="gx-btn gx-btn--primary gx-btn--lg gx-btn--block" href={registerHref}>
										{c.register} <Icon name="arrowRight" className="h-4 w-4" />
									</a>
								</motion.div>
								<div className="gx-ticket__side">
									<motion.img className="gx-ticket__photo" src={img("father")} alt="" width={1600} height={1067} loading="lazy" decoding="async" {...rise(0.1)} />
									<motion.div className="gx-group" {...rise(0.2)}>
										<h3>{ticket.groupTitle}</h3>
										<p>{ticket.groupText}</p>
										<a className="gx-link" href={mailLink(c.groupSubject, c.groupMessage)}>
											{ticket.groupCta} <Icon name="arrowRight" className="h-4 w-4" />
										</a>
									</motion.div>
								</div>
							</div>
						</div>
					</section>

					{/* Community */}
					<section id="communaute" className="gx-section gx-community">
						<div className="gx-shell gx-community__grid">
							<div className="gx-community__photos" aria-hidden="true">
								<motion.img src={img("camp")} alt="" width={1600} height={1067} loading="lazy" decoding="async" {...rise()} />
								<motion.img src={img("grandpa")} alt="" width={1280} height={1600} loading="lazy" decoding="async" {...rise(0.15)} />
							</div>
							<div>
								<motion.p className="gx-kicker gx-kicker--light" {...rise()}>
									{c.communityLead}
								</motion.p>
								<h2 className="gx-h2 gx-h2--light">
									<BlurText text={c.communityTitle} /> <em><BlurText text={c.communityAccent} delay={0.25} /></em>
								</h2>
								<motion.p className="gx-community__body" {...rise(0.1)}>
									{c.communityBody}
								</motion.p>
								<ul className="gx-community__points">
									{c.communityPoints.map((point, i) => (
										<motion.li key={point} {...rise(0.15 + i * 0.06)}>
											<Check />
											{point}
										</motion.li>
									))}
								</ul>
								<motion.div className="gx-cta gx-cta--left" {...rise(0.3)}>
									<a className="gx-btn gx-btn--white gx-btn--lg" href={communityHref}>
										{c.communityCta} <Icon name="arrowRight" className="h-4 w-4" />
									</a>
								</motion.div>
								<motion.div className="gx-share" {...rise(0.35)}>
									<h3>{c.shareTitle}</h3>
									<p>{c.shareBody}</p>
									<a className="gx-link gx-link--light" href={mailLink(c.shareSubject, c.shareMessage)}>
										{c.shareCta} <Icon name="arrowRight" className="h-4 w-4" />
									</a>
								</motion.div>
							</div>
						</div>
					</section>

					{/* FAQ */}
					<section className="gx-section gx-faq">
						<div className="gx-shell gx-faq__grid">
							<motion.h2 className="gx-h2" {...rise()}>
								{c.faqTitle}
							</motion.h2>
							<div className="gx-faq__list">
								{c.faq.map(([question, answer]) => (
									<details key={question} className="gx-faq__item">
										<summary>
											{question}
											<span className="gx-faq__plus" aria-hidden="true" />
										</summary>
										<p>{answer}</p>
									</details>
								))}
							</div>
						</div>
					</section>

					{/* Final */}
					<section className="gx-final">
						<div className="gx-grid-bg" aria-hidden="true" />
						<div className="gx-shell gx-final__inner">
							<img className="gx-final__img" src={img("hands")} alt="" width={1280} height={1600} loading="lazy" decoding="async" />
							<div>
								<motion.p className="gx-edition" {...rise()}>
									<Mark />
									<strong>{c.edition}</strong>
									<span>{dateLabel}</span>
								</motion.p>
								<h2 className="gx-final__title">
									<BlurText text={c.finalTitle} /> <em><BlurText text={c.finalAccent} delay={0.3} /></em>
								</h2>
								<motion.p className="gx-lede" {...rise(0.15)}>
									{c.finalBody}
								</motion.p>
								<motion.div className="gx-cta gx-cta--left" {...rise(0.25)}>
									<a className="gx-btn gx-btn--primary gx-btn--lg" href={registerHref}>
										{c.register} · {ticket.price} <Icon name="arrowRight" className="h-4 w-4" />
									</a>
									<ShareButton />
								</motion.div>
							</div>
						</div>
						<p className="gx-foot">
							<a href={routePath("fr")}>{c.madeBy}</a> · {c.photosNote}
						</p>
					</section>
				</main>
			</ClickSpark>
		</MotionConfig>
	);
}
