import type { SiteLocale } from "./siteContent";
import type { CaseSlug } from "./workContent";

/**
 * "2026 Wrapped": the studio's year in review at /wrapped.
 * Sources: the 2026 portfolio inventory (git histories, Jan 1 – Dec 14, 2026)
 * and the verified figures already used on the case-study pages.
 * No traffic, adoption, revenue or time-saved figures.
 */

type L = Record<SiteLocale, string>;


/** The teams we built with in 2026, thanked together: alphabetical, no ranking. Logos as on the homepage. */
export const thanked: { name: string; logo?: string; width?: number; slug?: CaseSlug; url?: string }[] = [
	{ name: "A-Meego", logo: "/logos/clients/a-meego.webp", width: 300, slug: "a-meego" },
	{ name: "AFOCAL", logo: "/logos/clients/afocal.webp", width: 269, slug: "afocal" },
	{ name: "ALL IN APPLI" },
	{ name: "Dataflow", logo: "/logos/clients/dataflow.webp", width: 626, slug: "dataflow" },
	{ name: "Emma Intuition", logo: "/logos/clients/emma-intuition.webp", width: 352, url: "https://www.emma-intuition.com/" },
	{ name: "Hans Lucas", logo: "/logos/clients/hans-lucas.webp", width: 414, slug: "hans-lucas" },
	{ name: "Mixologiq", logo: "/logos/clients/mixologiq.webp", width: 511, slug: "mixologiq" },
	{ name: "Odyssey", logo: "/logos/clients/odyssey.webp", width: 445, slug: "odyssey" },
	{ name: "Safenet Systems", logo: "/logos/clients/safenet-systems.webp", width: 675, url: "https://safenet-systems.fr/" },
	{ name: "Veitura", logo: "/logos/clients/veitura.webp", width: 463 },
];

/**
 * Year-in-numbers tiles. No client is named here: figures speak for the work.
 * Figures confirmed by Loïc on 2026-12-14. Unconfirmed entries (confirmed: false) stay hidden.
 */
export const figures: { value: number; display?: L; suffix?: string; prefix?: string; label: L; confirmed: boolean }[] = [
	{ value: 100000, prefix: "€", label: { en: "generated in the first month after a launch", fr: "générés le premier mois après un lancement", it: "generati nel primo mese dopo un lancio" }, confirmed: true },
	{ value: 0, display: { en: "Dozens", fr: "Des dizaines", it: "Decine" }, label: { en: "of machines running our software around the world, even on cruise ships", fr: "de machines équipées de notre logiciel dans le monde entier, jusque sur des bateaux de croisière", it: "di macchine con il nostro software in tutto il mondo, persino sulle navi da crociera" }, confirmed: true },
	{ value: 112136, label: { en: "records moved to a new system for a national network, checked one by one", fr: "dossiers transférés vers un nouveau système pour un réseau national, vérifiés un par un", it: "pratiche trasferite in un nuovo sistema per una rete nazionale, controllate una per una" }, confirmed: true },
	{ value: 519, label: { en: "real estate leads managed", fr: "contacts immobiliers suivis", it: "contatti immobiliari gestiti" }, confirmed: true },
	{ value: 414, label: { en: "properties added to a portfolio", fr: "biens ajoutés au portefeuille", it: "immobili aggiunti al portafoglio" }, confirmed: true },
	{ value: 130, label: { en: "updates delivered", fr: "mises à jour livrées", it: "aggiornamenti consegnati" }, confirmed: true },
	{ value: 1, label: { en: "new app on the App Store and Google Play", fr: "nouvelle application sur l'App Store et Google Play", it: "nuova app sull'App Store e su Google Play" }, confirmed: true },
	{ value: 0, display: { en: "C2PA", fr: "C2PA", it: "C2PA" }, label: { en: "certification for a photo platform", fr: "certification obtenue pour une plateforme photo", it: "certificazione ottenuta per una piattaforma foto" }, confirmed: true },
	{ value: 32, label: { en: "products and tools we worked on", fr: "produits et outils sur lesquels nous avons travaillé", it: "prodotti e strumenti su cui abbiamo lavorato" }, confirmed: true },
	{ value: 10, label: { en: "client teams", fr: "équipes clientes", it: "team clienti" }, confirmed: true },
];

