import type { SiteLocale } from "./siteContent";

export const linkedinUrl = "https://www.linkedin.com/in/lmoncany/";

export interface Recommendation {
	/** Name as shown on LinkedIn. */
	name: string;
	role: string;
	/**
	 * Verbatim from the LinkedIn recommendation (Dec 2026 export). Excerpts start
	 * or end with "…"; never edit the words, fix typos or translate.
	 */
	quote: string;
	lang: "en" | "fr";
	/** Only for people whose photo we already have permission to show. */
	photo?: string;
	/** Avatar tint for the initials fallback. */
	hue?: number;
	/** Short outcome tag shown above the quote; our words, not the recommender's. */
	highlight: Record<SiteLocale, string>;
}

/** First entry is the featured quote. Source: linkedin.com/in/lmoncany, received recommendations. */
export const recommendations: Recommendation[] = [
	{
		name: "Thierry Martino",
		highlight: { en: "CRM + website", fr: "CRM + site web", it: "CRM + sito web" },
		role: "A-Meego, Bangkok",
		quote: "Excellente collaboration. Les produits que Loic a développé pour nous fonctionne parfaitement.",
		lang: "fr",
		photo: "/images/thierry-martino.webp",
	},
	{
		name: "Teri Yu",
		highlight: { en: "Live in 2 days", fr: "En ligne en 2 jours", it: "Online in 2 giorni" },
		role: "Product @ OpenAI · Founder (exited to Kajabi)",
		quote: "Loic is a secret weapon in web dev. … It was complete in 2 days, polished with animations, and built with clean code. Couldn't be more pleased!",
		lang: "en",
		hue: 24,
	},
	{
		name: "Natacha PARISE",
		highlight: { en: "Website redesign", fr: "Refonte du site", it: "Redesign del sito" },
		role: "Chargée de communication & partenariats",
		quote: "C'est surtout sa réactivité et son sérieux qui nous ont marqués. Des échanges toujours fluides, des retours rapides, une vraie fiabilité à chaque étape.",
		lang: "fr",
		hue: 330,
	},
	{
		name: "Mathilde JEANNEROT",
		highlight: { en: "Launch rescued", fr: "Lancement sauvé", it: "Lancio salvato" },
		role: "Directrice de l'Espace City'zen Paris",
		quote: "Je recommande chaleureusement Loïc Moncany dont le travail, la réactivité, la créativité et la passion ont sauvé la mise en ligne de mon site Internet.",
		lang: "fr",
		hue: 160,
	},
	{
		name: "Guillaume Sorel",
		highlight: { en: "Partner for years", fr: "Partenaire depuis des années", it: "Partner da anni" },
		role: "Directeur associé, ALL IN APPLI SAS",
		quote: "Nous travaillons depuis des années avec Loïc et c'est toujours un plaisir renouvelé de faire appel à ses compétences et à sa disponibilité pour les projets impliquant Wordpress.",
		lang: "fr",
		hue: 220,
	},
	{
		name: "Manuel ROHAUT",
		highlight: { en: "On time, every mission", fr: "Dans les délais, à chaque mission", it: "Nei tempi, ogni missione" },
		role: "Eutonologue",
		quote: "Très à l'écoute, produisant un travail de qualité, soigné et dans les délais impartis à chaque mission que j'ai eu l'occasion de confier. Très sérieux, à recommander.",
		lang: "fr",
		hue: 270,
	},
	{
		name: "Arnaud Levy",
		highlight: { en: "Designer, developer, founder", fr: "Designer, dev, entrepreneur", it: "Designer, dev, imprenditore" },
		role: "Co-fondateur, développeur back-end @ noesya",
		quote: "Loïc est positif, efficace, pragmatique et ouvert. Il porte des projets généreux, avec des compétences de designer, de développeur, et d'entrepreneur.",
		lang: "fr",
		hue: 45,
	},
];

/** Clients named in recommendations or case studies, shown as plain wordmarks. */
/** Logos come from each company's own site or from the code we wrote for them; no logo means we had no official file. */
export const clients: { name: string; logo?: string; width?: number }[] = [
	{ name: "AFOCAL", logo: "/logos/clients/afocal.webp", width: 269 },
	{ name: "Mixologiq", logo: "/logos/clients/mixologiq.webp", width: 511 },
	{ name: "A-Meego", logo: "/logos/clients/a-meego.webp", width: 300 },
	{ name: "Hans Lucas", logo: "/logos/clients/hans-lucas.webp", width: 414 },
	{ name: "Odyssey", logo: "/logos/clients/odyssey.webp", width: 445 },
	{ name: "Dataflow", logo: "/logos/clients/dataflow.webp", width: 626 },
	{ name: "Veitura", logo: "/logos/clients/veitura.webp", width: 463 },
	{ name: "Safenet Systems", logo: "/logos/clients/safenet-systems.webp", width: 675 },
	{ name: "ALL IN APPLI" },
];

