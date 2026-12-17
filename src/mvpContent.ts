import type { SiteLocale } from "./siteContent";

/**
 * Copy for the dedicated "MVP in 30 days" page (/mvp, /fr/mvp, /it/mvp).
 *
 * Offer terms (time commitment, capacity, guarantee, inclusions) are Loïc's
 * offer design. Proof figures are verified facts only: est8 pricing and the
 * A-Meego flow come from src/workContent.ts, the €100k first-month launch was
 * confirmed by Loïc on 2026-12-14 and stays anonymous. The "client file"
 * receipt is an illustrative example, labelled as such on the page.
 */

export interface MvpCopy {
	seoTitle: string;
	seoDescription: string;
	hero: { kicker: string; titleLead: string; titleAccent: string; intro: string; cta: string; secondary: string; badges: string[] };
	pain: {
		kicker: string;
		titleLead: string;
		titleAccent: string;
		sub: string;
		receiptLabel: string;
		rows: [string, number][];
		totalLabel: string;
		minutes: string;
		monthLine: string;
		punch: string;
	};
	alternatives: {
		kicker: string;
		titleLead: string;
		titleAccent: string;
		items: [string, string][];
		ours: [string, string];
		rescue: string;
	};
	deal: { kicker: string; titleLead: string; titleAccent: string; sub: string; items: [string, string][] };
	plan: {
		kicker: string;
		titleLead: string;
		titleAccent: string;
		sub: string;
		yourTime: string;
		steps: [string, string, string, string][];
		total: string;
	};
	guarantee: { kicker: string; titleLead: string; titleAccent: string; items: [string, string][] };
	proof: { kicker: string; titleLead: string; titleAccent: string; items: [string, string, string][]; more: string };
	fit: { kicker: string; titleLead: string; titleAccent: string; yesTitle: string; yes: string[]; noTitle: string; no: string[] };
	faq: { kicker: string; titleLead: string; titleAccent: string; items: [string, string][] };
	final: { kicker: string; lead: string; accent: string; body: string; cta: string; secondary: string; note: string };
}

