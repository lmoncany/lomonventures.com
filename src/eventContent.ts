import type { SiteLocale } from "./siteContent";

/**
 * "Grandir avec l'IA": a three-hour online conference on AI, children and
 * education, for parents, educators and every adult around a child.
 * The talk is held in French; the EN and IT pages present it to other readers.
 *
 * Still to confirm before announcing it widely: the date (eventDate), the
 * registration link (registerUrl) and each speaker (speakers[].confirmed).
 */

type L = Record<SiteLocale, string>;

/** ISO date and time of the live session, once fixed. While null the page says "date announced soon". */
export const eventDate: string | null = null;

/**
 * Where "Save my seat" goes. Swap for the real registration page (Luma, Eventbrite,
 * a Ciel Learning page…) when it exists. Until then, an email Loïc answers by hand.
 */
export const registerUrl: string | null = null;

export interface Speaker {
	name: string;
	org: string;
	photo?: string;
	logo?: { src: string; width: number; height: number };
	initials?: string;
	role: L;
	topic: L;
	/** False until the speaker has said yes. Shown either way for now; the PR lists them as to confirm. */
	confirmed: boolean;
}

export const speakers: Speaker[] = [
	{
		name: "Loïc Moncany",
		org: "Lomon Ventures",
		photo: "/images/loic-moncany.webp",
		role: { en: "Host", fr: "Animation", it: "Conduzione" },
		topic: {
			en: "Where are we, really? What AI can do today, what it gets wrong, and what kids already do with it. No jargon.",
			fr: "Où en est-on vraiment ? Ce que l'IA sait faire aujourd'hui, là où elle se trompe, et ce que les enfants en font déjà. Sans jargon.",
			it: "A che punto siamo, davvero? Cosa sa fare oggi l'IA, dove sbaglia e cosa ci fanno già i ragazzi. Senza gergo tecnico.",
		},
		confirmed: true,
	},
	{
		name: "AFOCAL",
		org: "AFOCAL",
		logo: { src: "/logos/clients/afocal.webp", width: 269, height: 120 },
		role: { en: "Training youth leaders", fr: "Formation des animateurs", it: "Formazione degli animatori" },
		topic: {
			en: "Summer camps, after-school clubs, youth groups: what place for AI when you look after children, and how to prepare the people who do.",
			fr: "Colos, centres de loisirs, accueils de jeunes : quelle place pour l'IA quand on encadre des enfants, et comment y préparer ceux qui les encadrent.",
			it: "Campi estivi, centri ricreativi, gruppi giovanili: che posto dare all'IA quando ci si occupa di bambini, e come preparare chi lo fa.",
		},
		confirmed: false,
	},
	{
		name: "Arnaud Muller · Stefan Mühlemann",
		org: "Ciel Learning",
		initials: "CL",
		role: { en: "Learning and training", fr: "Apprentissage et formation", it: "Apprendimento e formazione" },
		topic: {
			en: "Learning with AI without switching off your brain: what helps people actually progress, and why critical thinking becomes the skill that matters most.",
			fr: "Apprendre avec l'IA sans arrêter de réfléchir : ce qui aide vraiment à progresser, et pourquoi l'esprit critique devient la compétence clé.",
			it: "Imparare con l'IA senza spegnere il cervello: cosa aiuta davvero a progredire, e perché lo spirito critico diventa la competenza chiave.",
		},
		confirmed: false,
	},
];

