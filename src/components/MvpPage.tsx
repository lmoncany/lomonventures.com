import { motion } from "framer-motion";
import Icon from "./Icon";
import { FinalCta, HeroGlow, Kicker, PrimaryCta, Testimonials } from "./Sections";
import { reveal } from "./sectionUtils";
import { localizedPath, type SiteLocale } from "../siteContent";
import { mvpCopy } from "../mvpContent";

const callText: Record<SiteLocale, string> = {
	en: "Hi Loïc, I'd like a 30-minute call about the MVP in 30 days.",
	fr: "Bonjour Loïc, je voudrais un appel de 30 minutes pour le MVP en 30 jours.",
	it: "Ciao Loïc, vorrei una call di 30 minuti per l'MVP in 30 giorni.",
};

const callHref = (locale: SiteLocale) => `https://wa.me/33658928752?text=${encodeURIComponent(callText[locale])}`;

function Head({ kicker, lead, accent, sub }: { kicker: string; lead: string; accent: string; sub?: string }) {
	return (
		<motion.header className="hp-head" {...reveal()}>
			<Kicker>{kicker}</Kicker>
			<h2>
				{lead} <span>{accent}</span>
			</h2>
			{sub ? <p>{sub}</p> : null}
		</motion.header>
	);
}

export default function MvpPage({ locale }: { locale: SiteLocale }) {
	const c = mvpCopy[locale];
	const call = callHref(locale);
	const total = c.pain.rows.reduce((sum, [, minutes]) => sum + minutes, 0);
	const totalLabel = `${Math.floor(total / 60)} h${total % 60 ? ` ${String(total % 60).padStart(2, "0")}` : ""}`;

	return (
		<main className="hp mvp">
			<section className="hp-hero hp-hero--page">
				<HeroGlow />
				<div className="hp-shell">
					<motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
						<Kicker>{c.hero.kicker}</Kicker>
						<h1 className="hp-hero__title hp-hero__title--page">
							{c.hero.titleLead} <span className="hp-hero__accent mvp-accent">{c.hero.titleAccent}</span>
						</h1>
						<p className="hp-hero__sub">{c.hero.intro}</p>
						<div className="hp-hero__actions">
							<PrimaryCta label={c.hero.cta} href={call} />
							<a className="hp-btn hp-btn--ghost" href="#plan">
								{c.hero.secondary}
							</a>
						</div>
						<ul className="mvp-badges">
							{c.hero.badges.map((badge) => (
								<li key={badge}>
									<Icon name="check" className="h-4 w-4" />
									{badge}
								</li>
							))}
						</ul>
					</motion.div>
				</div>
			</section>

			<section className="hp-section hp-section--soft">
				<div className="hp-shell">
					<Head kicker={c.pain.kicker} lead={c.pain.titleLead} accent={c.pain.titleAccent} sub={c.pain.sub} />
					<motion.div className="hp-card mvp-receipt" {...reveal(0.05)}>
						<p className="hp-eyebrow">{c.pain.receiptLabel}</p>
						<ol>
							{c.pain.rows.map(([task, minutes]) => (
								<li key={task}>
									<span>{task}</span>
									<strong>
										{minutes}&nbsp;{c.pain.minutes}
									</strong>
								</li>
							))}
						</ol>
						<p className="mvp-receipt__total">
							<span>{c.pain.totalLabel}</span>
							<strong>{totalLabel}</strong>
						</p>
					</motion.div>
					<motion.div className="mvp-punch" {...reveal(0.1)}>
						<p>{c.pain.monthLine}</p>
						<p className="mvp-punch__line">{c.pain.punch}</p>
					</motion.div>
				</div>
			</section>

			<section className="hp-section">
				<div className="hp-shell">
					<Head kicker={c.alternatives.kicker} lead={c.alternatives.titleLead} accent={c.alternatives.titleAccent} />
					<div className="mvp-alts">
						{c.alternatives.items.map(([name, verdict], index) => (
							<motion.article className="hp-card mvp-alt" key={name} {...reveal(index * 0.05)}>
								<span className="mvp-alt__mark" aria-hidden="true">
									×
								</span>
								<h3>{name}</h3>
								<p>{verdict}</p>
							</motion.article>
						))}
						<motion.article className="hp-card mvp-alt mvp-alt--ours" {...reveal(0.2)}>
							<span className="mvp-alt__mark" aria-hidden="true">
								<Icon name="check" className="h-4 w-4" />
							</span>
							<h3>{c.alternatives.ours[0]}</h3>
							<p>{c.alternatives.ours[1]}</p>
						</motion.article>
					</div>
					<p className="mvp-rescue">
						<a className="hp-link" href={localizedPath(locale, "/vibedoctor")}>
							{c.alternatives.rescue} <Icon name="arrowRight" className="h-4 w-4" />
						</a>
					</p>
				</div>
			</section>

			<section className="hp-section hp-section--soft">
				<div className="hp-shell">
					<Head kicker={c.deal.kicker} lead={c.deal.titleLead} accent={c.deal.titleAccent} sub={c.deal.sub} />
					<ul className="mvp-deal">
						{c.deal.items.map(([title, body], index) => (
							<motion.li className="hp-card" key={title} {...reveal((index % 3) * 0.05)}>
								<span className="mvp-deal__icon" aria-hidden="true">
									<Icon name="check" className="h-4 w-4" />
								</span>
								<h3>{title}</h3>
								<p>{body}</p>
							</motion.li>
						))}
					</ul>
				</div>
			</section>

			<section id="plan" className="hp-section mvp-anchor">
				<div className="hp-shell">
					<Head kicker={c.plan.kicker} lead={c.plan.titleLead} accent={c.plan.titleAccent} sub={c.plan.sub} />
					<ol className="hp-steps hp-steps--three">
						{c.plan.steps.map(([period, title, body, time], index) => (
							<motion.li className="hp-card" key={title} {...reveal(index * 0.06)}>
								<span className="hp-steps__num">0{index + 1}</span>
								<p className="hp-eyebrow">{period}</p>
								<h3>{title}</h3>
								<p>{body}</p>
								<span className="hp-chip">
									{c.plan.yourTime}: {time}
								</span>
							</motion.li>
						))}
					</ol>
					<p className="mvp-total">{c.plan.total}</p>
				</div>
			</section>

			<section className="hp-section hp-section--tight">
				<div className="hp-shell">
					<motion.div className="mvp-guarantee" {...reveal()}>
						<Kicker>{c.guarantee.kicker}</Kicker>
						<h2>
							{c.guarantee.titleLead} <span>{c.guarantee.titleAccent}</span>
						</h2>
						<ul>
							{c.guarantee.items.map(([title, body]) => (
								<li key={title}>
									<h3>{title}</h3>
									<p>{body}</p>
								</li>
							))}
						</ul>
					</motion.div>
				</div>
			</section>

			<section className="hp-section hp-section--soft">
				<div className="hp-shell">
					<Head kicker={c.proof.kicker} lead={c.proof.titleLead} accent={c.proof.titleAccent} />
					<div className="mvp-proof">
						{c.proof.items.map(([figure, label, href], index) => (
							<motion.a className="hp-card mvp-proof__item" key={figure} href={localizedPath(locale, href)} {...reveal(index * 0.06)}>
								<strong>{figure}</strong>
								<span>{label}</span>
								<Icon name="arrowRight" className="h-4 w-4" />
							</motion.a>
						))}
					</div>
					<p className="mvp-rescue">
						<a className="hp-link" href={localizedPath(locale, "/work")}>
							{c.proof.more} <Icon name="arrowRight" className="h-4 w-4" />
						</a>
					</p>
				</div>
			</section>

			<section className="hp-section">
				<div className="hp-shell">
					<Testimonials locale={locale} featured={false} limit={3} />
				</div>
			</section>

			<section className="hp-section hp-section--soft">
				<div className="hp-shell">
					<Head kicker={c.fit.kicker} lead={c.fit.titleLead} accent={c.fit.titleAccent} />
					<div className="mvp-fit">
						<motion.div className="hp-card" {...reveal()}>
							<h3>{c.fit.yesTitle}</h3>
							<ul>
								{c.fit.yes.map((item) => (
									<li key={item}>
										<Icon name="check" className="h-4 w-4" />
										{item}
									</li>
								))}
							</ul>
						</motion.div>
						<motion.div className="hp-card mvp-fit--no" {...reveal(0.06)}>
							<h3>{c.fit.noTitle}</h3>
							<ul>
								{c.fit.no.map((item) => (
									<li key={item}>
										<span aria-hidden="true">×</span>
										{item}
									</li>
								))}
							</ul>
						</motion.div>
					</div>
				</div>
			</section>

			<section className="hp-section">
				<div className="hp-shell hp-faq">
					<header className="hp-head hp-head--left">
						<Kicker>{c.faq.kicker}</Kicker>
						<h2>
							{c.faq.titleLead} <span>{c.faq.titleAccent}</span>
						</h2>
					</header>
					<div className="hp-faq__list">
						{c.faq.items.map(([question, answer], index) => (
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

			<section className="hp-section">
				<div className="hp-shell">
					<FinalCta
						kicker={c.final.kicker}
						lead={c.final.lead}
						accent={c.final.accent}
						body={c.final.body}
						primaryLabel={c.final.cta}
						primaryHref={call}
						secondary={{ label: c.final.secondary, href: localizedPath(locale, "/vibedoctor") }}
						note={c.final.note}
					/>
				</div>
			</section>
		</main>
	);
}
