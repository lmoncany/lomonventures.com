import type { SiteLocale } from "./siteContent";
import type { CaseSlug } from "./workContent";

/**
 * "2026 Wrapped": the studio's year in review at /wrapped.
 * Sources: the 2026 portfolio inventory (git histories, Jan 1 – Dec 14, 2026)
 * and the verified figures already used on the case-study pages.
 * No traffic, adoption, revenue or time-saved figures.
 */

type L = Record<SiteLocale, string>;

export const wrappedFigures = {
	commits: 2793,
	repos: 32,
	afocalRecords: 112136,
	caseStudies: 8,
};

/** The teams we built with in 2026, thanked together: alphabetical, no ranking. Logos as on the homepage. */
export const thanked: { name: string; logo?: string; width?: number; slug?: CaseSlug; url?: string }[] = [
	{ name: "A-Meego", logo: "/logos/clients/a-meego.webp", width: 300, slug: "a-meego" },
	{ name: "AFOCAL", logo: "/logos/clients/afocal.webp", width: 269, slug: "afocal" },
	{ name: "ALL IN APPLI" },
	{ name: "Dataflow", logo: "/logos/clients/dataflow.webp", width: 626, slug: "dataflow" },
	{ name: "Hans Lucas", logo: "/logos/clients/hans-lucas.webp", width: 414, slug: "hans-lucas" },
	{ name: "Mixologiq", logo: "/logos/clients/mixologiq.webp", width: 511, slug: "mixologiq" },
	{ name: "Odyssey", logo: "/logos/clients/odyssey.webp", width: 445, slug: "odyssey" },
	{ name: "Safenet Systems", logo: "/logos/clients/safenet-systems.webp", width: 675, url: "https://safenet-systems.fr/" },
	{ name: "Veitura", logo: "/logos/clients/veitura.webp", width: 463 },
];

export interface Talk {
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
		confirmed: true,
		title: { en: "Manager avec l'IA : l'humain, les limites, les bons réflexes", fr: "Manager avec l'IA : l'humain, les limites, les bons réflexes", it: "Manager avec l'IA : l'humain, les limites, les bons réflexes" },
		titleLang: "fr",
		host: "Ciel Learning · Les Rencontres À Ciel Ouvert",
		date: { en: "December 8, 2026 · live", fr: "8 décembre 2026 · en direct", it: "8 dicembre 2026 · in diretta" },
		format: { en: "Live webinar · Speaker", fr: "Webinaire en direct · Intervenant", it: "Webinar in diretta · Relatore" },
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
	commitsLead: string;
	commitsLabel: string;
	commitsNote: string;
	thanksLead: string;
	thanksTitle: string;
	thanksBody: string;
	thanksWish: string;
	recordsLead: string;
	recordsLabel: string;
	recordsNote: string;
	milestonesLead: string;
	milestonesTitle: string;
	milestones: { value: string; label: string; project: string; slug: CaseSlug }[];
	stageLead: string;
	stageTitle: string;
	outroKicker: string;
	outroTitle: string;
	outroAccent: string;
	outroBody: string;
	signRole: string;
	outroStats: [string, string][];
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
	ownMessage: string;
	seeWork: string;
}