const en: MvpCopy = {
	seoTitle: "MVP in 30 days: your process, as software",
	seoDescription:
		"Your business runs on spreadsheets, WhatsApp and copy-paste. You design the tool with me, I build it, and on day 30 it is live on your domain. Fixed price, 100% yours.",
	hero: {
		kicker: "MVP in 30 days",
		titleLead: "Your process deserves its own software.",
		titleAccent: "Live in 30 days.",
		intro:
			"Your business runs on spreadsheets, WhatsApp and copy-paste. You design the tool with me, I build it, and on day 30 it is live on your domain. You never write a line of code.",
		cta: "Book a 30-minute call",
		secondary: "See the 30-day plan",
		badges: ["Live in 30 days or I keep working for free", "Fixed price", "3 projects at a time"],
	},
	pain: {
		kicker: "The hidden cost",
		titleLead: "Every new client costs you",
		titleAccent: "two hours of copy-paste.",
		sub: "Nobody bills for it. Nobody sees it. But it is there, client after client, week after week.",
		receiptLabel: "A typical client file, today",
		rows: [
			["Copy the lead from WhatsApp into the spreadsheet", 8],
			["Rebuild the quote from last month's Word file", 25],
			["Send it, chase it, resend the right version", 15],
			["Retype the client into the invoicing tool", 12],
			["Create the Drive folder and rename the files", 10],
			["Brief the team on WhatsApp. Then brief them again", 15],
			["Answer \"where are we on my file?\"", 20],
			["Update the Friday reporting spreadsheet", 15],
		],
		totalLabel: "Per client",
		minutes: "min",
		monthLine: "10 new clients a month is 20 hours. Two and a half working days, every month, gone.",
		punch: "You didn't start a company to be its copy-paste department.",
	},
	alternatives: {
		kicker: "Your options",
		titleLead: "You've probably tried",
		titleAccent: "one of these already.",
		items: [
			["Another subscription", "You bend your process to someone else's tool, and pay every month for 40 features you'll never open."],
			["An agency", "Three months of meetings and a 40-page spec before you see the first screen."],
			["DIY with AI (Lovable, Bolt…)", "Impressive on day one. Breaks the day a real customer logs in."],
			["A freelancer", "You end up as the project manager, the tester and the support desk."],
		],
		ours: ["MVP in 30 days", "You design it with me. I build it. It is live in 30 days, and it is yours."],
		rescue: "Already built something with AI that almost works? VibeDoctor fixes it.",
	},
	deal: {
		kicker: "What you get",
		titleLead: "One tool, built around your process.",
		titleAccent: "Everything it needs to run.",
		sub: "Not a mockup, not a demo. Software your team uses on Monday morning.",
		items: [
			["One killer feature", "The feature that removes your biggest bottleneck, plus up to 5 supporting features we choose together."],
			["Every screen approved first", "You see and validate every screen before a single line of code is written. No surprises on day 30."],
			["Live on your domain", "Real logins and roles, your existing data imported, hosted in the EU and GDPR-ready from day one."],
			["100% yours", "Code, data, hosting and domain in your name. If we ever stop working together, nothing switches off."],
			["A handover that sticks", "A one-hour handover, a written guide for your team, and a 90-day roadmap for what comes next."],
			["30 days of care", "Every bug found in the 30 days after launch is fixed, free of charge."],
		],
	},
	plan: {
		kicker: "The 30-day plan",
		titleLead: "Three steps, one date.",
		titleAccent: "About six hours of your time.",
		sub: "You bring the process. I take care of everything else, and you see progress every single week.",
		yourTime: "Your time",
		steps: [
			["Days 1–7", "We design", "Two 90-minute workshops. We map your process, pick the killer feature and draw every screen. The scope is locked in writing on day 7.", "3 h"],
			["Days 8–21", "I build", "The real product on a real stack, not a mockup. A 30-minute demo every Friday on the live version, so you always know where we are.", "30 min / week"],
			["Days 22–30", "You go live", "Your data imported, your first users in, fixes the same day, and a one-hour handover to your team.", "2 h"],
		],
		total: "Total: about 6 hours of your time over 30 days.",
	},
	guarantee: {
		kicker: "Zero risk",
		titleLead: "I take the risk.",
		titleAccent: "You keep the software.",
		items: [
			["Live in 30 days, or I keep working for free", "The scope is locked on day 7, so the date is mine to hold. If it is not live on day 30, I keep working at no extra cost until it is."],
			["A fixed price that never moves", "Agreed before we start, once the scope is clear. No hourly billing, no surprise invoice."],
			["Walk away after week one", "Not convinced by the screens? Stop there. You keep the designs and only pay for the design week."],
		],
	},
	proof: {
		kicker: "Proof, not promises",
		titleLead: "Software that already",
		titleAccent: "makes money for its owners.",
		items: [
			["€100k", "generated in the first month of a launch we built (client kept anonymous)", "/wrapped"],
			["€49", "per agent per month: est8, our own SaaS, from idea to paying customers", "/work/est8"],
			["Lead → lease", "one connected flow that replaced spreadsheets for a real estate agency", "/work/a-meego"],
		],
		more: "See all case studies",
	},
	fit: {
		kicker: "Is it for you?",
		titleLead: "Made for business owners",
		titleAccent: "who are done with copy-paste.",
		yesTitle: "It's for you if",
		yes: [
			"The same process eats hours of your week, every week",
			"You know your clients and your process better than anyone",
			"You want one thing that works, not a 40-page roadmap",
			"You can give about 6 hours over 30 days",
		],
		noTitle: "It's not for you if",
		no: [
			"You have a vague idea and no users yet",
			"You want every feature in version one",
			"You are shopping for the cheapest quote",
		],
	},
	faq: {
		kicker: "Questions",
		titleLead: "Your questions,",
		titleAccent: "straight answers.",
		items: [
			["Do I need to know how to code?", "No. You bring the process, I bring the software. You will never touch a line of code."],
			["How much of my time does it take?", "About 6 hours over 30 days: two workshops in the first week, a 30-minute demo every Friday, and the handover."],
			["What if it isn't live on day 30?", "I keep working for free until it is. The scope is locked on day 7, so holding the date is my job, not yours."],
			["How much does it cost?", "A fixed price, agreed after our first call once we know the scope. It does not move during the 30 days."],
			["Who owns the code and the data?", "You do. Code, data, hosting and domain are in your name from day one. Nothing depends on me to keep running."],
			["What happens after day 30?", "Bugs are fixed for free for 30 days. Then you run it on your own, or we plan version two together based on what your users actually do."],
			["I already started with Lovable, Bolt or ChatGPT.", "Bring it. We keep what works and rebuild what is fragile. If you only need a fix, VibeDoctor is the faster route."],
		],
	},
	final: {
		kicker: "MVP in 30 days",
		lead: "Next month, that process",
		accent: "could run itself.",
		body: "Tell me which task eats your week. In 30 minutes you will know if it fits in 30 days, and what it would take.",
		cta: "Book a 30-minute call",
		secondary: "Rescue an AI-built app instead",
		note: "3 projects at a time, never more.",
	},
};

