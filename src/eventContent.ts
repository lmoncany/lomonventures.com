/**
 * "Grandir avec l'IA", 1re édition: a three-hour online conference on AI,
 * children and education, for parents, teachers and every adult around a child.
 * French only: the audience is French-speaking (/fr/grandir-avec-l-ia; the EN
 * and IT paths redirect there in the Caddyfile). Unlisted: noindex, no sitemap.
 *
 * Still to confirm before announcing it widely: the date (eventDate), the ticket
 * link (ticketUrl), the community link (communityUrl), what the ticket includes
 * (ticket.includes), and each speaker (speakers[].confirmed).
 *
 * Photos in /images/grandir/ are AI-generated (Gemini 3 Pro Image): no real people.
 */

/** ISO date and time of the live session, once fixed. While null the page says "date announced soon". */
export const eventDate: string | null = null;

/** Ticket checkout (Stripe Payment Link, Luma, Eventbrite…). Until set, an email Loïc answers by hand. */
export const ticketUrl: string | null = null;

/** Where the community lives (WhatsApp group, Circle, Discord…). Until set, an email. */
export const communityUrl: string | null = null;

export const ticketPrice = "15\u00a0€";

export interface Speaker {
	name: string;
	org?: string;
	photo?: string;
	logo?: { src: string; width: number; height: number };
	initials?: string;
	role: string;
	talk?: string;
	/** False until the speaker has said yes. */
	confirmed: boolean;
	/** A seat still to fill: shown as "announced soon". */
	open?: boolean;
}

export const speakers: Speaker[] = [
	{
		name: "Loïc Moncany",
		org: "Lomon Ventures",
		photo: "/images/loic-moncany.webp",
		role: "Hôte de la conférence",
		talk: "L'IA expliquée en 15 minutes à ceux qui n'ont pas le temps",
		confirmed: true,
	},
	{
		name: "AFOCAL",
		org: "Formation des animateurs",
		logo: { src: "/logos/clients/afocal.webp", width: 269, height: 120 },
		role: "Colos et centres de loisirs",
		talk: "Encadrer des enfants à l'heure de l'IA",
		confirmed: false,
	},
	{
		name: "Arnaud Muller · Stefan Mühlemann",
		org: "Ciel Learning",
		initials: "CL",
		role: "Apprentissage et formation",
		talk: "Apprendre avec l'IA sans arrêter de réfléchir",
		confirmed: false,
	},
	{ name: "Un·e psychologue de l'enfance", role: "Écrans, émotions, relations", open: true, confirmed: false },
	{ name: "Un·e professeur·e de collège", role: "Ce qui se passe en classe", open: true, confirmed: false },
	{ name: "Des ados", role: "Leur usage, sans filtre", open: true, confirmed: false },
];

export interface Talk {
	at: string;
	title: string;
	text: string;
	who?: string;
	kind?: "talk" | "pause" | "live";
}

export interface Act {
	num: string;
	name: string;
	line: string;
	talks: Talk[];
}