export interface EventCopy {
	seoTitle: string;
	seoDescription: string;
	close: string;
	kicker: string;
	/** The event's name stays French in every language. */
	subtitle?: string;
	forLead: string;
	audienceWords: string[];
	lede: string;
	facts: { label: string; value: string }[];
	dateSoon: string;
	languageNote?: string;
	register: string;
	seeProgram: string;
	ticker: string;
	whyLead: string;
	whyTitle: string;
	whyAccent: string;
	whyBody: string;
	themes: { title: string; text: string }[];
	programLead: string;
	programTitle: string;
	programAccent: string;
	programNote: string;
	program: { at: string; title: string; text: string; who?: string; pause?: boolean }[];
	speakersLead: string;
	speakersTitle: string;
	speakersAccent: string;
	youTitle: string;
	youText: string;
	audienceLead: string;
	audienceTitle: string;
	audienceAccent: string;
	audience: { title: string; text: string }[];
	shareLead: string;
	shareTitle: string;
	shareBody: string;
	shareCta: string;
	shareMessage: string;
	faqTitle: string;
	faq: [string, string][];
	finalKicker: string;
	finalTitle: string;
	finalAccent: string;
	finalBody: string;
	registerSubject: string;
	registerMessage: string;
	shareLabel: string;
	copiedLabel: string;
}