/** One moment per team we worked with (est8 is our own). Background image from the case study. */
export const moments: { name: string; logo?: string; width?: number; image: string; slug: CaseSlug; text: L }[] = [
	{
		name: "AFOCAL",
		logo: "/logos/clients/afocal.webp",
		width: 269,
		image: "/images/afocal-home.webp",
		slug: "afocal",
		text: {
			en: "A new website where trainees find a course, sign up and pay online.",
			fr: "Un nouveau site où les stagiaires trouvent leur formation, s'inscrivent et paient en ligne.",
			it: "Un nuovo sito dove i corsisti trovano il corso, si iscrivono e pagano online.",
		},
	},
	{
		name: "Mixologiq",
		logo: "/logos/clients/mixologiq.webp",
		width: 511,
		image: "/images/mixologiq-screenshot.webp",
		slug: "mixologiq",
		text: {
			en: "One touchscreen app now runs every Mixo8 and Mixo20 cocktail machine.",
			fr: "Une seule application tactile fait tourner toutes les machines à cocktails Mixo8 et Mixo20.",
			it: "Un'unica app touch fa funzionare tutte le macchine per cocktail Mixo8 e Mixo20.",
		},
	},
	{
		name: "A-Meego",
		logo: "/logos/clients/a-meego.webp",
		width: 300,
		image: "/images/a-meego-screenshot.webp",
		slug: "a-meego",
		text: {
			en: "From the first enquiry to the signed lease, in one connected flow in Bangkok.",
			fr: "Du premier contact au bail signé, un seul parcours relié, à Bangkok.",
			it: "Dal primo contatto al contratto firmato, un solo percorso collegato, a Bangkok.",
		},
	},
	{
		name: "Hans Lucas",
		logo: "/logos/clients/hans-lucas.webp",
		width: 414,
		image: "/images/hans-lucas-app.webp",
		slug: "hans-lucas",
		text: {
			en: "Photographers now carry their portfolio in their pocket, on iOS and Android.",
			fr: "Les photographes ont désormais leur portfolio dans la poche, sur iOS et Android.",
			it: "I fotografi ora hanno il loro portfolio in tasca, su iOS e Android.",
		},
	},
	{
		name: "Odyssey",
		logo: "/logos/clients/odyssey.webp",
		width: 445,
		image: "/images/odyssey-home.webp",
		slug: "odyssey",
		text: {
			en: "A new public website, rebuilt around the original photography.",
			fr: "Un nouveau site public, reconstruit autour des photos d'origine.",
			it: "Un nuovo sito pubblico, ricostruito attorno alle fotografie originali.",
		},
	},
	{
		name: "Dataflow",
		logo: "/logos/clients/dataflow.webp",
		width: 626,
		image: "/images/dataflow-home.webp",
		slug: "dataflow",
		text: {
			en: "Approved to add verified origin information to photos (C2PA), and opening to the public on December 15.",
			fr: "Homologué pour ajouter aux photos une origine vérifiable (C2PA), et ouvert au public le 15 décembre.",
			it: "Approvato per aggiungere alle foto un'origine verificabile (C2PA), e aperto al pubblico il 15 dicembre.",
		},
	},
	{
		name: "est8",
		image: "/images/est8-app.webp",
		slug: "est8",
		text: {
			en: "Our own software for real estate agents opened to customers, at €49 per agent per month.",
			fr: "Notre propre logiciel pour agents immobiliers est ouvert aux clients, à 49 € par agent et par mois.",
			it: "Il nostro software per agenti immobiliari è aperto ai clienti, a 49 € per agente al mese.",
		},
	},
];

/**
 * Stripe Payment Link for "Get my Wrapped" (€49, live, product prod_VoBFrkQQ4C9txI).
 * After payment Stripe sends buyers to /wrapped?paid=1, which shows a thank-you note.
 */
/**
 * Our own end-of-year awards, Wrapped style. Each one rests on a confirmed fact
 * and names no client. External prizes go here too once Loic confirms them.
 */
