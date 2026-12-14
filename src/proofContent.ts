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
}

/** First entry is the featured quote. Source: linkedin.com/in/lmoncany, received recommendations. */
export const recommendations: Recommendation[] = [
	{
		name: "Thierry Martino",
		role: "Designer / Owner at SoulFetish · A-Meego, Bangkok",
		quote: "Excellente collaboration. Les produits que Loic a développé pour nous fonctionne parfaitement.",
		lang: "fr",
		photo: "/images/thierry-martino.webp",
	},
	{
		name: "Teri Yu",
		role: "Product @ OpenAI · Founder (exited to Kajabi)",
		quote: "Loic is a secret weapon in web dev. … It was complete in 2 days, polished with animations, and built with clean code. Couldn't be more pleased!",
		lang: "en",
		hue: 24,
	},
	{
		name: "Natacha PARISE",
		role: "Chargée de communication & partenariats",
		quote: "C'est surtout sa réactivité et son sérieux qui nous ont marqués. Des échanges toujours fluides, des retours rapides, une vraie fiabilité à chaque étape.",
		lang: "fr",
		hue: 330,
	},
	{
		name: "Mathilde JEANNEROT",
		role: "Directrice de l'Espace City'zen Paris",
		quote: "Je recommande chaleureusement Loïc Moncany dont le travail, la réactivité, la créativité et la passion ont sauvé la mise en ligne de mon site Internet.",
		lang: "fr",
		hue: 160,
	},
	{
		name: "Guillaume Sorel",
		role: "Directeur associé, ALL IN APPLI SAS",
		quote: "Nous travaillons depuis des années avec Loïc et c'est toujours un plaisir renouvelé de faire appel à ses compétences et à sa disponibilité pour les projets impliquant Wordpress.",
		lang: "fr",
		hue: 220,
	},
	{
		name: "Manuel ROHAUT",
		role: "Eutonologue",
		quote: "Très à l'écoute, produisant un travail de qualité, soigné et dans les délais impartis à chaque mission que j'ai eu l'occasion de confier. Très sérieux, à recommander.",
		lang: "fr",
		hue: 270,
	},
	{
		name: "Arnaud Levy",
		role: "Co-fondateur, développeur back-end @ noesya",
		quote: "Loïc est positif, efficace, pragmatique et ouvert. Il porte des projets généreux, avec des compétences de designer, de développeur, et d'entrepreneur.",
		lang: "fr",
		hue: 45,
	},
];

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
		titleLead: "One founder-developer.",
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
		titleLead: "Un fondateur-développeur.",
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
		titleLead: "Un founder-developer.",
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