export const clientsLabel: Record<SiteLocale, string> = {
	en: "Built for",
	fr: "Construit pour",
	it: "Costruito per",
};

export const testimonialsCopy: Record<SiteLocale, { kicker: string; titleLead: string; titleAccent: string; note: string; cta: string }> = {
	en: {
		kicker: "LinkedIn recommendations",
		titleLead: "Nine people put their name on it.",
		titleAccent: "Here are a few.",
		note: "Quoted word for word from LinkedIn, in the language they were written.",
		cta: "Read them all on LinkedIn",
	},
	fr: {
		kicker: "Recommandations LinkedIn",
		titleLead: "Neuf personnes l'ont signé de leur nom.",
		titleAccent: "En voici quelques-unes.",
		note: "Citées mot pour mot depuis LinkedIn, dans leur langue d'origine.",
		cta: "Toutes les lire sur LinkedIn",
	},
	it: {
		kicker: "Raccomandazioni LinkedIn",
		titleLead: "Nove persone ci hanno messo la firma.",
		titleAccent: "Eccone alcune.",
		note: "Citate parola per parola da LinkedIn, nella lingua originale.",
		cta: "Leggile tutte su LinkedIn",
	},
};

export interface FounderCopy {
	kicker: string;
	titleLead: string;
	titleAccent: string;
	paragraphs: string[];
	belief: string;
	/** [years, role, organisation], from the LinkedIn experience section. */
	timeline: [string, string, string][];
	badge: string;
	linkedin: string;
	about: string;
	photoAlt: string;
}

export const founderCopy: Record<SiteLocale, FounderCopy> = {
	en: {
		kicker: "Who you work with",
		titleLead: "A founder-led studio.",
		titleAccent: "No handoffs.",
		paragraphs: [
			"I'm Loïc. I've spent 15 years building websites, products, businesses and communities, including six years co-running a digital agency in Malta.",
			"Today I build the tools I wish I'd had: custom software, AI and automation that fit the way your business already works, from a real estate CRM in Bangkok to cocktail machines shipped worldwide.",
		],
		belief: "“Technology should amplify people, not replace them.”",
		timeline: [
			["2026", "Founder", "Lomon Ventures"],
			["2023 →", "Founder", "French Touch Malta"],
			["2020–25", "Co-founder", "Flowr Agency"],
			["2018–22", "Coliving manager", "CoCoHub Malta"],
			["2010–20", "Independent developer", "Iclick"],
		],
		badge: "Based in Malta · EN, FR, IT",
		linkedin: "Connect on LinkedIn",
		about: "More about me",
		photoAlt: "Loïc Moncany, founder of Lomon Ventures",
	},
	fr: {
		kicker: "Avec qui vous travaillez",
		titleLead: "Un studio mené par son fondateur.",
		titleAccent: "Aucun intermédiaire.",
		paragraphs: [
			"Je suis Loïc. Depuis 15 ans, je construis des sites, des produits, des entreprises et des communautés, dont six ans à codiriger une agence digitale à Malte.",
			"Aujourd'hui, je construis les outils que j'aurais aimé avoir : logiciels sur mesure, IA et automatisations adaptés à la façon dont votre entreprise fonctionne déjà, d'un CRM immobilier à Bangkok à des machines à cocktails distribuées dans le monde entier.",
		],
		belief: "« La technologie doit amplifier les humains, pas les remplacer. »",
		timeline: [
			["2026", "Fondateur", "Lomon Ventures"],
			["2023 →", "Fondateur", "French Touch Malta"],
			["2020–25", "Cofondateur", "Flowr Agency"],
			["2018–22", "Coliving manager", "CoCoHub Malta"],
			["2010–20", "Développeur indépendant", "Iclick"],
		],
		badge: "Basé à Malte · FR, EN, IT",
		linkedin: "Me suivre sur LinkedIn",
		about: "En savoir plus",
		photoAlt: "Loïc Moncany, fondateur de Lomon Ventures",
	},
	it: {
		kicker: "Con chi lavori",
		titleLead: "Uno studio guidato dal fondatore.",
		titleAccent: "Nessun passaggio di mano.",
		paragraphs: [
			"Sono Loïc. Da 15 anni costruisco siti, prodotti, aziende e community, di cui sei anni alla guida di un'agenzia digitale a Malta.",
			"Oggi costruisco gli strumenti che avrei voluto avere: software su misura, AI e automazioni che si adattano a come la tua azienda lavora già, da un CRM immobiliare a Bangkok a macchine per cocktail distribuite in tutto il mondo.",
		],
		belief: "“La tecnologia deve amplificare le persone, non sostituirle.”",
		timeline: [
			["2026", "Fondatore", "Lomon Ventures"],
			["2023 →", "Fondatore", "French Touch Malta"],
			["2020–25", "Co-fondatore", "Flowr Agency"],
			["2018–22", "Coliving manager", "CoCoHub Malta"],
			["2010–20", "Sviluppatore indipendente", "Iclick"],
		],
		badge: "Basato a Malta · IT, EN, FR",
		linkedin: "Seguimi su LinkedIn",
		about: "Di più su di me",
		photoAlt: "Loïc Moncany, fondatore di Lomon Ventures",
	},
};