export const program: Act[] = [
	{
		num: "I",
		name: "Comprendre",
		line: "Où on en est vraiment",
		talks: [
			{ at: "0:00", title: "Bienvenue à la 1re édition", text: "Pourquoi cette conférence, comment poser vos questions, et ce que vous emporterez à la fin.", who: "Loïc Moncany", kind: "live" },
			{ at: "0:05", title: "L'IA expliquée en 15 minutes à ceux qui n'ont pas le temps", text: "ChatGPT, Gemini, Snapchat My AI\u00a0: ce que c'est, ce que ça sait faire, et là où ça se trompe. Sans un mot de jargon.", who: "Loïc Moncany" },
			{ at: "0:20", title: "Ce que votre enfant fait vraiment avec l'IA (et ne vous dit pas)", text: "Devoirs, conseils de cœur, photos retouchées, conversations tard le soir\u00a0: des ados racontent leur quotidien.", who: "Des ados" },
		],
	},
	{
		num: "II",
		name: "Protéger",
		line: "Les vrais risques, sans panique",
		talks: [
			{ at: "0:35", title: "Compagnons virtuels, deepfakes, harcèlement\u00a0: les vrais dangers", text: "Ce qui doit vraiment vous inquiéter, ce qui est exagéré, et les signaux à repérer chez votre enfant." },
			{ at: "0:50", title: "À quel âge\u00a0? Le guide par tranche d'âge", text: "3-6 ans, 7-11 ans, 12-15 ans, 16 ans et plus\u00a0: ce qu'on peut autoriser, accompagner ou repousser, étape par étape." },
			{ at: "1:05", title: "Ses photos, ses données\u00a0: reprendre la main", text: "Ce que les applications gardent sur nos enfants, et les cinq réglages à faire ce soir sur leur téléphone." },
			{ at: "1:20", title: "Pause et questions du chat", text: "On souffle, et on répond en direct aux premières questions.", kind: "pause" },
		],
	},
	{
		num: "III",
		name: "Apprendre",
		line: "L'école, les devoirs, les colos",
		talks: [
			{ at: "1:30", title: "ChatGPT fait ses devoirs\u00a0: tricher ou apprendre autrement\u00a0?", text: "Ce que voient les professeurs en classe, et comment faire de l'IA un répétiteur plutôt qu'une machine à copier.", who: "Un·e professeur·e de collège" },
			{ at: "1:45", title: "Apprendre avec l'IA sans arrêter de réfléchir", text: "Ce qui aide vraiment à progresser, et pourquoi l'esprit critique devient la compétence clé.", who: "Ciel Learning" },
			{ at: "2:00", title: "Encadrer des enfants à l'heure de l'IA", text: "Colos, centres de loisirs, accueils de jeunes\u00a0: ce qui change pour les animateurs, et comment les y préparer.", who: "AFOCAL" },
		],
	},
	{
		num: "IV",
		name: "Préparer demain",
		line: "Leur avenir, vos règles",
		talks: [
			{ at: "2:15", title: "Quels métiers pour nos enfants\u00a0?", text: "Ce qu'on peut dire honnêtement à un ado qui s'oriente, quand personne ne sait à quoi ressemblera 2040." },
			{ at: "2:25", title: "L'IA, alliée des enfants qui ont du mal", text: "Dys, TDAH, timidité, décrochage\u00a0: quand l'IA aide vraiment, et quand elle isole.", who: "Un·e psychologue de l'enfance" },
			{ at: "2:35", title: "La charte familiale de l'IA", text: "Dix règles simples à poser à la maison, à discuter en famille et à afficher sur le frigo.", who: "Loïc Moncany" },
			{ at: "2:45", title: "La question que vous n'osez pas poser", text: "Questions-réponses en direct avec tous les intervenants, jusqu'à la dernière minute.", who: "Tous les intervenants", kind: "live" },
		],
	},
];

export const talkCount = program.flatMap((act) => act.talks).filter((talk) => !talk.kind || talk.kind === "talk").length;

export const ticket = {
	price: ticketPrice,
	note: "par personne, pour les trois heures",
	includes: [
		"Les 3 heures en direct, depuis chez vous",
		"Le replay, à revoir pendant 30 jours",
		"Le kit famille\u00a0: la charte de l'IA et le guide par âge (PDF)",
		"Vos questions posées en direct aux intervenants",
		"L'accès à la communauté Grandir avec l'IA",
	],
	groupTitle: "Écoles, associations, collectivités",
	groupText: "Vous voulez faire venir toute une équipe, ou tous les parents d'une école\u00a0? On vous fait un tarif de groupe.",
	groupCta: "Demander un tarif groupe",
};