export const awards: { stat: string | L; category: L; title: L; text: L; client?: { name: string; logo?: string; width?: number };
	/** Grand prize only: a logo blurred into the image file itself, so the source never reveals it. */
	mystery?: { src: string; width: number; height: number };
}[] = [
	{
		stat: "€100K",
		category: { en: "Grand prize", fr: "Grand prix", it: "Gran premio" },
		title: { en: "Launch of the Year", fr: "Lancement de l'année", it: "Lancio dell'anno" },
		text: {
			en: "€100,000 generated in the very first month after going live.",
			fr: "100 000 € générés dès le premier mois après la mise en ligne.",
			it: "100.000 € generati già nel primo mese dopo la messa online.",
		},
		mystery: { src: "/images/wrapped/grand-prize-client.webp", width: 360, height: 120 },
	},
	{
		stat: "112K",
		client: { name: "AFOCAL", logo: "/logos/clients/afocal.webp", width: 269 },
		category: { en: "Data", fr: "Données", it: "Dati" },
		title: { en: "The Big Move", fr: "Le Grand Déménagement", it: "Il Grande Trasloco" },
		text: {
			en: "112,136 records carried to a new system, and not one lost.",
			fr: "112 136 dossiers transférés vers un nouveau système, sans en perdre un seul.",
			it: "112.136 pratiche portate su un nuovo sistema, senza perderne nemmeno una.",
		},
	},
	{
		stat: "×2",
		client: { name: "Hans Lucas", logo: "/logos/clients/hans-lucas.webp", width: 414 },
		category: { en: "Mobile", fr: "Mobile", it: "Mobile" },
		title: { en: "Double Store", fr: "Doublé sur les stores", it: "Doppietta negli store" },
		text: {
			en: "A new app, live on the App Store and on Google Play.",
			fr: "Une nouvelle application, en ligne sur l'App Store et Google Play.",
			it: "Una nuova app, online sull'App Store e su Google Play.",
		},
	},
	{
		stat: { en: "Dozens", fr: "Dizaines", it: "Decine" },
		client: { name: "Mixologiq", logo: "/logos/clients/mixologiq.webp", width: 511 },
		category: { en: "Hardware", fr: "Machines", it: "Macchine" },
		title: { en: "Best Bartender Without Hands", fr: "Meilleur barman sans les mains", it: "Miglior barman senza mani" },
		text: {
			en: "Dozens of cocktail machines run our software worldwide, even at sea on cruise ships.",
			fr: "Des dizaines de machines à cocktails tournent avec notre logiciel, jusqu'en mer sur des bateaux de croisière.",
			it: "Decine di macchine da cocktail usano il nostro software nel mondo, persino in mare sulle navi da crociera.",
		},
	},
	{
		stat: "C2PA",
		client: { name: "Dataflow", logo: "/logos/clients/dataflow.webp", width: 626 },
		category: { en: "Trust", fr: "Confiance", it: "Fiducia" },
		title: { en: "Proof of Origin", fr: "Preuve d'origine", it: "Prova d'origine" },
		text: {
			en: "C2PA certification for a photo platform: verified images, proven origin.",
			fr: "Certification C2PA pour une plateforme photo : des images vérifiées, à l'origine prouvée.",
			it: "Certificazione C2PA per una piattaforma foto: immagini verificate, origine provata.",
		},
	},
	{
		stat: "est8",
		category: { en: "Our own", fr: "Fait maison", it: "Fatto in casa" },
		title: { en: "Home-Grown Launch", fr: "Lancement maison", it: "Lancio fatto in casa" },
		text: {
			en: "We launched a product of our own for real estate agents: 519 leads and 414 properties already in.",
			fr: "Nous avons lancé notre propre produit pour les agents immobiliers : déjà 519 contacts et 414 biens.",
			it: "Abbiamo lanciato un prodotto nostro per gli agenti immobiliari: già 519 contatti e 414 immobili.",
		},
	},
	{
		stat: { en: "Growth", fr: "Essor", it: "Crescita" },
		client: { name: "Safenet Systems", logo: "/logos/clients/safenet-systems.webp", width: 675 },
		category: { en: "Growth", fr: "Croissance", it: "Crescita" },
		title: { en: "Best Growth of the Year", fr: "La plus belle croissance", it: "La crescita più bella" },
		text: {
			en: "Social media, new partners, a new apprentice on the team: what a journey for Safenet Systems.",
			fr: "Réseaux sociaux, nouveaux partenaires, nouvel alternant : quel magnifique parcours pour Safenet Systems.",
			it: "Social media, nuovi partner, un nuovo apprendista in squadra: che percorso splendido per Safenet Systems.",
		},
	},
	{
		stat: { en: "Record", fr: "Record", it: "Record" },
		client: { name: "Veitura", logo: "/logos/clients/veitura.webp", width: 463 },
		category: { en: "Web", fr: "Web", it: "Web" },
		title: { en: "Listing Machine", fr: "Machine à annonces", it: "Macchina da annunci" },
		text: {
			en: "A brand-new website, and a record number of listings created on it this year.",
			fr: "Un tout nouveau site, et un nombre record d'annonces créées dessus cette année.",
			it: "Un sito tutto nuovo, e un numero record di annunci creati quest'anno.",
		},
	},
	{
		stat: "AI",
		client: { name: "Hans Lucas", logo: "/logos/clients/hans-lucas.webp", width: 414 },
		category: { en: "AI", fr: "IA", it: "IA" },
		title: { en: "AI Move of the Year", fr: "Virage IA de l'année", it: "Svolta IA dell'anno" },
		text: {
			en: "Hans Lucas, a photo agency that chose to modernise, putting AI to work for its photographers.",
			fr: "Hans Lucas, une agence photo qui a choisi de se moderniser, en mettant l'IA au service de ses photographes.",
			it: "Hans Lucas, un'agenzia fotografica che ha scelto di modernizzarsi, mettendo l'IA al servizio dei suoi fotografi.",
		},
	},
	{
		stat: { en: "Rising", fr: "Envol", it: "Ascesa" },
		client: { name: "A-Meego", logo: "/logos/clients/a-meego.webp", width: 300 },
		category: { en: "Real estate", fr: "Immobilier", it: "Immobiliare" },
		title: { en: "Most Promising Agency", fr: "Agence la plus prometteuse", it: "Agenzia più promettente" },
		text: {
			en: "A real estate agency that set up everything this year for a breakout 2027.",
			fr: "Une agence immobilière qui a tout mis en place cette année pour exploser en 2027.",
			it: "Un'agenzia immobiliare che quest'anno ha preparato tutto per un 2027 da protagonista.",
		},
	},
	{
		stat: "RTR",
		client: { name: "Emma Intuition", logo: "/logos/clients/emma-intuition.webp", width: 352 },
		category: { en: "E-learning", fr: "Formation", it: "Formazione" },
		title: { en: "First Online Course", fr: "Première formation en ligne", it: "Primo corso online" },
		text: {
			en: "The first online course for the RTR method: 21 days and five modules, to follow from home at your own pace.",
			fr: "La première formation en ligne de la méthode RTR : 21 jours, cinq modules, à suivre de chez soi et à son rythme.",
			it: "Il primo corso online del metodo RTR: 21 giorni e cinque moduli, da seguire da casa al proprio ritmo.",
		},
	},
	{
		stat: "LIVE",
		client: { name: "Ciel Learning" },
		category: { en: "Stage", fr: "Scène", it: "Palco" },
		title: { en: "On Air", fr: "À l'antenne", it: "In onda" },
		text: {
			en: "Two hours live on managing with AI, alongside three other speakers.",
			fr: "Deux heures en direct sur le management avec l'IA, aux côtés de trois intervenants.",
			it: "Due ore in diretta sul management con l'IA, insieme ad altri tre relatori.",
		},
	},
];