export const eventCopy: Record<SiteLocale, EventCopy> = {
	fr: {
		seoTitle: "Grandir avec l'IA, la conférence en ligne pour les parents et les éducateurs",
		seoDescription:
			"Trois heures en ligne pour comprendre où en sont l'IA, les enfants et l'éducation. Témoignages, retours de terrain et bons réflexes, pour les parents, les enseignants et tous les adultes qui accompagnent un enfant.",
		close: "Retour au site",
		kicker: "Conférence en ligne · 3 heures en direct",
		forLead: "pour",
		audienceWords: ["les parents", "les enseignants", "les animateurs", "les éducateurs", "les grands-parents", "tous les adultes"],
		lede:
			"Les enfants n'ont pas attendu qu'on leur explique l'IA : ils s'en servent déjà. Trois heures pour faire le point, entendre ceux qui sont sur le terrain, et repartir avec des réponses concrètes.",
		facts: [
			{ label: "Format", value: "En ligne, en direct" },
			{ label: "Durée", value: "3 heures" },
			{ label: "Date", value: "" },
			{ label: "Pour", value: "Parents, éducateurs, curieux" },
		],
		dateSoon: "Annoncée très bientôt",
		register: "Je réserve ma place",
		seeProgram: "Voir le programme",
		ticker: "Mon enfant fait ses devoirs avec ChatGPT ✦ À partir de quel âge ? ✦ Est-ce de la triche ? ✦ Que deviennent ses données ? ✦ Faut-il l'interdire en classe ? ✦ Et en colo ? ✦ Comment en parler à la maison ? ✦ ",
		whyLead: "Pourquoi maintenant",
		whyTitle: "L'IA est déjà dans leur poche.",
		whyAccent: "Faisons le point ensemble.",
		whyBody:
			"Devoirs, exposés, images, conversations avec des assistants virtuels : l'IA est arrivée chez les enfants plus vite que les règles pour l'encadrer. Pas de panique, pas d'emballement : on regarde ce qui se passe vraiment, et ce qu'on peut faire.",
		themes: [
			{ title: "Ce qu'ils en font déjà", text: "Devoirs, recherches, jeux, conversations avec des chatbots : ce qui se passe vraiment sur leurs écrans." },
			{ title: "L'école et l'apprentissage", text: "Tricher ou apprendre autrement ? Où passe la limite, et comment les enseignants s'adaptent." },
			{ title: "Les vrais risques", text: "Données personnelles, réponses inventées, compagnons virtuels : ce qui doit inquiéter, et ce qui ne le doit pas." },
			{ title: "Les bons réflexes", text: "Des règles simples à poser à la maison, en classe et en colo, dès le lendemain." },
		],
		programLead: "Le programme",
		programTitle: "Trois heures,",
		programAccent: "du constat aux bons réflexes.",
		programNote: "Horaires indicatifs, depuis le début du direct. Vos questions sont les bienvenues tout au long de la conférence.",
		program: [
			{ at: "0:00", title: "Bienvenue", text: "Pourquoi cette conférence, et comment poser vos questions pendant le direct." },
			{ at: "0:10", title: "L'IA en 2027, sans jargon", text: "Ce qu'elle sait faire, là où elle se trompe, et ce que les enfants et les ados en font déjà.", who: "Loïc Moncany" },
			{ at: "0:45", title: "Encadrer des enfants à l'heure de l'IA", text: "Colos, centres de loisirs, accueils de jeunes : ce qui change pour les animateurs, et comment les y former.", who: "AFOCAL" },
			{ at: "1:20", title: "Pause et questions", text: "On souffle, et on répond aux premières questions du chat.", pause: true },
			{ at: "1:35", title: "Apprendre avec l'IA sans arrêter de réfléchir", text: "Ce qui aide vraiment à progresser, et pourquoi l'esprit critique devient la compétence clé.", who: "Ciel Learning" },
			{ at: "2:10", title: "Retours d'expérience", text: "Parents, enseignants, animateurs : ce qu'ils ont essayé, ce qui a marché, ce qu'ils referaient autrement." },
			{ at: "2:40", title: "Les bons réflexes", text: "Une liste courte et concrète à garder pour la maison, la classe et la colo." },
			{ at: "2:50", title: "Vos questions", text: "Questions-réponses en direct avec tous les intervenants." },
		],
		speakersLead: "Les intervenants",
		speakersTitle: "Des gens de terrain,",
		speakersAccent: "pas des prophètes.",
		youTitle: "Et peut-être vous",
		youText: "Parent, enseignant, animateur ou ado : votre expérience a sa place dans la conférence.",
		audienceLead: "Pour qui",
		audienceTitle: "Pour tous les adultes",
		audienceAccent: "qui accompagnent un enfant.",
		audience: [
			{ title: "Parents", text: "Savoir quoi autoriser, quoi surveiller, et comment en parler sans dramatiser." },
			{ title: "Enseignants", text: "Comprendre ce que vos élèves font avec l'IA, et ajuster vos devoirs et vos évaluations." },
			{ title: "Animateurs et formateurs", text: "Poser un cadre clair en colo, en centre de loisirs ou en formation." },
			{ title: "Tous les curieux", text: "Grands-parents, éducateurs, élus, associations : aucune connaissance technique requise." },
		],
		shareLead: "Partage d'expériences",
		shareTitle: "Vous avez une histoire à raconter ?",
		shareBody:
			"Une réussite, une inquiétude, une règle qui marche chez vous ou dans votre classe : les meilleurs moments de la conférence viendront de vous. Écrivez-nous, on vous recontacte.",
		shareCta: "Je propose mon témoignage",
		shareMessage: "Bonjour Loïc, j'aimerais partager mon expérience pendant « Grandir avec l'IA » : ",
		faqTitle: "Questions fréquentes",
		faq: [
			["Faut-il s'y connaître en IA ?", "Non. Tout est expliqué simplement, sans jargon. La conférence est pensée pour des parents et des éducateurs, pas pour des spécialistes."],
			["Comment ça se passe ?", "En ligne et en direct, depuis votre ordinateur ou votre téléphone. Vous pouvez poser vos questions dans le chat pendant les trois heures."],
			["Quand a lieu la conférence ?", "La date sera annoncée très bientôt. Réservez votre place : vous serez prévenu en premier."],
			["Puis-je venir partager mon expérience ?", "Oui, c'est même tout l'esprit de la conférence. Proposez votre témoignage, on vous recontacte pour en parler."],
		],
		finalKicker: "Grandir avec l'IA",
		finalTitle: "Trois heures pour y voir clair,",
		finalAccent: "et en parler mieux.",
		finalBody: "Réservez votre place : vous recevrez la date, le lien du direct et le programme complet dès qu'ils sont prêts.",
		registerSubject: "Grandir avec l'IA : je réserve ma place",
		registerMessage: "Bonjour Loïc, je souhaite participer à la conférence « Grandir avec l'IA ». Je suis (parent, enseignant, animateur…) : ",
		shareLabel: "Partager la conférence",
		copiedLabel: "Lien copié",
	},
	en: {
		seoTitle: "Grandir avec l'IA (Growing up with AI), an online conference for parents and educators",
		seoDescription:
			"Three hours online to understand where AI, children and education stand today. First-hand experience and practical habits for parents, teachers and every adult who looks after a child. Held in French.",
		close: "Back to the site",
		kicker: "Online conference · 3 hours live",
		subtitle: "Growing up with AI",
		forLead: "for",
		audienceWords: ["parents", "teachers", "youth leaders", "educators", "grandparents", "every adult"],
		lede:
			"Kids didn't wait for anyone to explain AI to them: they already use it. Three hours to take stock, hear from people on the ground, and leave with practical answers.",
		facts: [
			{ label: "Format", value: "Online, live" },
			{ label: "Length", value: "3 hours" },
			{ label: "Date", value: "" },
			{ label: "Language", value: "French" },
		],
		dateSoon: "Announced very soon",
		languageNote: "The conference is held in French.",
		register: "Save my seat",
		seeProgram: "See the programme",
		ticker: "My child does homework with ChatGPT ✦ From what age? ✦ Is it cheating? ✦ What happens to their data? ✦ Should schools ban it? ✦ What about summer camp? ✦ How do we talk about it at home? ✦ ",
		whyLead: "Why now",
		whyTitle: "AI is already in their pocket.",
		whyAccent: "Let's take stock together.",
		whyBody:
			"Homework, school projects, images, chats with virtual assistants: AI reached children faster than the rules to frame it. No panic, no hype: we look at what is really happening, and what we can do about it.",
		themes: [
			{ title: "What they already do with it", text: "Homework, research, games, chatbot conversations: what really happens on their screens." },
			{ title: "School and learning", text: "Cheating or a new way to learn? Where the line is, and how teachers are adapting." },
			{ title: "The real risks", text: "Personal data, made-up answers, AI companions: what deserves worry, and what doesn't." },
			{ title: "Good habits", text: "Simple rules to set at home, in class and at camp, starting the next day." },
		],
		programLead: "The programme",
		programTitle: "Three hours,",
		programAccent: "from where we stand to good habits.",
		programNote: "Times are approximate, from the start of the live session. Questions are welcome throughout.",
		program: [
			{ at: "0:00", title: "Welcome", text: "Why this conference, and how to ask questions during the live session." },
			{ at: "0:10", title: "AI in 2027, without the jargon", text: "What it can do, where it goes wrong, and what children and teens already do with it.", who: "Loïc Moncany" },
			{ at: "0:45", title: "Looking after children in the age of AI", text: "Summer camps, after-school clubs, youth groups: what changes for youth leaders, and how to train them.", who: "AFOCAL" },
			{ at: "1:20", title: "Break and questions", text: "A breather, and answers to the first questions from the chat.", pause: true },
			{ at: "1:35", title: "Learning with AI without switching off", text: "What really helps people progress, and why critical thinking becomes the key skill.", who: "Ciel Learning" },
			{ at: "2:10", title: "First-hand stories", text: "Parents, teachers, youth leaders: what they tried, what worked, what they would do differently." },
			{ at: "2:40", title: "Good habits", text: "A short, practical list to keep for home, the classroom and camp." },
			{ at: "2:50", title: "Your questions", text: "Live Q&A with every speaker." },
		],
		speakersLead: "Speakers",
		speakersTitle: "People from the field,",
		speakersAccent: "not prophets.",
		youTitle: "And maybe you",
		youText: "Parent, teacher, youth leader or teen: your experience has a place in the conference.",
		audienceLead: "Who it's for",
		audienceTitle: "For every adult",
		audienceAccent: "who looks after a child.",
		audience: [
			{ title: "Parents", text: "Know what to allow, what to watch, and how to talk about it calmly." },
			{ title: "Teachers", text: "Understand what your students do with AI, and adjust homework and assessments." },
			{ title: "Youth leaders and trainers", text: "Set clear rules at camp, in after-school clubs or in training." },
			{ title: "Anyone curious", text: "Grandparents, educators, local officials, associations: no technical knowledge needed." },
		],
		shareLead: "Share your experience",
		shareTitle: "Got a story to tell?",
		shareBody:
			"A success, a worry, a rule that works at home or in your class: the best moments of the conference will come from you. Write to us and we'll get back to you.",
		shareCta: "Offer my story",
		shareMessage: "Hello Loïc, I'd like to share my experience during \"Grandir avec l'IA\": ",
		faqTitle: "Questions",
		faq: [
			["Do I need to know about AI?", "No. Everything is explained simply, without jargon. The conference is made for parents and educators, not specialists."],
			["How does it work?", "Online and live, from your computer or phone. You can ask questions in the chat during the three hours. The conference is held in French."],
			["When is it?", "The date will be announced very soon. Save your seat and you'll be the first to know."],
			["Can I share my own experience?", "Yes, that's the whole spirit of it. Offer your story and we'll get back to you."],
		],
		finalKicker: "Grandir avec l'IA",
		finalTitle: "Three hours to see clearly,",
		finalAccent: "and talk about it better.",
		finalBody: "Save your seat: you'll get the date, the live link and the full programme as soon as they're ready.",
		registerSubject: "Grandir avec l'IA: save my seat",
		registerMessage: "Hello Loïc, I'd like to attend \"Grandir avec l'IA\". I am a (parent, teacher, youth leader…): ",
		shareLabel: "Share the conference",
		copiedLabel: "Link copied",
	},
	it: {
		seoTitle: "Grandir avec l'IA (Crescere con l'IA), la conferenza online per genitori ed educatori",
		seoDescription:
			"Tre ore online per capire a che punto sono l'IA, i ragazzi e l'educazione. Esperienze sul campo e buone abitudini per genitori, insegnanti e ogni adulto che accompagna un bambino. In francese.",
		close: "Torna al sito",
		kicker: "Conferenza online · 3 ore in diretta",
		subtitle: "Crescere con l'IA",
		forLead: "per",
		audienceWords: ["i genitori", "gli insegnanti", "gli animatori", "gli educatori", "i nonni", "ogni adulto"],
		lede:
			"I ragazzi non hanno aspettato che qualcuno spiegasse loro l'IA: la usano già. Tre ore per fare il punto, ascoltare chi lavora sul campo e tornare a casa con risposte concrete.",
		facts: [
			{ label: "Formato", value: "Online, in diretta" },
			{ label: "Durata", value: "3 ore" },
			{ label: "Data", value: "" },
			{ label: "Lingua", value: "Francese" },
		],
		dateSoon: "Annunciata a breve",
		languageNote: "La conferenza si tiene in francese.",
		register: "Prenoto il mio posto",
		seeProgram: "Vedi il programma",
		ticker: "Mio figlio fa i compiti con ChatGPT ✦ Da che età? ✦ È barare? ✦ Che fine fanno i suoi dati? ✦ Va vietata a scuola? ✦ E al campo estivo? ✦ Come parlarne a casa? ✦ ",
		whyLead: "Perché adesso",
		whyTitle: "L'IA è già nelle loro tasche.",
		whyAccent: "Facciamo il punto insieme.",
		whyBody:
			"Compiti, ricerche, immagini, conversazioni con assistenti virtuali: l'IA è arrivata ai ragazzi più in fretta delle regole per gestirla. Niente panico, niente entusiasmi facili: guardiamo cosa succede davvero e cosa possiamo fare.",
		themes: [
			{ title: "Cosa ci fanno già", text: "Compiti, ricerche, giochi, chat con i chatbot: cosa succede davvero sui loro schermi." },
			{ title: "Scuola e apprendimento", text: "Barare o imparare in un altro modo? Dov'è il limite e come si stanno adattando gli insegnanti." },
			{ title: "I rischi veri", text: "Dati personali, risposte inventate, compagni virtuali: cosa deve preoccupare e cosa no." },
			{ title: "Le buone abitudini", text: "Regole semplici da mettere a casa, in classe e al campo estivo, già dal giorno dopo." },
		],
		programLead: "Il programma",
		programTitle: "Tre ore,",
		programAccent: "dal quadro attuale alle buone abitudini.",
		programNote: "Orari indicativi, dall'inizio della diretta. Le domande sono benvenute per tutta la conferenza.",
		program: [
			{ at: "0:00", title: "Benvenuti", text: "Perché questa conferenza e come fare domande durante la diretta." },
			{ at: "0:10", title: "L'IA nel 2027, senza gergo tecnico", text: "Cosa sa fare, dove sbaglia e cosa ci fanno già bambini e ragazzi.", who: "Loïc Moncany" },
			{ at: "0:45", title: "Occuparsi di bambini nell'era dell'IA", text: "Campi estivi, centri ricreativi, gruppi giovanili: cosa cambia per gli animatori e come formarli.", who: "AFOCAL" },
			{ at: "1:20", title: "Pausa e domande", text: "Una pausa e le risposte alle prime domande della chat.", pause: true },
			{ at: "1:35", title: "Imparare con l'IA senza spegnere il cervello", text: "Cosa aiuta davvero a progredire, e perché lo spirito critico diventa la competenza chiave.", who: "Ciel Learning" },
			{ at: "2:10", title: "Esperienze sul campo", text: "Genitori, insegnanti, animatori: cosa hanno provato, cosa ha funzionato, cosa rifarebbero diversamente." },
			{ at: "2:40", title: "Le buone abitudini", text: "Una lista breve e concreta da tenere per casa, classe e campo estivo." },
			{ at: "2:50", title: "Le vostre domande", text: "Domande e risposte in diretta con tutti i relatori." },
		],
		speakersLead: "I relatori",
		speakersTitle: "Persone che lavorano sul campo,",
		speakersAccent: "non profeti.",
		youTitle: "E magari tu",
		youText: "Genitore, insegnante, animatore o ragazzo: la tua esperienza ha un posto nella conferenza.",
		audienceLead: "Per chi",
		audienceTitle: "Per ogni adulto",
		audienceAccent: "che accompagna un bambino.",
		audience: [
			{ title: "Genitori", text: "Sapere cosa permettere, cosa tenere d'occhio e come parlarne senza drammi." },
			{ title: "Insegnanti", text: "Capire cosa fanno gli studenti con l'IA e adattare compiti e verifiche." },
			{ title: "Animatori e formatori", text: "Dare regole chiare al campo estivo, nei centri ricreativi o in formazione." },
			{ title: "Tutti i curiosi", text: "Nonni, educatori, amministratori, associazioni: nessuna conoscenza tecnica richiesta." },
		],
		shareLead: "Condividi la tua esperienza",
		shareTitle: "Hai una storia da raccontare?",
		shareBody:
			"Un successo, una preoccupazione, una regola che funziona a casa o in classe: i momenti migliori della conferenza verranno da voi. Scriveteci e vi ricontatteremo.",
		shareCta: "Propongo la mia storia",
		shareMessage: "Ciao Loïc, vorrei condividere la mia esperienza durante \"Grandir avec l'IA\": ",
		faqTitle: "Domande frequenti",
		faq: [
			["Serve conoscere l'IA?", "No. Tutto è spiegato in modo semplice, senza gergo tecnico. La conferenza è pensata per genitori ed educatori, non per specialisti."],
			["Come funziona?", "Online e in diretta, dal computer o dal telefono. Puoi fare domande in chat durante le tre ore. La conferenza è in francese."],
			["Quando si tiene?", "La data sarà annunciata a breve. Prenota il tuo posto e lo saprai per primo."],
			["Posso condividere la mia esperienza?", "Sì, è proprio lo spirito della conferenza. Proponi la tua storia e ti ricontatteremo."],
		],
		finalKicker: "Grandir avec l'IA",
		finalTitle: "Tre ore per vederci chiaro,",
		finalAccent: "e parlarne meglio.",
		finalBody: "Prenota il tuo posto: riceverai la data, il link della diretta e il programma completo appena pronti.",
		registerSubject: "Grandir avec l'IA: prenoto il mio posto",
		registerMessage: "Ciao Loïc, vorrei partecipare a \"Grandir avec l'IA\". Sono (genitore, insegnante, animatore…): ",
		shareLabel: "Condividi la conferenza",
		copiedLabel: "Link copiato",
	},
};