export interface ProductCopy {
	kicker: string;
	titleLead: string;
	titleAccent: string;
	sub: string;
	eyebrow: string;
	name: string;
	tagline: string;
	body: string;
	points: string[];
	price: string;
	cta: string;
	imageAlt: string;
}

/** est8.app, the studio's own SaaS. Facts mirror est8.app (Dec 2026). */
export const est8Copy: Record<SiteLocale, ProductCopy> = {
	en: {
		kicker: "Our own product",
		titleLead: "We don't only build for clients.",
		titleAccent: "We run our own SaaS.",
		sub: "Building and selling our own product keeps us honest about scope, cost and what users actually do.",
		eyebrow: "est8.app · AI for real estate agents",
		name: "est8",
		tagline: "Every agent deserves an agent.",
		body: "An AI agent that answers every lead on WhatsApp, email and portals, books viewings, updates the agency's CRM and sends a morning brief. It grew out of the CRMs we built for agencies like A-Meego.",
		points: ["Works inside ChatGPT and Claude", "Plugs into HubSpot, Follow Up Boss, GoHighLevel and more", "Mobile app, voice notes, team pipeline", "English and French"],
		price: "€49 per agent per month",
		cta: "Visit est8.app",
		imageAlt: "est8 on mobile: morning brief, WhatsApp reply, agent chat, pipeline and voice note",
	},
	fr: {
		kicker: "Notre propre produit",
		titleLead: "Nous ne construisons pas que pour les clients.",
		titleAccent: "Nous éditons notre propre SaaS.",
		sub: "Construire et vendre notre propre produit nous garde lucides sur le périmètre, les coûts et ce que font vraiment les utilisateurs.",
		eyebrow: "est8.app · IA pour agents immobiliers",
		name: "est8",
		tagline: "Chaque agent mérite un agent.",
		body: "Un agent IA qui répond à chaque lead sur WhatsApp, e-mail et portails, planifie les visites, met à jour le CRM de l'agence et envoie un brief chaque matin. Il est né des CRM que nous avons construits pour des agences comme A-Meego.",
		points: ["Fonctionne dans ChatGPT et Claude", "Se branche sur HubSpot, Follow Up Boss, GoHighLevel et plus", "App mobile, notes vocales, pipeline d'équipe", "Français et anglais"],
		price: "49 € par agent et par mois",
		cta: "Découvrir est8.app",
		imageAlt: "est8 sur mobile : brief du matin, réponse WhatsApp, agent, pipeline et note vocale",
	},
	it: {
		kicker: "Il nostro prodotto",
		titleLead: "Non costruiamo solo per i clienti.",
		titleAccent: "Gestiamo il nostro SaaS.",
		sub: "Costruire e vendere un nostro prodotto ci tiene onesti su scope, costi e su cosa fanno davvero gli utenti.",
		eyebrow: "est8.app · AI per agenti immobiliari",
		name: "est8",
		tagline: "Ogni agente merita un agente.",
		body: "Un agente AI che risponde a ogni lead su WhatsApp, email e portali, prenota le visite, aggiorna il CRM dell'agenzia e invia un brief ogni mattina. È nato dai CRM che abbiamo costruito per agenzie come A-Meego.",
		points: ["Funziona dentro ChatGPT e Claude", "Si collega a HubSpot, Follow Up Boss, GoHighLevel e altri", "App mobile, note vocali, pipeline del team", "Inglese e francese"],
		price: "49 € per agente al mese",
		cta: "Scopri est8.app",
		imageAlt: "est8 su mobile: brief del mattino, risposta WhatsApp, agente, pipeline e nota vocale",
	},
};