export const wrappedCheckoutUrl = "https://buy.stripe.com/eVqfZig0575lc2e2P22sM00";

export interface Talk {
	image?: { src: string; width: number; height: number; alt: L };
	/** Shown only once Loïc has confirmed the details. */
	confirmed: boolean;
	title: L;
	host: string;
	date: L;
	format: L;
	/** Language of the title when it is not translated. */
	titleLang?: string;
	with?: L;
	url?: string;
}

/** Talks and webinars of 2026. */
export const talks: Talk[] = [
	{
		image: {
			src: "/images/a-ciel-ouvert-webinar.webp",
			width: 1400,
			height: 759,
			alt: {
				en: "Poster for the À Ciel Ouvert webinar \"Manager avec l'IA\", Tuesday December 8, 2026, with Antoine Pecheux, Arnaud Muller, Stefan Mühlemann and Loïc Moncany",
				fr: "Affiche du webinaire À Ciel Ouvert « Manager avec l'IA », mardi 8 décembre 2026, avec Antoine Pecheux, Arnaud Muller, Stefan Mühlemann et Loïc Moncany",
				it: "Locandina del webinar À Ciel Ouvert \"Manager avec l'IA\", martedì 8 dicembre 2026, con Antoine Pecheux, Arnaud Muller, Stefan Mühlemann e Loïc Moncany",
			},
		},
		confirmed: true,
		title: { en: "Manager avec l'IA : l'humain, les limites, les bons réflexes", fr: "Manager avec l'IA : l'humain, les limites, les bons réflexes", it: "Manager avec l'IA : l'humain, les limites, les bons réflexes" },
		titleLang: "fr",
		host: "Ciel Learning · Les Rencontres À Ciel Ouvert",
		date: { en: "December 8, 2026 · live", fr: "8 décembre 2026 · en direct", it: "8 dicembre 2026 · in diretta" },
		format: { en: "Webinar · Speaker", fr: "Webinaire · Intervenant", it: "Webinar · Relatore" },
		with: {
			en: "With Antoine Pecheux, Arnaud Muller and Stefan Mühlemann. Two hours on what AI changes for managers and their teams, and what should stay in human hands.",
			fr: "Avec Antoine Pecheux, Arnaud Muller et Stefan Mühlemann. Deux heures sur ce que l'IA change pour les managers et leurs équipes, et ce qui doit rester entre leurs mains.",
			it: "Con Antoine Pecheux, Arnaud Muller e Stefan Mühlemann. Due ore su cosa cambia l'IA per i manager e i loro team, e cosa deve restare nelle mani delle persone.",
		},
		url: "https://www.ciel-learning.com/a-ciel-ouvert-decembre-26/",
	},
];

