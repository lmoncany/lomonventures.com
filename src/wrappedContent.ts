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

/** The teams we built with in 2026, thanked together: alphabetical, no ranking. */
export const thanked: { name: string; slug?: CaseSlug; url?: string }[] = [
	{ name: "A-Meego", slug: "a-meego" },
	{ name: "AFOCAL", slug: "afocal" },
	{ name: "Dataflow", slug: "dataflow" },
	{ name: "Hans Lucas / MDALL", slug: "hans-lucas" },
	{ name: "ListingVid", slug: "listingvid" },
	{ name: "Mixologiq", slug: "mixologiq" },
	{ name: "Odyssey", slug: "odyssey" },
	{ name: "SafeNet Systems", url: "https://safenet-systems.fr/" },
	{ name: "Veitura" },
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
	titleAccent: string;
	titleWords: string[];
	tickerA: string;
	tickerB: string;
	close: string;
	intro: string;
	scroll: string;
	chapters: string[];
	commitsLead: string;
	commitsLabel: string;
	commitsNote: (repos: string) => string;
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
	outroStats: [string, string][];
	seeWork: string;
	talk: string;
}

export const wrappedCopy: Record<SiteLocale, WrappedCopy> = {
	en: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped: our year in review",
		seoDescription:
			"Lomon Ventures' 2026, played back: 2,793 commits across 32 repositories, 8 case studies, 112,136 records migrated, a C2PA conformance approval and a SaaS of our own.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Our year,",
		titleAccent: "played back.",
		titleWords: ["played back.", "shipped.", "deployed.", "debugged."],
		tickerA: "2,793 commits ✦ 32 repositories ✦ 8 case studies ✦ 3 languages ✦ ",
		tickerB: "Build ✦ Ship ✦ Verify ✦ Repeat ✦ ",
		close: "Back to the site",
		intro: "Twelve months of building, counted from the git history and the projects themselves. Every number on this page is verified.",
		scroll: "Scroll to play",
		chapters: ["Intro", "Commits", "Thank you", "Biggest import", "Milestones", "On stage", "2027"],
		commitsLead: "First, the volume.",
		commitsLabel: "commits pushed in 2026",
		commitsNote: (repos) => `Across ${repos} repositories, from January 1 to December 14.`,
		thanksLead: "Thank you",
		thanksTitle: "To every team that built with us this year.",
		thanksBody: "Clients, partners, early users: you trusted us with your workflows, your data and your deadlines. Thank you for the year.",
		thanksWish: "Wishing you a wonderful 2027.",
		recordsLead: "The biggest single move",
		recordsLabel: "historical AFOCAL transactions imported and verified",
		recordsNote: "Years of registrations and payments moved into the new registration API, then checked one by one against the legacy system.",
		milestonesLead: "Moments of the year",
		milestonesTitle: "Firsts, launches and approvals.",
		milestones: [
			{ value: "C2PA 2.4", label: "Conformance approval, Assurance Level 1, for JPEG claims", project: "Dataflow", slug: "dataflow" },
			{ value: "v0.8.15", label: "Release of the Hans Lucas portfolio app, iOS and Android", project: "Hans Lucas", slug: "hans-lucas" },
			{ value: "€49", label: "per agent per month: est8, our own SaaS, is live with a 7-day trial", project: "est8", slug: "est8" },
			{ value: "Dec 15", label: "Dataflow's public opening", project: "Dataflow", slug: "dataflow" },
		],
		stageLead: "Off the keyboard",
		stageTitle: "On stage this year.",
		outroKicker: "That's a wrap",
		outroTitle: "See you in 2027.",
		outroAccent: "Bring the next project.",
		outroBody: "Have a workflow, an idea or a half-built product? You talk to the person who will build it.",
		outroStats: [
			["8", "case studies"],
			["32", "repositories"],
			["1", "SaaS of our own"],
			["3", "languages on this site"],
		],
		seeWork: "See the case studies",
		talk: "Start a project",
	},
	fr: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped : notre année en revue",
		seoDescription:
			"L'année 2026 de Lomon Ventures, rejouée : 2 793 commits sur 32 dépôts, 8 études de cas, 112 136 enregistrements migrés, une approbation C2PA et notre propre SaaS.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Notre année,",
		titleAccent: "rejouée.",
		titleWords: ["rejouée.", "livrée.", "déployée.", "codée."],
		tickerA: "2 793 commits ✦ 32 dépôts ✦ 8 études de cas ✦ 3 langues ✦ ",
		tickerB: "Construire ✦ Livrer ✦ Vérifier ✦ Recommencer ✦ ",
		close: "Retour au site",
		intro: "Douze mois de construction, comptés à partir de l'historique git et des projets eux-mêmes. Chaque chiffre de cette page est vérifié.",
		scroll: "Faites défiler",
		chapters: ["Intro", "Commits", "Merci", "Plus gros import", "Temps forts", "Sur scène", "2027"],
		commitsLead: "D'abord, le volume.",
		commitsLabel: "commits poussés en 2026",
		commitsNote: (repos) => `Sur ${repos} dépôts, du 1er janvier au 14 décembre.`,
		thanksLead: "Merci",
		thanksTitle: "À chaque équipe qui a construit avec nous cette année.",
		thanksBody: "Clients, partenaires, premiers utilisateurs : vous nous avez confié vos workflows, vos données et vos échéances. Merci pour cette année.",
		thanksWish: "Nous vous souhaitons une merveilleuse année 2027.",
		recordsLead: "Le plus gros déplacement",
		recordsLabel: "transactions historiques de l'AFOCAL importées et vérifiées",
		recordsNote: "Des années d'inscriptions et de paiements déplacées dans la nouvelle API d'inscription, puis vérifiées une à une avec le système existant.",
		milestonesLead: "Les moments de l'année",
		milestonesTitle: "Premières, lancements et approbations.",
		milestones: [
			{ value: "C2PA 2.4", label: "Approbation de conformité, niveau d'assurance 1, pour les claims JPEG", project: "Dataflow", slug: "dataflow" },
			{ value: "v0.8.15", label: "Version de l'app de portfolio Hans Lucas, iOS et Android", project: "Hans Lucas", slug: "hans-lucas" },
			{ value: "49 €", label: "par agent et par mois : est8, notre propre SaaS, est en ligne avec 7 jours d'essai", project: "est8", slug: "est8" },
			{ value: "15 déc.", label: "Ouverture publique de Dataflow", project: "Dataflow", slug: "dataflow" },
		],
		stageLead: "Loin du clavier",
		stageTitle: "Sur scène cette année.",
		outroKicker: "C'est dans la boîte",
		outroTitle: "Rendez-vous en 2027.",
		outroAccent: "Apportez le prochain projet.",
		outroBody: "Un workflow, une idée ou un produit à moitié construit ? Vous parlez à la personne qui va le construire.",
		outroStats: [
			["8", "études de cas"],
			["32", "dépôts"],
			["1", "SaaS maison"],
			["3", "langues sur ce site"],
		],
		seeWork: "Voir les études de cas",
		talk: "Lancer un projet",
	},
	it: {
		nav: "2026 Wrapped",
		seoTitle: "2026 Wrapped: il nostro anno in rassegna",
		seoDescription:
			"Il 2026 di Lomon Ventures, riavvolto: 2.793 commit su 32 repository, 8 casi studio, 112.136 record migrati, un'approvazione C2PA e un SaaS nostro.",
		kicker: "Lomon Ventures · 2026 Wrapped",
		title: "Il nostro anno,",
		titleAccent: "riavvolto.",
		titleWords: ["riavvolto.", "consegnato.", "rilasciato.", "programmato."],
		tickerA: "2.793 commit ✦ 32 repository ✦ 8 casi studio ✦ 3 lingue ✦ ",
		tickerB: "Costruire ✦ Consegnare ✦ Verificare ✦ Ripetere ✦ ",
		close: "Torna al sito",
		intro: "Dodici mesi di sviluppo, contati dalla cronologia git e dai progetti stessi. Ogni numero in questa pagina è verificato.",
		scroll: "Scorri per iniziare",
		chapters: ["Intro", "Commit", "Grazie", "Import più grande", "Momenti", "Sul palco", "2027"],
		commitsLead: "Prima di tutto, il volume.",
		commitsLabel: "commit pubblicati nel 2026",
		commitsNote: (repos) => `Su ${repos} repository, dal 1° gennaio al 14 dicembre.`,
		thanksLead: "Grazie",
		thanksTitle: "A ogni team che ha costruito con noi quest'anno.",
		thanksBody: "Clienti, partner, primi utenti: ci avete affidato i vostri workflow, i vostri dati e le vostre scadenze. Grazie per quest'anno.",
		thanksWish: "Vi auguriamo uno splendido 2027.",
		recordsLead: "Lo spostamento più grande",
		recordsLabel: "transazioni storiche AFOCAL importate e verificate",
		recordsNote: "Anni di iscrizioni e pagamenti spostati nella nuova API di iscrizione, poi verificati uno per uno con il sistema esistente.",
		milestonesLead: "I momenti dell'anno",
		milestonesTitle: "Prime volte, lanci e approvazioni.",
		milestones: [
			{ value: "C2PA 2.4", label: "Approvazione di conformità, livello di garanzia 1, per i claim JPEG", project: "Dataflow", slug: "dataflow" },
			{ value: "v0.8.15", label: "Release dell'app portfolio Hans Lucas, iOS e Android", project: "Hans Lucas", slug: "hans-lucas" },
			{ value: "49 €", label: "per agente al mese: est8, il nostro SaaS, è online con 7 giorni di prova", project: "est8", slug: "est8" },
			{ value: "15 dic", label: "Apertura pubblica di Dataflow", project: "Dataflow", slug: "dataflow" },
		],
		stageLead: "Lontano dalla tastiera",
		stageTitle: "Sul palco quest'anno.",
		outroKicker: "È tutto",
		outroTitle: "Ci vediamo nel 2027.",
		outroAccent: "Porta il prossimo progetto.",
		outroBody: "Un workflow, un'idea o un prodotto a metà? Parli con la persona che lo costruirà.",
		outroStats: [
			["8", "casi studio"],
			["32", "repository"],
			["1", "SaaS nostro"],
			["3", "lingue su questo sito"],
		],
		seeWork: "Vedi i casi studio",
		talk: "Inizia un progetto",
	},
};