const fr: MvpCopy = {
	seoTitle: "MVP en 30 jours : votre méthode devient un logiciel",
	seoDescription:
		"Votre entreprise tourne sur des tableurs, WhatsApp et du copier-coller. Vous concevez l'outil avec moi, je le développe, et au 30ᵉ jour il est en ligne. Prix fixe, 100 % à vous.",
	hero: {
		kicker: "MVP en 30 jours",
		titleLead: "Votre méthode mérite son propre logiciel.",
		titleAccent: "En ligne en 30 jours.",
		intro:
			"Votre entreprise tourne sur des tableurs, WhatsApp et du copier-coller. Vous concevez l'outil avec moi, je le développe, et au 30ᵉ jour il est en ligne sur votre domaine. Vous n'écrivez pas une ligne de code.",
		cta: "Réserver 30 minutes d'appel",
		secondary: "Voir le plan sur 30 jours",
		badges: ["En ligne en 30 jours, sinon je continue gratuitement", "Prix fixe", "3 projets à la fois"],
	},
	pain: {
		kicker: "Le coût caché",
		titleLead: "Chaque nouveau client vous coûte",
		titleAccent: "deux heures de copier-coller.",
		sub: "Personne ne le facture. Personne ne le voit. Mais c'est là, client après client, semaine après semaine.",
		receiptLabel: "Un dossier client type, aujourd'hui",
		rows: [
			["Recopier le contact reçu sur WhatsApp dans le tableur", 8],
			["Refaire le devis à partir du Word du mois dernier", 25],
			["L'envoyer, relancer, renvoyer la bonne version", 15],
			["Ressaisir le client dans l'outil de facturation", 12],
			["Créer le dossier Drive et renommer les fichiers", 10],
			["Briefer l'équipe sur WhatsApp. Puis la rebriefer", 15],
			["Répondre à « Où en est mon dossier ? »", 20],
			["Mettre à jour le tableau de suivi du vendredi", 15],
		],
		totalLabel: "Par client",
		minutes: "min",
		monthLine: "10 nouveaux clients par mois, c'est 20 heures. Deux jours et demi de travail envolés, chaque mois.",
		punch: "Vous n'avez pas créé votre entreprise pour faire du copier-coller.",
	},
	alternatives: {
		kicker: "Vos options",
		titleLead: "Vous avez sûrement déjà essayé",
		titleAccent: "l'une de ces solutions.",
		items: [
			["Un abonnement de plus", "Vous pliez votre méthode à l'outil d'un autre, et payez chaque mois 40 fonctionnalités que vous n'ouvrirez jamais."],
			["Une agence", "Trois mois de réunions et un cahier des charges de 40 pages avant de voir le premier écran."],
			["Le faire soi-même avec l'IA (Lovable, Bolt…)", "Bluffant le premier jour. Ça casse le jour où un vrai client se connecte."],
			["Un freelance", "Vous finissez chef de projet, testeur et service client."],
		],
		ours: ["MVP en 30 jours", "Vous le concevez avec moi. Je le développe. En ligne en 30 jours, et il vous appartient."],
		rescue: "Vous avez déjà une app faite avec l'IA qui marche presque ? Vibedoctor la remet d'aplomb.",
	},
	deal: {
		kicker: "Ce que vous obtenez",
		titleLead: "Un outil pensé autour de votre méthode.",
		titleAccent: "Tout ce qu'il faut pour qu'il tourne.",
		sub: "Pas une maquette, pas une démo. Un logiciel que votre équipe utilise dès le lundi matin.",
		items: [
			["Une fonctionnalité phare", "Celle qui supprime votre plus gros goulot d'étranglement, et jusqu'à 5 fonctionnalités complémentaires choisies ensemble."],
			["Chaque écran validé avant", "Vous voyez et validez chaque écran avant qu'une seule ligne de code soit écrite. Aucune surprise au 30ᵉ jour."],
			["En ligne sur votre domaine", "Vrais comptes et droits d'accès, vos données reprises, hébergement en Europe, conforme au RGPD dès le départ."],
			["100 % à vous", "Code, données, hébergement et domaine à votre nom. Si nous arrêtons de travailler ensemble, rien ne s'éteint."],
			["Une passation qui tient", "Une heure de passation, un guide écrit pour votre équipe et une feuille de route pour les 90 jours suivants."],
			["30 jours de suivi", "Chaque bogue trouvé dans les 30 jours après la mise en ligne est corrigé gratuitement."],
		],
	},
	plan: {
		kicker: "Le plan sur 30 jours",
		titleLead: "Trois étapes, une date.",
		titleAccent: "Environ six heures de votre temps.",
		sub: "Vous apportez votre méthode. Je m'occupe du reste, et vous voyez l'avancement chaque semaine.",
		yourTime: "Votre temps",
		steps: [
			["Jours 1 à 7", "On conçoit", "Deux ateliers de 90 minutes. On cartographie votre méthode, on choisit la fonctionnalité phare et on dessine chaque écran. Le périmètre est figé par écrit au 7ᵉ jour.", "3 h"],
			["Jours 8 à 21", "Je développe", "Le vrai produit, pas une maquette. Une démo de 30 minutes chaque vendredi sur la version en ligne : vous savez toujours où on en est.", "30 min / semaine"],
			["Jours 22 à 30", "Vous êtes en ligne", "Vos données reprises, vos premiers utilisateurs connectés, les corrections faites dans la journée, et une heure de passation avec votre équipe.", "2 h"],
		],
		total: "Au total : environ 6 heures de votre temps sur 30 jours.",
	},
	guarantee: {
		kicker: "Zéro risque",
		titleLead: "Je prends le risque.",
		titleAccent: "Vous gardez le logiciel.",
		items: [
			["En ligne en 30 jours, sinon je continue gratuitement", "Le périmètre est figé au 7ᵉ jour : tenir la date, c'est mon affaire. S'il n'est pas en ligne au 30ᵉ jour, je continue sans frais jusqu'à ce qu'il le soit."],
			["Un prix fixe qui ne bouge pas", "Convenu avant de commencer, une fois le périmètre clair. Pas de facturation à l'heure, pas de facture surprise."],
			["Vous pouvez arrêter après la première semaine", "Les écrans ne vous convainquent pas ? On s'arrête là. Vous gardez les maquettes et ne payez que la semaine de conception."],
		],
	},
	proof: {
		kicker: "Des preuves, pas des promesses",
		titleLead: "Des logiciels qui rapportent déjà",
		titleAccent: "à leurs propriétaires.",
		items: [
			["100 k€", "générés le premier mois d'un lancement que nous avons développé (client anonyme)", "/wrapped"],
			["49 €", "par agent et par mois : est8, notre propre SaaS, de l'idée aux premiers clients payants", "/work/est8"],
			["Du contact au bail", "un seul parcours qui a remplacé les tableurs d'une agence immobilière", "/work/a-meego"],
		],
		more: "Voir toutes les études de cas",
	},
	fit: {
		kicker: "Est-ce pour vous ?",
		titleLead: "Pensé pour les dirigeants",
		titleAccent: "qui en ont assez du copier-coller.",
		yesTitle: "C'est pour vous si",
		yes: [
			"La même tâche vous prend des heures, chaque semaine",
			"Vous connaissez vos clients et votre méthode mieux que personne",
			"Vous voulez un outil qui marche, pas une feuille de route de 40 pages",
			"Vous pouvez y consacrer environ 6 heures sur 30 jours",
		],
		noTitle: "Ce n'est pas pour vous si",
		no: [
			"Vous avez une idée floue et pas encore d'utilisateurs",
			"Vous voulez toutes les fonctionnalités dès la première version",
			"Vous cherchez le devis le moins cher",
		],
	},
	faq: {
		kicker: "Questions",
		titleLead: "Vos questions,",
		titleAccent: "des réponses franches.",
		items: [
			["Faut-il savoir coder ?", "Non. Vous apportez la méthode, j'apporte le logiciel. Vous ne toucherez jamais une ligne de code."],
			["Combien de temps cela me prend-il ?", "Environ 6 heures sur 30 jours : deux ateliers la première semaine, une démo de 30 minutes chaque vendredi, puis la passation."],
			["Et s'il n'est pas en ligne au 30ᵉ jour ?", "Je continue gratuitement jusqu'à ce qu'il le soit. Le périmètre est figé au 7ᵉ jour : tenir la date, c'est mon travail, pas le vôtre."],
			["Combien ça coûte ?", "Un prix fixe, convenu après notre premier échange, une fois le périmètre connu. Il ne bouge pas pendant les 30 jours."],
			["À qui appartiennent le code et les données ?", "À vous. Code, données, hébergement et domaine sont à votre nom dès le premier jour. Rien ne dépend de moi pour fonctionner."],
			["Que se passe-t-il après le 30ᵉ jour ?", "Les bogues sont corrigés gratuitement pendant 30 jours. Ensuite, vous le faites tourner seul, ou on prépare ensemble la version 2 à partir de ce que font vraiment vos utilisateurs."],
			["J'ai déjà commencé avec Lovable, Bolt ou ChatGPT.", "Apportez-le. On garde ce qui marche et on reconstruit ce qui est fragile. S'il ne faut qu'une réparation, Vibedoctor ira plus vite."],
		],
	},
	final: {
		kicker: "MVP en 30 jours",
		lead: "Le mois prochain, cette tâche",
		accent: "pourrait se faire toute seule.",
		body: "Dites-moi quelle tâche vous mange la semaine. En 30 minutes, vous saurez si elle tient en 30 jours, et ce qu'il faudrait pour y arriver.",
		cta: "Réserver 30 minutes d'appel",
		secondary: "Plutôt réparer une app faite avec l'IA",
		note: "3 projets à la fois, jamais plus.",
	},
};