export const copy = {
	seoTitle: "Grandir avec l'IA, la conférence en ligne pour les parents et les profs",
	seoDescription:
		"1re édition. Trois heures en ligne, des talks courts, pour comprendre ce que l'IA change pour nos enfants et savoir quoi faire. Pour les parents, les profs et les animateurs. 15 €, replay inclus.",
	close: "Retour au site",
	edition: "1re édition",
	badge: "En ligne · En direct · 3 heures",
	titleA: "Grandir",
	titleB: "avec l'IA",
	lede: "Vos enfants n'ont pas attendu qu'on leur explique l'IA. Trois heures pour comprendre ce qu'ils en font, ce qui doit vous inquiéter, et ce que vous pouvez faire dès demain.",
	forWho: ["les parents", "les profs", "les animateurs", "les grands-parents", "les éducateurs"],
	forLead: "La conférence pour",
	dateSoon: "Date annoncée très bientôt",
	register: "Je réserve ma place",
	seeProgram: "Voir le programme",
	numbersTalks: "talks courts",
	numbers: [
		{ value: "3\u00a0h", label: "en direct" },
		{ value: "", label: "talks courts" },
		{ value: "4", label: "grands thèmes" },
		{ value: ticketPrice, label: "replay inclus" },
	],
	worriesLead: "Vous vous reconnaissez\u00a0?",
	worriesTitle: "Vous n'êtes pas seul",
	worriesAccent: "à vous poser ces questions.",
	worries: [
		{ who: "Parent", text: "Mon fils de 12 ans fait ses devoirs avec ChatGPT. Je dois l'interdire\u00a0?" },
		{ who: "Enseignante", text: "La moitié des copies se ressemblent. Comment je note, maintenant\u00a0?" },
		{ who: "Parent", text: "Ma fille parle le soir avec une IA «\u00a0amie\u00a0». Est-ce que c'est grave\u00a0?" },
		{ who: "Animateur", text: "En colo, des ados font des montages photo de leurs copains. On fait quoi\u00a0?" },
		{ who: "Parent", text: "Je n'y connais rien. Comment poser des règles sur un truc que je ne comprends pas\u00a0?" },
		{ who: "Grand-mère", text: "Mon petit-fils dit que l'IA sait tout. Comment lui apprendre à douter\u00a0?" },
		{ who: "Parent", text: "À quel âge je peux le laisser utiliser ces applis seul\u00a0?" },
		{ who: "Professeur", text: "Je dois m'en servir en classe, ou m'en méfier\u00a0?" },
	],
	worriesAnswer: "En trois heures, on répond à toutes ces questions. Concrètement, sans jargon et sans faire peur.",
	programLead: "Le programme",
	programTitle: "Trois heures, quatre actes,",
	programAccent: "des réponses concrètes.",
	programNote: "Des talks courts de 10 à 15 minutes, comme sur une scène TEDx. Horaires indicatifs depuis le début du direct.",
	speakersLead: "Sur scène",
	speakersTitle: "Des gens de terrain,",
	speakersAccent: "pas des prophètes.",
	speakersSoon: "Bientôt annoncé",
	speakersNote: "D'autres intervenants seront annoncés dans les prochaines semaines.",
	quote: "Pas besoin d'être expert en IA pour accompagner un enfant. Juste d'être là, et de savoir quoi lui dire.",
	quoteBy: "Loïc Moncany, hôte de la conférence",
	ticketLead: "Billetterie",
	ticketTitle: "Trois heures pour y voir clair,",
	ticketAccent: "pour le prix d'un ciné.",
	communityLead: "Et après\u00a0?",
	communityTitle: "Plus qu'une conférence,",
	communityAccent: "une communauté.",
	communityBody:
		"Grandir avec l'IA continue après le direct\u00a0: un espace pour échanger entre parents, profs et animateurs, partager ce qui marche, poser ses questions, et préparer ensemble les prochaines éditions.",
	communityPoints: ["Des échanges entre parents et professionnels", "Les nouveautés de l'IA expliquées simplement", "Les prochaines éditions en avant-première"],
	communityCta: "Rejoindre la communauté",
	communitySubject: "Grandir avec l'IA : je rejoins la communauté",
	communityMessage: "Bonjour Loïc, je souhaite rejoindre la communauté « Grandir avec l'IA ». Je suis (parent, enseignant, animateur…) : ",
	shareTitle: "Vous avez une histoire à raconter\u00a0?",
	shareBody: "Une réussite, une inquiétude, une règle qui marche chez vous ou en classe\u00a0: votre témoignage peut avoir sa place sur scène.",
	shareCta: "Proposer mon témoignage",
	shareSubject: "Grandir avec l'IA : mon témoignage",
	shareMessage: "Bonjour Loïc, j'aimerais partager mon expérience pendant « Grandir avec l'IA » : ",
	faqTitle: "Questions fréquentes",
	faq: [
		["Combien coûte la conférence\u00a0?", "15\u00a0€ par personne. Le billet comprend les trois heures en direct, le replay pendant 30 jours, le kit famille et l'accès à la communauté."],
		["Faut-il s'y connaître en IA\u00a0?", "Non. Tout est expliqué simplement, sans jargon. La conférence est faite pour des parents et des éducateurs, pas pour des spécialistes."],
		["Et si je ne peux pas être là en direct\u00a0?", "Pas de problème\u00a0: le replay est inclus dans votre billet et reste disponible pendant 30 jours."],
		["Comment ça se passe\u00a0?", "En ligne et en direct, depuis votre ordinateur, votre tablette ou votre téléphone. Vous pouvez poser vos questions dans le chat pendant les trois heures."],
		["Quand a lieu la conférence\u00a0?", "La date sera annoncée très bientôt. Réservez votre place\u00a0: vous serez prévenu en premier."],
		["Je suis une école ou une association. Y a-t-il un tarif groupe\u00a0?", "Oui. Écrivez-nous avec le nombre de participants, on vous fait une proposition."],
	] as [string, string][],
	finalTitle: "Ils grandissent avec l'IA.",
	finalAccent: "Grandissons avec eux.",
	finalBody: "Trois heures, des talks courts, une communauté. Réservez votre place pour la première édition.",
	registerSubject: "Grandir avec l'IA : je réserve ma place",
	registerMessage: "Bonjour Loïc, je souhaite réserver ma place pour « Grandir avec l'IA ». Je suis (parent, enseignant, animateur…) : ",
	groupSubject: "Grandir avec l'IA : tarif groupe",
	groupMessage: "Bonjour Loïc, nous aimerions faire participer un groupe à « Grandir avec l'IA ». Structure : … Nombre de participants : …",
	shareLabel: "Partager",
	copiedLabel: "Lien copié",
	madeBy: "Une conférence organisée par Lomon Ventures",
	photosNote: "Photos d'illustration générées par IA.",
};