export interface WrappedCopy {
	nav: string;
	seoTitle: string;
	seoDescription: string;
	kicker: string;
	title: string;
	titleWords: string[];
	tickerA: string;
	tickerB: string;
	close: string;
	intro: string;
	scroll: string;
	chapters: string[];
	thanksLead: string;
	thanksTitle: string;
	awardsLead: string;
	awardsTitle: string;
	awardsWinner: string;
	awardsMystery: string;
	awardsHint: string;
	thanksBody: string;
	thanksWish: string;
	numbersLead: string;
	numbersTitle: string;
	milestonesLead: string;
	milestonesTitle: string;
	stageLead: string;
	stageTitle: string;
	outroKicker: string;
	outroTitle: string;
	outroAccent: string;
	outroBody: string;
	signRole: string;
	shareTitle: string;
	shareLabel: string;
	copyLabel: string;
	copiedLabel: string;
	replyTitle: string;
	replyLabel: string;
	replyMessage: string;
	ownTitle: string;
	ownBody: string;
	ownLabel: string;
	ownPrice: string;
	momentLink: string;
	paidTitle: string;
	paidBody: string;
	ownMessage: string;
	seeWork: string;
}

export const wrappedCopy: Record<SiteLocale, WrappedCopy> = {
	en: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped: our year in review",
		seoDescription:
			"Lomon Ventures' 2026 in review: 10 clients to thank, 8 projects told as case studies, 112,136 records moved safely, a webinar on managing with AI, and a SaaS of our own.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Our year,",
		titleWords: ["played back.", "built together.", "shipped.", "shared."],
		tickerA: "9 clients ✦ 8 case studies ✦ 1 SaaS of our own ✦ 1 webinar ✦ 3 languages ✦ ",
		tickerB: "Thank you ✦ Merci ✦ Grazie ✦ ",
		close: "Back to the site",
		intro: "Twelve months of building products with the people who trusted us. Here is our year in a few numbers, and a lot of thanks.",
		scroll: "Scroll to play",
		chapters: ["Intro", "In numbers", "Thank you", "Moments", "Awards", "Webinar", "2027"],
		thanksLead: "Thank you",
		thanksTitle: "To every team we built with in 2026.",
		awardsLead: "The 2026 awards",
		awardsWinner: "Winner",
		awardsMystery: "A client who prefers to stay anonymous",
		awardsHint: "Keep scrolling: the trophies turn.",
		awardsTitle: "And the trophy goes to…",
		thanksBody: "You trusted us with your ideas, your data and your deadlines. Thank you for a wonderful year of working together.",
		thanksWish: "Wishing you a wonderful 2027.",
		numbersLead: "2026 in numbers",
		numbersTitle: "What the year added up to.",
		milestonesLead: "One moment per team",
		milestonesTitle: "The moments we're proud of.",
		stageLead: "Webinar",
		stageTitle: "Speaker at a live webinar.",
		outroKicker: "That's a wrap",
		outroTitle: "See you in 2027.",
		outroAccent: "Thank you for this year.",
		outroBody: "If you have an idea, a workflow or a half-built product for next year, I'd love to hear about it.",
		signRole: "Founder, Lomon Ventures",
		shareTitle: "Liked it? Pass it on.",
		shareLabel: "Share",
		copyLabel: "Copy link",
		copiedLabel: "Link copied",
		replyTitle: "Reply to Loïc",
		replyLabel: "Send a message",
		replyMessage: "Hi Loïc, I just saw your 2026 Wrapped!",
		ownTitle: "Want a Wrapped like this?",
		ownBody: "Your company's own 2026 Wrapped, built from your data: your projects, your clients, your year. Pay online, then we take it from there together.",
		ownLabel: "Get my Wrapped",
		ownPrice: "€49",
		momentLink: "Read the story",
		paidTitle: "Thank you, your Wrapped is booked!",
		paidBody: "Loïc will get in touch within one business day to collect your data and start building your 2026 Wrapped.",
		ownMessage: "Hi Loïc, I'd like a 2026 Wrapped for my company.",
		seeWork: "See the case studies",
	},
	fr: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped : notre année en revue",
		seoDescription:
			"L'année 2026 de Lomon Ventures : 10 clients à remercier, 8 études de cas, 112 136 dossiers transférés en toute sécurité, un webinaire sur le management avec l'IA et notre propre SaaS.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Notre année,",
		titleWords: ["en replay.", "construite ensemble.", "livrée.", "partagée."],
		tickerA: "9 clients ✦ 8 études de cas ✦ 1 SaaS maison ✦ 1 webinaire ✦ 3 langues ✦ ",
		tickerB: "Merci ✦ Thank you ✦ Grazie ✦ ",
		close: "Retour au site",
		intro: "Douze mois à construire des produits avec celles et ceux qui nous ont fait confiance. Voici notre année en quelques chiffres, et beaucoup de mercis.",
		scroll: "Faites défiler",
		chapters: ["Intro", "En chiffres", "Merci", "Moments", "Trophées", "Webinaire", "2027"],
		thanksLead: "Merci",
		thanksTitle: "À tous nos partenaires de 2026.",
		awardsLead: "Les trophées 2026",
		awardsWinner: "Lauréat",
		awardsMystery: "Un client qui préfère rester anonyme",
		awardsHint: "Continuez à défiler : les trophées défilent.",
		awardsTitle: "Et le trophée revient à…",
		thanksBody: "Vous nous avez confié vos idées, vos données et vos délais. Merci pour cette belle année de travail ensemble.",
		thanksWish: "Nous vous souhaitons une très belle année 2027.",
		numbersLead: "2026 en chiffres",
		numbersTitle: "Ce que l'année a donné.",
		milestonesLead: "Un moment par équipe",
		milestonesTitle: "Les moments dont nous sommes fiers.",
		stageLead: "Webinaire",
		stageTitle: "Intervenant d'un webinaire en direct.",
		outroKicker: "C'est dans la boîte",
		outroTitle: "Rendez-vous en 2027.",
		outroAccent: "Merci pour cette année.",
		outroBody: "Une idée, un processus à simplifier ou un produit à terminer pour l'an prochain ? J'ai hâte d'en parler avec vous.",
		signRole: "Fondateur, Lomon Ventures",
		shareTitle: "Ça vous a plu ? Faites-le tourner.",
		shareLabel: "Partager",
		copyLabel: "Copier le lien",
		copiedLabel: "Lien copié",
		replyTitle: "Répondre à Loïc",
		replyLabel: "Envoyer un message",
		replyMessage: "Bonjour Loïc, je viens de voir ton 2026 Wrapped !",
		ownTitle: "Envie du même Wrapped ?",
		ownBody: "Le 2026 Wrapped de votre entreprise, créé à partir de vos données : vos projets, vos clients, votre année. Vous réglez en ligne, puis on s'en occupe ensemble.",
		ownLabel: "Je veux mon Wrapped",
		ownPrice: "49 €",
		momentLink: "Lire l'histoire",
		paidTitle: "Merci, votre Wrapped est réservé !",
		paidBody: "Loïc vous contacte sous un jour ouvré pour récupérer vos données et lancer votre 2026 Wrapped.",
		ownMessage: "Bonjour Loïc, j'aimerais un 2026 Wrapped pour mon entreprise.",
		seeWork: "Voir les études de cas",
	},
	it: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped: il nostro anno in rassegna",
		seoDescription:
			"Il 2026 di Lomon Ventures: 10 clienti da ringraziare, 8 casi studio, 112.136 pratiche trasferite in sicurezza, un webinar sul management con l'IA e un SaaS tutto nostro.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Il nostro anno,",
		titleWords: ["in replay.", "costruito insieme.", "consegnato.", "condiviso."],
		tickerA: "9 clienti ✦ 8 casi studio ✦ 1 SaaS nostro ✦ 1 webinar ✦ 3 lingue ✦ ",
		tickerB: "Grazie ✦ Merci ✦ Thank you ✦ ",
		close: "Torna al sito",
		intro: "Dodici mesi passati a costruire prodotti con chi ci ha dato fiducia. Ecco il nostro anno in qualche numero, e tanti grazie.",
		scroll: "Scorri",
		chapters: ["Intro", "In numeri", "Grazie", "Momenti", "Premi", "Webinar", "2027"],
		thanksLead: "Grazie",
		thanksTitle: "A tutti i nostri team del 2026.",
		awardsLead: "I premi 2026",
		awardsWinner: "Vincitore",
		awardsMystery: "Un cliente che preferisce restare anonimo",
		awardsHint: "Continua a scorrere: i premi girano.",
		awardsTitle: "E il premio va a…",
		thanksBody: "Ci avete affidato le vostre idee, i vostri dati e le vostre scadenze. Grazie per un anno bellissimo passato a lavorare insieme.",
		thanksWish: "Vi auguriamo uno splendido 2027.",
		numbersLead: "Il 2026 in numeri",
		numbersTitle: "Il bilancio dell'anno.",
		milestonesLead: "Un momento per ogni team",
		milestonesTitle: "I momenti di cui siamo orgogliosi.",
		stageLead: "Webinar",
		stageTitle: "Relatore a un webinar in diretta.",
		outroKicker: "È tutto",
		outroTitle: "Ci vediamo nel 2027.",
		outroAccent: "Grazie per quest'anno.",
		outroBody: "Hai un'idea, un processo da semplificare o un prodotto da finire per l'anno prossimo? Mi farebbe piacere parlarne.",
		signRole: "Fondatore, Lomon Ventures",
		shareTitle: "Ti è piaciuto? Condividilo.",
		shareLabel: "Condividi",
		copyLabel: "Copia il link",
		copiedLabel: "Link copiato",
		replyTitle: "Rispondi a Loïc",
		replyLabel: "Invia un messaggio",
		replyMessage: "Ciao Loïc, ho appena visto il tuo 2026 Wrapped!",
		ownTitle: "Vuoi un Wrapped così?",
		ownBody: "Il 2026 Wrapped della tua azienda, creato dai tuoi dati: i tuoi progetti, i tuoi clienti, il tuo anno. Paghi online, poi ce ne occupiamo insieme.",
		ownLabel: "Voglio il mio Wrapped",
		ownPrice: "49 €",
		momentLink: "Leggi la storia",
		paidTitle: "Grazie, il tuo Wrapped è prenotato!",
		paidBody: "Loïc ti contatterà entro un giorno lavorativo per raccogliere i tuoi dati e iniziare il tuo 2026 Wrapped.",
		ownMessage: "Ciao Loïc, vorrei un 2026 Wrapped per la mia azienda.",
		seeWork: "Vedi i casi studio",
	},
};