export const wrappedCopy: Record<SiteLocale, WrappedCopy> = {
	en: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped: our year in review",
		seoDescription:
			"Lomon Ventures' 2026 in review: 9 clients to thank, 8 projects told as case studies, 112,136 records moved safely, a talk on managing with AI, and a SaaS of our own.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Our year,",
		titleWords: ["played back.", "built together.", "shipped.", "shared."],
		tickerA: "9 clients ✦ 8 case studies ✦ 1 SaaS of our own ✦ 1 talk ✦ 3 languages ✦ ",
		tickerB: "Thank you ✦ Merci ✦ Grazie ✦ ",
		close: "Back to the site",
		intro: "Twelve months of building products with the people who trusted us. Here is our year in a few numbers, and a lot of thanks.",
		scroll: "Scroll to play",
		chapters: ["Intro", "The year", "Thank you", "Biggest move", "Highlights", "On stage", "2027"],
		commitsLead: "First, the work.",
		commitsLabel: "changes shipped in 2026",
		commitsNote: "Small steps that add up: every one of them moved a client's product forward.",
		thanksLead: "Thank you",
		thanksTitle: "To every team that built with us this year.",
		thanksBody: "You trusted us with your ideas, your data and your deadlines. Thank you for a wonderful year of working together.",
		thanksWish: "Wishing you a wonderful 2027.",
		recordsLead: "The biggest move of the year",
		recordsLabel: "past registrations and payments moved to AFOCAL's new system",
		recordsNote: "Years of history, carried over safely and checked one by one, so nothing was lost along the way.",
		milestonesLead: "Highlights",
		milestonesTitle: "The moments we're proud of.",
		milestones: [
			{ value: "C2PA", label: "Dataflow was approved to add verified origin information (Content Credentials) to photos.", project: "Dataflow", slug: "dataflow" },
			{ value: "iOS + Android", label: "The Hans Lucas photographers now carry their portfolio in their pocket.", project: "Hans Lucas", slug: "hans-lucas" },
			{ value: "€49", label: "est8, our own software for real estate agents, opened to customers.", project: "est8", slug: "est8" },
			{ value: "Dec 15", label: "Dataflow opens to the public.", project: "Dataflow", slug: "dataflow" },
		],
		stageLead: "Away from the screen",
		stageTitle: "On stage this year.",
		outroKicker: "That's a wrap",
		outroTitle: "See you in 2027.",
		outroAccent: "Thank you for this year.",
		outroBody: "If you have an idea, a workflow or a half-built product for next year, I'd love to hear about it.",
		signRole: "Founder, Lomon Ventures",
		outroStats: [
			["9", "clients to thank"],
			["8", "case studies"],
			["1", "SaaS of our own"],
			["1", "talk"],
		],
		shareTitle: "Liked it? Pass it on.",
		shareLabel: "Share",
		copyLabel: "Copy link",
		copiedLabel: "Link copied",
		replyTitle: "Reply to Loïc",
		replyLabel: "Send a message",
		replyMessage: "Hi Loïc, I just saw your 2026 Wrapped!",
		ownTitle: "Want a Wrapped like this?",
		ownBody: "We can build your company's own 2026 Wrapped from your data: your projects, your clients, your year.",
		ownLabel: "Get my Wrapped",
		ownMessage: "Hi Loïc, I'd like a 2026 Wrapped for my company.",
		seeWork: "See the case studies",
	},
	fr: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped : notre année en revue",
		seoDescription:
			"L'année 2026 de Lomon Ventures : 9 clients à remercier, 8 études de cas, 112 136 dossiers transférés en toute sécurité, une conférence sur le management avec l'IA et notre propre SaaS.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Notre année,",
		titleWords: ["en replay.", "construite ensemble.", "livrée.", "partagée."],
		tickerA: "9 clients ✦ 8 études de cas ✦ 1 SaaS maison ✦ 1 conférence ✦ 3 langues ✦ ",
		tickerB: "Merci ✦ Thank you ✦ Grazie ✦ ",
		close: "Retour au site",
		intro: "Douze mois à construire des produits avec celles et ceux qui nous ont fait confiance. Voici notre année en quelques chiffres, et beaucoup de mercis.",
		scroll: "Faites défiler",
		chapters: ["Intro", "L'année", "Merci", "Le grand chantier", "Temps forts", "Sur scène", "2027"],
		commitsLead: "D'abord, le travail.",
		commitsLabel: "modifications livrées en 2026",
		commitsNote: "De petits pas qui s'additionnent : chacun a fait avancer le produit d'un client.",
		thanksLead: "Merci",
		thanksTitle: "À toutes les équipes qui ont construit avec nous cette année.",
		thanksBody: "Vous nous avez confié vos idées, vos données et vos délais. Merci pour cette belle année de travail ensemble.",
		thanksWish: "Nous vous souhaitons une très belle année 2027.",
		recordsLead: "Le grand chantier de l'année",
		recordsLabel: "inscriptions et paiements passés transférés vers le nouveau système de l'AFOCAL",
		recordsNote: "Des années d'historique reprises en toute sécurité et vérifiées une par une, sans rien perdre en route.",
		milestonesLead: "Temps forts",
		milestonesTitle: "Les moments dont nous sommes fiers.",
		milestones: [
			{ value: "C2PA", label: "Dataflow a été homologué pour ajouter aux photos une origine vérifiable (Content Credentials).", project: "Dataflow", slug: "dataflow" },
			{ value: "iOS + Android", label: "Les photographes de Hans Lucas ont désormais leur portfolio dans la poche.", project: "Hans Lucas", slug: "hans-lucas" },
			{ value: "49 €", label: "est8, notre logiciel pour les agents immobiliers, est ouvert aux clients.", project: "est8", slug: "est8" },
			{ value: "15 déc.", label: "Dataflow ouvre au public.", project: "Dataflow", slug: "dataflow" },
		],
		stageLead: "Loin de l'écran",
		stageTitle: "Sur scène cette année.",
		outroKicker: "C'est dans la boîte",
		outroTitle: "Rendez-vous en 2027.",
		outroAccent: "Merci pour cette année.",
		outroBody: "Une idée, un processus à simplifier ou un produit à terminer pour l'an prochain ? J'ai hâte d'en parler avec vous.",
		signRole: "Fondateur, Lomon Ventures",
		outroStats: [
			["9", "clients à remercier"],
			["8", "études de cas"],
			["1", "SaaS maison"],
			["1", "conférence"],
		],
		shareTitle: "Ça vous a plu ? Faites-le tourner.",
		shareLabel: "Partager",
		copyLabel: "Copier le lien",
		copiedLabel: "Lien copié",
		replyTitle: "Répondre à Loïc",
		replyLabel: "Envoyer un message",
		replyMessage: "Bonjour Loïc, je viens de voir ton 2026 Wrapped !",
		ownTitle: "Envie du même Wrapped ?",
		ownBody: "Nous pouvons créer le 2026 Wrapped de votre entreprise à partir de vos données : vos projets, vos clients, votre année.",
		ownLabel: "Je veux mon Wrapped",
		ownMessage: "Bonjour Loïc, j'aimerais un 2026 Wrapped pour mon entreprise.",
		seeWork: "Voir les études de cas",
	},
	it: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped: il nostro anno in rassegna",
		seoDescription:
			"Il 2026 di Lomon Ventures: 9 clienti da ringraziare, 8 casi studio, 112.136 pratiche trasferite in sicurezza, un intervento sul management con l'IA e un SaaS tutto nostro.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Il nostro anno,",
		titleWords: ["in replay.", "costruito insieme.", "consegnato.", "condiviso."],
		tickerA: "9 clienti ✦ 8 casi studio ✦ 1 SaaS nostro ✦ 1 intervento ✦ 3 lingue ✦ ",
		tickerB: "Grazie ✦ Merci ✦ Thank you ✦ ",
		close: "Torna al sito",
		intro: "Dodici mesi passati a costruire prodotti con chi ci ha dato fiducia. Ecco il nostro anno in qualche numero, e tanti grazie.",
		scroll: "Scorri",
		chapters: ["Intro", "L'anno", "Grazie", "Il grande trasloco", "Momenti", "Sul palco", "2027"],
		commitsLead: "Prima di tutto, il lavoro.",
		commitsLabel: "modifiche consegnate nel 2026",
		commitsNote: "Piccoli passi che si sommano: ognuno ha fatto avanzare il prodotto di un cliente.",
		thanksLead: "Grazie",
		thanksTitle: "A tutti i team che hanno costruito con noi quest'anno.",
		thanksBody: "Ci avete affidato le vostre idee, i vostri dati e le vostre scadenze. Grazie per un anno bellissimo passato a lavorare insieme.",
		thanksWish: "Vi auguriamo uno splendido 2027.",
		recordsLead: "Il grande trasloco dell'anno",
		recordsLabel: "iscrizioni e pagamenti passati trasferiti nel nuovo sistema di AFOCAL",
		recordsNote: "Anni di storico trasferiti in sicurezza e controllati uno per uno, senza perdere nulla per strada.",
		milestonesLead: "Momenti",
		milestonesTitle: "I momenti di cui siamo orgogliosi.",
		milestones: [
			{ value: "C2PA", label: "Dataflow è stato approvato per aggiungere alle foto un'origine verificabile (Content Credentials).", project: "Dataflow", slug: "dataflow" },
			{ value: "iOS + Android", label: "I fotografi di Hans Lucas ora hanno il loro portfolio in tasca.", project: "Hans Lucas", slug: "hans-lucas" },
			{ value: "49 €", label: "est8, il nostro software per agenti immobiliari, è aperto ai clienti.", project: "est8", slug: "est8" },
			{ value: "15 dic", label: "Dataflow apre al pubblico.", project: "Dataflow", slug: "dataflow" },
		],
		stageLead: "Lontano dallo schermo",
		stageTitle: "Sul palco quest'anno.",
		outroKicker: "È tutto",
		outroTitle: "Ci vediamo nel 2027.",
		outroAccent: "Grazie per quest'anno.",
		outroBody: "Hai un'idea, un processo da semplificare o un prodotto da finire per l'anno prossimo? Mi farebbe piacere parlarne.",
		signRole: "Fondatore, Lomon Ventures",
		outroStats: [
			["9", "clienti da ringraziare"],
			["8", "casi studio"],
			["1", "SaaS nostro"],
			["1", "intervento"],
		],
		shareTitle: "Ti è piaciuto? Condividilo.",
		shareLabel: "Condividi",
		copyLabel: "Copia il link",
		copiedLabel: "Link copiato",
		replyTitle: "Rispondi a Loïc",
		replyLabel: "Invia un messaggio",
		replyMessage: "Ciao Loïc, ho appena visto il tuo 2026 Wrapped!",
		ownTitle: "Vuoi un Wrapped così?",
		ownBody: "Possiamo creare il 2026 Wrapped della tua azienda partendo dai tuoi dati: i tuoi progetti, i tuoi clienti, il tuo anno.",
		ownLabel: "Voglio il mio Wrapped",
		ownMessage: "Ciao Loïc, vorrei un 2026 Wrapped per la mia azienda.",
		seeWork: "Vedi i casi studio",
	},
};