const it: MvpCopy = {
	seoTitle: "MVP in 30 giorni: il tuo metodo diventa software",
	seoDescription:
		"La tua azienda vive di fogli Excel, WhatsApp e copia-incolla. Progetti lo strumento con me, io lo costruisco, e al 30° giorno è online. Prezzo fisso, 100% tuo.",
	hero: {
		kicker: "MVP in 30 giorni",
		titleLead: "Il tuo metodo merita un software tutto suo.",
		titleAccent: "Online in 30 giorni.",
		intro:
			"La tua azienda vive di fogli Excel, WhatsApp e copia-incolla. Progetti lo strumento con me, io lo costruisco, e al 30° giorno è online sul tuo dominio. Non scrivi una riga di codice.",
		cta: "Prenota una call di 30 minuti",
		secondary: "Guarda il piano di 30 giorni",
		badges: ["Online in 30 giorni o continuo gratis", "Prezzo fisso", "3 progetti alla volta"],
	},
	pain: {
		kicker: "Il costo nascosto",
		titleLead: "Ogni nuovo cliente ti costa",
		titleAccent: "due ore di copia-incolla.",
		sub: "Nessuno lo fattura. Nessuno lo vede. Ma c'è, cliente dopo cliente, settimana dopo settimana.",
		receiptLabel: "Una pratica cliente tipo, oggi",
		rows: [
			["Ricopiare il contatto da WhatsApp nel foglio Excel", 8],
			["Rifare il preventivo partendo dal Word del mese scorso", 25],
			["Inviarlo, sollecitare, rimandare la versione giusta", 15],
			["Reinserire il cliente nel gestionale delle fatture", 12],
			["Creare la cartella su Drive e rinominare i file", 10],
			["Aggiornare il team su WhatsApp. E poi di nuovo", 15],
			["Rispondere a «a che punto è la mia pratica?»", 20],
			["Aggiornare il report del venerdì", 15],
		],
		totalLabel: "Per cliente",
		minutes: "min",
		monthLine: "10 nuovi clienti al mese sono 20 ore. Due giorni e mezzo di lavoro persi, ogni mese.",
		punch: "Non hai fondato un'azienda per fare copia-incolla.",
	},
	alternatives: {
		kicker: "Le tue opzioni",
		titleLead: "Probabilmente ne hai già provata",
		titleAccent: "almeno una.",
		items: [
			["Un altro abbonamento", "Pieghi il tuo metodo allo strumento di qualcun altro e paghi ogni mese 40 funzioni che non aprirai mai."],
			["Un'agenzia", "Tre mesi di riunioni e un capitolato di 40 pagine prima di vedere la prima schermata."],
			["Fai da te con l'AI (Lovable, Bolt…)", "Sorprendente il primo giorno. Si rompe il giorno in cui entra un vero cliente."],
			["Un freelance", "Finisci per fare il project manager, il tester e l'assistenza clienti."],
		],
		ours: ["MVP in 30 giorni", "Lo progetti con me. Io lo costruisco. Online in 30 giorni, ed è tuo."],
		rescue: "Hai già un'app fatta con l'AI che funziona quasi? Vibedoctor la sistema.",
	},
	deal: {
		kicker: "Cosa ottieni",
		titleLead: "Uno strumento costruito sul tuo metodo.",
		titleAccent: "Con tutto quello che serve per funzionare.",
		sub: "Non un mockup, non una demo. Un software che il tuo team usa dal lunedì mattina.",
		items: [
			["Una funzione chiave", "Quella che elimina il tuo collo di bottiglia più grande, più fino a 5 funzioni di supporto scelte insieme."],
			["Ogni schermata approvata prima", "Vedi e approvi ogni schermata prima che venga scritta una sola riga di codice. Nessuna sorpresa al 30° giorno."],
			["Online sul tuo dominio", "Accessi e ruoli veri, i tuoi dati importati, hosting in Europa e GDPR fin dal primo giorno."],
			["100% tuo", "Codice, dati, hosting e dominio a tuo nome. Se un giorno smettiamo di lavorare insieme, non si spegne nulla."],
			["Un passaggio di consegne che regge", "Un'ora di passaggio di consegne, una guida scritta per il team e una roadmap per i 90 giorni successivi."],
			["30 giorni di assistenza", "Ogni bug trovato nei 30 giorni dopo il lancio viene corretto gratis."],
		],
	},
	plan: {
		kicker: "Il piano di 30 giorni",
		titleLead: "Tre fasi, una data.",
		titleAccent: "Circa sei ore del tuo tempo.",
		sub: "Tu porti il metodo. Io mi occupo di tutto il resto, e vedi i progressi ogni settimana.",
		yourTime: "Il tuo tempo",
		steps: [
			["Giorni 1–7", "Progettiamo", "Due workshop da 90 minuti. Mappiamo il tuo metodo, scegliamo la funzione chiave e disegniamo ogni schermata. Il perimetro viene fissato per iscritto al 7° giorno.", "3 h"],
			["Giorni 8–21", "Costruisco", "Il prodotto vero, non un mockup. Una demo di 30 minuti ogni venerdì sulla versione online: sai sempre a che punto siamo.", "30 min / settimana"],
			["Giorni 22–30", "Sei online", "I tuoi dati importati, i primi utenti dentro, correzioni in giornata e un'ora di passaggio di consegne al team.", "2 h"],
		],
		total: "In totale: circa 6 ore del tuo tempo in 30 giorni.",
	},
	guarantee: {
		kicker: "Rischio zero",
		titleLead: "Il rischio lo prendo io.",
		titleAccent: "Il software resta a te.",
		items: [
			["Online in 30 giorni, o continuo gratis", "Il perimetro è fissato al 7° giorno, quindi rispettare la data è compito mio. Se al 30° giorno non è online, continuo senza costi finché non lo è."],
			["Un prezzo fisso che non cambia", "Concordato prima di iniziare, una volta chiaro il perimetro. Niente fatturazione a ore, niente fatture a sorpresa."],
			["Puoi fermarti dopo la prima settimana", "Le schermate non ti convincono? Ci fermiamo lì. Tieni i design e paghi solo la settimana di progettazione."],
		],
	},
	proof: {
		kicker: "Prove, non promesse",
		titleLead: "Software che già",
		titleAccent: "fa guadagnare i suoi proprietari.",
		items: [
			["100k€", "generati nel primo mese di un lancio che abbiamo sviluppato (cliente anonimo)", "/wrapped"],
			["49€", "per agente al mese: est8, il nostro SaaS, dall'idea ai primi clienti paganti", "/work/est8"],
			["Dal contatto al contratto", "un unico flusso che ha sostituito i fogli Excel di un'agenzia immobiliare", "/work/a-meego"],
		],
		more: "Guarda tutti i casi studio",
	},
	fit: {
		kicker: "Fa per te?",
		titleLead: "Pensato per imprenditori",
		titleAccent: "stanchi del copia-incolla.",
		yesTitle: "Fa per te se",
		yes: [
			"Lo stesso processo ti ruba ore, ogni settimana",
			"Conosci i tuoi clienti e il tuo metodo meglio di chiunque altro",
			"Vuoi una cosa che funziona, non una roadmap di 40 pagine",
			"Puoi dedicarci circa 6 ore in 30 giorni",
		],
		noTitle: "Non fa per te se",
		no: [
			"Hai un'idea vaga e nessun utente",
			"Vuoi tutte le funzioni nella prima versione",
			"Cerchi il preventivo più economico",
		],
	},
	faq: {
		kicker: "Domande",
		titleLead: "Le tue domande,",
		titleAccent: "risposte dirette.",
		items: [
			["Devo saper programmare?", "No. Tu porti il metodo, io porto il software. Non toccherai mai una riga di codice."],
			["Quanto del mio tempo serve?", "Circa 6 ore in 30 giorni: due workshop la prima settimana, una demo di 30 minuti ogni venerdì e il passaggio di consegne."],
			["E se al 30° giorno non è online?", "Continuo gratis finché non lo è. Il perimetro è fissato al 7° giorno: rispettare la data è compito mio, non tuo."],
			["Quanto costa?", "Un prezzo fisso, concordato dopo la prima call una volta chiaro il perimetro. Non cambia durante i 30 giorni."],
			["Di chi sono il codice e i dati?", "Tuoi. Codice, dati, hosting e dominio sono a tuo nome dal primo giorno. Niente dipende da me per funzionare."],
			["Cosa succede dopo il 30° giorno?", "I bug vengono corretti gratis per 30 giorni. Poi lo gestisci da solo, oppure pianifichiamo insieme la versione 2 in base a ciò che fanno davvero i tuoi utenti."],
			["Ho già iniziato con Lovable, Bolt o ChatGPT.", "Portalo. Teniamo ciò che funziona e ricostruiamo ciò che è fragile. Se serve solo una riparazione, Vibedoctor è la strada più veloce."],
		],
	},
	final: {
		kicker: "MVP in 30 giorni",
		lead: "Il mese prossimo, quel processo",
		accent: "potrebbe andare da solo.",
		body: "Dimmi quale attività ti mangia la settimana. In 30 minuti saprai se sta in 30 giorni e cosa servirebbe.",
		cta: "Prenota una call di 30 minuti",
		secondary: "Sistemare un'app fatta con l'AI",
		note: "3 progetti alla volta, mai di più.",
	},
};

/** French typography: no-break space before ? ! : ; » % € and after «. */
function frenchSpacing<T>(value: T): T {
	if (typeof value === "string") {
		return value.replace(/ ([?!:;»%€])/g, "\u00a0$1").replace(/« /g, "«\u00a0") as T;
	}
	if (Array.isArray(value)) return value.map(frenchSpacing) as T;
	if (value && typeof value === "object") {
		return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, frenchSpacing(item)])) as T;
	}
	return value;
}

export const mvpCopy: Record<SiteLocale, MvpCopy> = { en, fr: frenchSpacing(fr), it };
