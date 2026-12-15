import type { SiteLocale } from "./siteContent";

/**
 * Case studies for /work. Sources: Loïc's 2026 portfolio inventory, the 2026
 * git history of each project, and the live sites (screenshots, Dec 2026).
 * Only verified facts: no adoption, traffic or time-saved figures until a
 * client confirms them. Commit counts are Loïc's own commits in 2026.
 */

export const caseSlugs = ["afocal", "mixologiq", "a-meego", "est8", "dataflow", "listingvid", "hans-lucas", "odyssey"] as const;
export type CaseSlug = (typeof caseSlugs)[number];

type L = Record<SiteLocale, string>;

export interface CaseImage {
	src: string;
	width: number;
	height: number;
	alt: L;
}

export interface CaseCopy {
	sector: string;
	title: string;
	summary: string;
	challenge: string;
	built: [string, string][];
	outcome: string;
	metrics: [string, string][];
}

export interface CaseStudy {
	slug: CaseSlug;
	name: string;
	url?: string;
	/** Client logo from public/logos/clients (official file), 120px tall. */
	logo?: { src: string; width: number };
	period: string;
	stack: string[];
	cover: CaseImage;
	gallery?: CaseImage[];
	/** Name of a LinkedIn recommendation (proofContent) tied to this project. */
	quoteFrom?: string;
	copy: Record<SiteLocale, CaseCopy>;
}

export const caseStudies: CaseStudy[] = [
	{
		slug: "afocal",
		quoteFrom: "Lisa Destrel",
		logo: { src: "/logos/clients/afocal.webp", width: 269 },
		name: "AFOCAL",
		url: "https://www.afocal.fr",
		period: "Mar – Oct 2026",
		stack: ["Next.js", "PostgreSQL", "WordPress plugin", "Lyra payments", "G&M integration"],
		cover: {
			src: "/images/afocal-catalog.webp",
			width: 1374,
			height: 868,
			alt: {
				en: "AFOCAL BAFA and BAFD course catalog with filters and 519 sessions found",
				fr: "Catalogue des formations BAFA et BAFD de l'AFOCAL, avec filtres et 519 sessions trouvées",
				it: "Catalogo dei corsi BAFA e BAFD di AFOCAL, con filtri e 519 sessioni trovate",
			},
		},
		gallery: [
			{
				src: "/images/afocal-home.webp",
				width: 1374,
				height: 868,
				alt: { en: "The new AFOCAL homepage", fr: "La nouvelle page d'accueil de l'AFOCAL", it: "La nuova homepage di AFOCAL" },
			},
		],
		copy: {
			en: {
				sector: "Youth training · France",
				title: "A national training network takes back control of its website, registrations and payments.",
				summary: "A staff CRM, a registration API and a new WordPress catalog, built around the training software AFOCAL already runs on.",
				challenge:
					"AFOCAL trains youth leaders and directors (BAFA, BAFD) across France. Its old website ran on an outdated PHP stack: hard to update, and publishing courses, taking registrations and collecting payments all depended on it. The brief was to give the team back control, without replacing G&M, the training software that holds every session and booking.",
				built: [
					["Registration API around G&M", "A PostgreSQL-backed API imports sessions and availability from G&M, re-checks seats before registration and payment, and writes registrations and balance payments back to the legacy system."],
					["Public catalog and sign-up", "A WordPress plugin powers the BAFA and BAFD catalog and registration flow. Staff choose which sessions are listed; partner sessions can stay unlisted and still take registrations by direct link."],
					["Staff CRM", "Next.js dashboards by delegation, a session calendar, participant lists and registration records, with roles and exports."],
					["Payments and follow-up", "Lyra checkout with deposits and balances, booking references, status tracking and payment links staff can send when a registration needs a nudge. Editable emails, sync logs and retry buttons."],
				],
				outcome:
					"AFOCAL edits its own website and catalog again. Staff handle online registrations, payment follow-up and exceptions from one CRM, while G&M stays the system of record. 112,136 historical transactions were imported and verified so staff can look up any past booking.",
				metrics: [
					["112,136", "historical transactions imported and verified"],
					["519", "open sessions in the live catalog when we checked (Dec 2026)"],
					["8 months", "of delivery, 277 commits"],
				],
			},
			fr: {
				sector: "Formation · France",
				title: "Un réseau national de formation reprend la main sur son site, ses inscriptions et ses paiements.",
				summary: "Un CRM, une API d'inscription et un nouveau catalogue WordPress, construits autour du logiciel de formation que l'AFOCAL utilise déjà.",
				challenge:
					"L'AFOCAL forme des animateurs et des directeurs (BAFA, BAFD) partout en France. L'ancien site tournait sur une pile PHP vieillissante : difficile à mettre à jour, alors que la publication des formations, les inscriptions et les paiements en dépendaient. L'objectif : rendre la main à l'équipe, sans remplacer G&M, le logiciel qui contient chaque session et chaque réservation.",
				built: [
					["API d'inscription autour de G&M", "Une API adossée à PostgreSQL importe sessions et disponibilités depuis G&M, revérifie les places avant l'inscription et le paiement, puis renvoie inscriptions et soldes vers le système existant."],
					["Catalogue public et inscription", "Un plugin WordPress alimente le catalogue BAFA et BAFD et le parcours d'inscription. L'équipe choisit les sessions publiées ; une session partenaire peut rester masquée tout en acceptant des inscriptions par lien direct."],
					["CRM pour l'équipe", "Tableaux de bord Next.js par délégation, calendrier des sessions, listes de participants et fiches d'inscription, avec rôles et exports."],
					["Paiements et relances", "Paiement Lyra avec acompte et solde, références de réservation, suivi des statuts et liens de paiement à envoyer quand une inscription bloque. E-mails modifiables, journaux de synchronisation et relance en un clic."],
				],
				outcome:
					"L'AFOCAL modifie de nouveau elle-même son site et son catalogue. L'équipe gère inscriptions en ligne, relances de paiement et cas particuliers depuis un seul CRM, et G&M reste la référence. 112 136 transactions historiques ont été importées et vérifiées pour retrouver n'importe quelle réservation passée.",
				metrics: [
					["112 136", "transactions historiques importées et vérifiées"],
					["519", "sessions ouvertes dans le catalogue en ligne (déc. 2026)"],
					["8 mois", "de travail, 277 commits"],
				],
			},
			it: {
				sector: "Formazione · Francia",
				title: "Una rete nazionale di formazione riprende il controllo del sito, delle iscrizioni e dei pagamenti.",
				summary: "Un CRM, un'API di iscrizione e un nuovo catalogo WordPress, costruiti attorno al software di formazione che AFOCAL usa già.",
				challenge:
					"AFOCAL forma animatori e direttori (BAFA, BAFD) in tutta la Francia. Il vecchio sito girava su uno stack PHP datato: difficile da aggiornare, mentre pubblicazione dei corsi, iscrizioni e pagamenti dipendevano da lui. L'obiettivo: restituire il controllo al team senza sostituire G&M, il software che contiene ogni sessione e prenotazione.",
				built: [
					["API di iscrizione attorno a G&M", "Un'API su PostgreSQL importa sessioni e disponibilità da G&M, ricontrolla i posti prima di iscrizione e pagamento e rimanda iscrizioni e saldi al sistema esistente."],
					["Catalogo pubblico e iscrizione", "Un plugin WordPress gestisce il catalogo BAFA e BAFD e il flusso di iscrizione. Il team sceglie quali sessioni pubblicare; una sessione partner può restare nascosta e ricevere iscrizioni tramite link diretto."],
					["CRM per il team", "Dashboard Next.js per delegazione, calendario delle sessioni, elenchi partecipanti e schede di iscrizione, con ruoli ed export."],
					["Pagamenti e solleciti", "Checkout Lyra con acconto e saldo, riferimenti di prenotazione, stato dei pagamenti e link da inviare quando un'iscrizione si blocca. Email modificabili, log di sincronizzazione e retry."],
				],
				outcome:
					"AFOCAL modifica di nuovo da sola il sito e il catalogo. Il team gestisce iscrizioni online, solleciti di pagamento ed eccezioni da un solo CRM, mentre G&M resta il sistema di riferimento. 112.136 transazioni storiche sono state importate e verificate per ritrovare qualsiasi prenotazione passata.",
				metrics: [
					["112.136", "transazioni storiche importate e verificate"],
					["519", "sessioni aperte nel catalogo online (dic. 2026)"],
					["8 mesi", "di lavoro, 277 commit"],
				],
			},
		},
	},
	{
		slug: "mixologiq",
		logo: { src: "/logos/clients/mixologiq.webp", width: 511 },
		name: "Mixologiq",
		url: "https://mixologiq.com",
		period: "Since Sep 2024",
		stack: ["Raspberry Pi", "Astro", "React", "WebSockets", "Next.js", "Tailwind CSS", "i18next", "Playwright"],
		cover: {
			src: "/images/mixologiq-screenshot.webp",
			width: 1440,
			height: 1000,
			alt: { en: "Mixologiq website", fr: "Site de Mixologiq", it: "Sito di Mixologiq" },
		},
		copy: {
			en: {
				sector: "Connected hardware · Hospitality",
				title: "Front-end lead for a fleet of connected cocktail machines, from the Raspberry Pi touchscreen to the back office.",
				summary: "Since 2024 we have led front-end development at Mixologiq: the touchscreen app that runs on the machines' Raspberry Pi, and the back office operators use to run the fleet.",
				challenge:
					"Mixologiq builds precision cocktail machines, the Mixo8 and the Mixo20. Each machine has a touchscreen driven by a Raspberry Pi, and the same software has to run every model and hardware revision. Bar staff need fast controls that work with a finger; operators need to compare machines across a fleet and understand why one behaved differently on a given day. We own both front-ends and work alongside the company's back-end and hardware team.",
				built: [
					["Front-end lead", "We set the architecture and ship most of the front-end work on both apps, with versioned releases to development and production."],
					["Touchscreen app on Raspberry Pi", "Astro and React, typed end to end, with live machine status over WebSockets. One codebase supports the Mixo8 and both Mixo20 versions, including screen orientation and boot behavior on the Pi."],
					["On-machine flows", "Wi-Fi onboarding ordered by signal strength, hidden networks, on-screen keyboards, staff access, installation and cleaning flows, in several languages."],
					["Fleet back office", "A Next.js workspace with cocktail history, cleaning cycles, pump usage and KPIs, all with the same date and time filters, plus PDF and CSV exports."],
					["Localized documentation", "Screen8n generates manual screenshots with Playwright and overlays translations, so the documentation keeps up with the interface."],
				],
				outcome:
					"A technician can connect a Mixo20 to a hidden network from the machine itself, and an operator can pull a date-specific history of that machine from the office. Over two years we have written most of the front-end code on both apps.",
				metrics: [
					["2,100+", "front-end commits since 2024"],
					["Mixo8 + Mixo20", "one touchscreen app for every model"],
					["Raspberry Pi", "runs the on-machine interface"],
				],
			},
			fr: {
				sector: "Objets connectés · Hôtellerie",
				title: "Nous pilotons le front-end d'une flotte de machines à cocktails connectées, de l'écran tactile sur Raspberry Pi au back-office.",
				summary: "Depuis 2024, nous dirigeons le développement front-end de Mixologiq : l'app tactile qui tourne sur le Raspberry Pi des machines, et le back-office des opérateurs.",
				challenge:
					"Mixologiq conçoit des machines à cocktails de précision, la Mixo8 et la Mixo20. Chaque machine a un écran tactile piloté par un Raspberry Pi, et le même logiciel doit faire tourner chaque modèle et chaque révision matérielle. Au bar, il faut des commandes rapides au doigt ; pour une flotte, il faut comparer les machines et comprendre pourquoi l'une d'elles s'est comportée différemment un jour donné. Nous portons les deux front-ends, aux côtés de l'équipe back-end et hardware.",
				built: [
					["Direction du front-end", "Nous définissons l'architecture et livrons l'essentiel du front-end des deux apps, avec des versions publiées en développement et en production."],
					["App tactile sur Raspberry Pi", "Astro et React, typés de bout en bout, avec l'état de la machine en temps réel via WebSockets. Une seule base de code pour la Mixo8 et les deux versions de Mixo20, y compris l'orientation d'écran et le démarrage du Pi."],
					["Parcours sur la machine", "Wi-Fi trié par signal, réseaux masqués, claviers à l'écran, accès équipe, installation et nettoyage, en plusieurs langues."],
					["Back-office de flotte", "Un espace Next.js avec historique des cocktails, cycles de nettoyage, usage des pompes et KPI, tous filtrés par les mêmes dates et heures, avec exports PDF et CSV."],
					["Documentation traduite", "Screen8n génère les captures des manuels avec Playwright et y superpose les traductions, pour que la documentation suive l'interface."],
				],
				outcome:
					"Un technicien peut connecter une Mixo20 à un réseau masqué depuis la machine, et un opérateur peut sortir l'historique de cette machine sur une date précise depuis le bureau. En deux ans, nous avons écrit l’essentiel du code front-end des deux apps.",
				metrics: [
					["2 100+", "commits front-end depuis 2024"],
					["Mixo8 + Mixo20", "une seule app tactile pour tous les modèles"],
					["Raspberry Pi", "fait tourner l'interface de la machine"],
				],
			},
			it: {
				sector: "Hardware connesso · Hospitality",
				title: "Lead front-end per una flotta di macchine da cocktail connesse, dal touchscreen su Raspberry Pi al back office.",
				summary: "Dal 2024 guidiamo lo sviluppo front-end di Mixologiq: l'app touch che gira sul Raspberry Pi delle macchine e il back office degli operatori.",
				challenge:
					"Mixologiq costruisce macchine da cocktail di precisione, la Mixo8 e la Mixo20. Ogni macchina ha un touchscreen gestito da un Raspberry Pi, e lo stesso software deve far girare ogni modello e revisione hardware. Al bancone servono comandi rapidi; per una flotta serve confrontare le macchine e capire perché una si è comportata diversamente in un certo giorno. Seguiamo entrambi i front-end, insieme al team back-end e hardware.",
				built: [
					["Lead front-end", "Definiamo l'architettura e consegniamo la maggior parte del front-end delle due app, con release versionate in sviluppo e produzione."],
					["App touch su Raspberry Pi", "Astro e React, tipizzati end to end, con lo stato della macchina in tempo reale via WebSocket. Un solo codice per la Mixo8 e le due versioni di Mixo20, incluse orientazione dello schermo e avvio del Pi."],
					["Flussi sulla macchina", "Wi-Fi ordinato per segnale, reti nascoste, tastiere a schermo, accesso staff, installazione e pulizia, in più lingue."],
					["Back office di flotta", "Uno spazio Next.js con storico cocktail, cicli di pulizia, uso delle pompe e KPI, tutti con gli stessi filtri di data e ora, ed export PDF e CSV."],
					["Documentazione tradotta", "Screen8n genera gli screenshot dei manuali con Playwright e sovrappone le traduzioni, così la documentazione segue l'interfaccia."],
				],
				outcome:
					"Un tecnico può collegare una Mixo20 a una rete nascosta dalla macchina, e un operatore può estrarre lo storico di quella macchina per una data precisa dall'ufficio. In due anni abbiamo scritto la maggior parte del codice front-end delle due app.",
				metrics: [
					["2.100+", "commit front-end dal 2024"],
					["Mixo8 + Mixo20", "una sola app touch per ogni modello"],
					["Raspberry Pi", "fa girare l'interfaccia della macchina"],
				],
			},
		},
	},
	{
		slug: "a-meego",
		logo: { src: "/logos/clients/a-meego.webp", width: 300 },
		name: "A-Meego",
		url: "https://a-meego.com",
		period: "2026",
		stack: ["CRM", "PostgreSQL", "Website", "Kanban"],
		cover: {
			src: "/images/a-meego-team.webp",
			width: 1200,
			height: 900,
			alt: { en: "The A-Meego team in their Bangkok agency", fr: "L'équipe A-Meego dans son agence de Bangkok", it: "Il team A-Meego nella sua agenzia di Bangkok" },
		},
		gallery: [
			{
				src: "/images/a-meego-screenshot.webp",
				width: 1440,
				height: 1000,
				alt: { en: "A-Meego website", fr: "Site d'A-Meego", it: "Sito di A-Meego" },
			},
		],
		quoteFrom: "Thierry Martino",
		copy: {
			en: {
				sector: "Real estate agency · Bangkok",
				title: "A CRM and website that follow a rental from first lead to lease expiry.",
				summary: "Lead conversion, tenant records and signed leases connected, so a property's availability follows the real contract.",
				challenge:
					"A-Meego rents and sells property in Bangkok. If the CRM treats a lead, a tenant and a live contract as the same thing, a property shows as occupied or free at the wrong moment. Staff also needed to see upcoming lease expirations in the tool they already use.",
				built: [
					["Lead to lease", "Converting a lead creates the lease, and rental contracts live on the tenant's profile."],
					["Occupancy that follows contracts", "A property's status follows active contracts. Expiry waits for the end date, checks for overlapping leases and keeps statuses like sold or under offer."],
					["Expiry reminders", "One task per lease, scheduled on Thai business days, visible in the agency's Kanban."],
				],
				outcome:
					"Contract overlap, expiry and reminder rules were tested against PostgreSQL, and the Kanban flow was checked in a browser. The same work later became the starting point for est8, our own CRM agent for agencies.",
				metrics: [
					["Lead → lease", "one connected flow"],
					["Thai", "business-day calendar for reminders"],
				],
			},
			fr: {
				sector: "Agence immobilière · Bangkok",
				title: "Un CRM et un site qui suivent une location du premier contact à la fin du bail.",
				summary: "Prospects, fiches locataires et baux signés sont reliés, pour que la disponibilité d'un bien suive le vrai contrat.",
				challenge:
					"A-Meego loue et vend des biens à Bangkok. Si le CRM confond un prospect, un locataire et un contrat en cours, un bien apparaît occupé ou libre au mauvais moment. L'équipe devait aussi voir les fins de bail à venir dans l'outil qu'elle utilise déjà.",
				built: [
					["Du prospect au bail", "Convertir un prospect crée le bail, et les contrats de location vivent sur la fiche du locataire."],
					["Occupation alignée sur les contrats", "Le statut d'un bien suit les contrats actifs. L'expiration attend la date de fin, vérifie les chevauchements et préserve les statuts comme vendu ou sous offre."],
					["Rappels de fin de bail", "Une tâche par bail, planifiée sur les jours ouvrés thaïlandais, visible dans le Kanban de l'agence."],
				],
				outcome:
					"Les règles de chevauchement, d'expiration et de rappel ont été testées sur PostgreSQL, et le Kanban vérifié dans le navigateur. Ce travail est ensuite devenu le point de départ d'est8, notre propre agent CRM pour agences.",
				metrics: [
					["Prospect → bail", "un seul parcours relié"],
					["Thaï", "calendrier des jours ouvrés pour les rappels"],
				],
			},
			it: {
				sector: "Agenzia immobiliare · Bangkok",
				title: "Un CRM e un sito che seguono un affitto dal primo lead alla scadenza del contratto.",
				summary: "Conversione dei lead, schede inquilino e contratti firmati collegati, così la disponibilità di un immobile segue il contratto reale.",
				challenge:
					"A-Meego affitta e vende immobili a Bangkok. Se il CRM confonde un lead, un inquilino e un contratto attivo, un immobile risulta occupato o libero nel momento sbagliato. Il team doveva anche vedere le scadenze in arrivo nello strumento che già usa.",
				built: [
					["Dal lead al contratto", "Convertire un lead crea il contratto, e i contratti di affitto stanno sulla scheda dell'inquilino."],
					["Occupazione legata ai contratti", "Lo stato di un immobile segue i contratti attivi. La scadenza aspetta la data di fine, controlla le sovrapposizioni e mantiene stati come venduto o in trattativa."],
					["Promemoria di scadenza", "Un task per contratto, pianificato sui giorni lavorativi thailandesi, visibile nel Kanban dell'agenzia."],
				],
				outcome:
					"Le regole di sovrapposizione, scadenza e promemoria sono state testate su PostgreSQL e il Kanban verificato nel browser. Lo stesso lavoro è poi diventato il punto di partenza di est8, il nostro agente CRM per agenzie.",
				metrics: [
					["Lead → contratto", "un solo flusso collegato"],
					["Thai", "calendario dei giorni lavorativi per i promemoria"],
				],
			},
		},
	},
	{
		slug: "est8",
		name: "est8",
		url: "https://est8.app",
		period: "Jan – Dec 2026",
		stack: ["Next.js", "AI agent", "WhatsApp", "CRM integrations"],
		cover: {
			src: "/images/est8-app.webp",
			width: 1300,
			height: 540,
			alt: {
				en: "est8 on mobile: morning brief, WhatsApp reply, agent chat, pipeline and voice note",
				fr: "est8 sur mobile : brief du matin, réponse WhatsApp, agent, pipeline et note vocale",
				it: "est8 su mobile: brief del mattino, risposta WhatsApp, agente, pipeline e nota vocale",
			},
		},
		copy: {
			en: {
				sector: "Our own SaaS · Real estate",
				title: "est8: the AI agent for real estate agents, designed, built and sold by us.",
				summary: "Our own product. It answers leads, books viewings, updates the CRM and briefs every agent in the morning.",
				challenge:
					"After building CRMs for agencies, we kept seeing the same gap: leads arrive on WhatsApp, email and portals at all hours, and the CRM is only as good as what agents have time to type in. est8 is our answer, and running it ourselves keeps us honest about scope, cost and what users actually do.",
				built: [
					["Agency workspace", "Organization setup, contact pipelines, settings and integration views in a Next.js app."],
					["Copilot that knows the agency", "An agent chat that works with the current organization's contacts and pipeline, with fast startup and streaming replies."],
					["Product site", "est8.app introduces the product, its integrations, a demo and a free trial."],
				],
				outcome:
					"est8 is live and sold at €49 per agent per month, with a 7-day free trial. It is the product we point to when someone asks whether we can take a SaaS from idea to paying users.",
				metrics: [
					["€49", "per agent per month"],
					["7 days", "free trial"],
					["276", "commits in 2026"],
				],
			},
			fr: {
				sector: "Notre SaaS · Immobilier",
				title: "est8 : l'agent IA des agents immobiliers, conçu, construit et vendu par nous.",
				summary: "Notre propre produit. Il répond aux prospects, organise les visites, tient le CRM à jour et fait le point avec chaque agent le matin.",
				challenge:
					"Après avoir construit des CRM pour des agences, nous voyions toujours le même manque : les demandes arrivent sur WhatsApp, par e-mail et via les portails à toute heure, et le CRM ne vaut que ce que les agents ont le temps d'y saisir. est8 est notre réponse, et l'exploiter nous-mêmes nous garde lucides sur le périmètre, les coûts et les usages réels.",
				built: [
					["Espace agence", "Création d'organisation, pipelines de contacts, réglages et intégrations dans une app Next.js."],
					["Un copilote qui connaît l'agence", "Un chat agent qui travaille avec les contacts et le pipeline de l'organisation en cours, avec démarrage rapide et réponses en streaming."],
					["Site produit", "est8.app présente le produit, ses intégrations, une démo et un essai gratuit."],
				],
				outcome:
					"est8 est en ligne et vendu 49 € par agent et par mois, avec 7 jours d'essai gratuit. C'est le produit que nous montrons quand on nous demande si nous savons mener un SaaS de l'idée aux premiers clients payants.",
				metrics: [
					["49 €", "par agent et par mois"],
					["7 jours", "d'essai gratuit"],
					["276", "commits en 2026"],
				],
			},
			it: {
				sector: "Il nostro SaaS · Immobiliare",
				title: "est8: l'agente AI per gli agenti immobiliari, progettato, costruito e venduto da noi.",
				summary: "Il nostro prodotto. Risponde ai lead, prenota le visite, aggiorna il CRM e prepara un brief per ogni agente al mattino.",
				challenge:
					"Dopo aver costruito CRM per agenzie, vedevamo sempre lo stesso vuoto: i lead arrivano su WhatsApp, email e portali a ogni ora, e il CRM vale quanto gli agenti hanno tempo di inserire. est8 è la nostra risposta, e gestirlo in prima persona ci tiene onesti su scope, costi e uso reale.",
				built: [
					["Spazio agenzia", "Creazione dell'organizzazione, pipeline dei contatti, impostazioni e integrazioni in un'app Next.js."],
					["Un copilota che conosce l'agenzia", "Una chat con l'agente che lavora su contatti e pipeline dell'organizzazione corrente, con avvio rapido e risposte in streaming."],
					["Sito prodotto", "est8.app presenta il prodotto, le integrazioni, una demo e una prova gratuita."],
				],
				outcome:
					"est8 è online e venduto a 49 € per agente al mese, con 7 giorni di prova gratuita. È il prodotto che mostriamo quando ci chiedono se sappiamo portare un SaaS dall'idea ai primi clienti paganti.",
				metrics: [
					["49 €", "per agente al mese"],
					["7 giorni", "di prova gratuita"],
					["276", "commit nel 2026"],
				],
			},
		},
	},
	{
		slug: "dataflow",
		logo: { src: "/logos/clients/dataflow.webp", width: 626 },
		name: "Dataflow",
		url: "https://dataflow.photo",
		period: "Aug – Dec 2026",
		stack: ["Lightroom plugin", "API", "IPTC", "C2PA", "AWS KMS"],
		cover: {
			src: "/images/dataflow-home.webp",
			width: 1374,
			height: 690,
			alt: {
				en: "Dataflow.photo homepage: photos leave complete, with automatic IPTC captions",
				fr: "Page d'accueil de Dataflow.photo : enrichissement IPTC automatique des photos",
				it: "Homepage di Dataflow.photo: arricchimento IPTC automatico delle foto",
			},
		},
		copy: {
			en: {
				sector: "Photojournalism · Content provenance",
				title: "Editorial metadata and Content Credentials for photographers, from Lightroom to the agency.",
				summary: "A metadata and provenance workflow that lets photographers deliver complete, signed images without spending the evening on captions.",
				challenge:
					"Photographers repeat the same editorial steps in their photo editor, a review tool and the agency that receives the images. Copying information by hand between them leads to inconsistent captions, places, filenames and rights.",
				built: [
					["Lightroom to API", "Delivery rules live in one API used by the Lightroom plugin, with shared export profiles and IPTC subjects."],
					["Cleaner metadata", "Capture location is kept separate from the editorial place, and exports carry rights preferences and provenance."],
					["Content Credentials", "JPEG exports carry a verifiable C2PA claim; the production signing certificate uses a non-exportable AWS KMS key."],
					["Product around it", "Waitlist and signup, image previews, credits and signing flows, plus a preproduction environment for safe testing."],
				],
				outcome:
					"Dataflow received C2PA Spec 2.4 conformance approval at Assurance Level 1 for JPEG claim generation and validation. The public opening is planned for December 15, 2026.",
				metrics: [
					["C2PA 2.4", "conformance, Assurance Level 1 (JPEG)"],
					["Lightroom", "plugin connected to one delivery API"],
					["560", "commits since August"],
				],
			},
			fr: {
				sector: "Photojournalisme · Provenance des contenus",
				title: "Métadonnées éditoriales et Content Credentials pour les photographes, de Lightroom à l'agence.",
				summary: "Une chaîne de métadonnées et de provenance pour livrer des images complètes et signées, sans y passer la soirée.",
				challenge:
					"Les photographes répètent les mêmes étapes éditoriales dans leur logiciel photo, un outil de relecture et l'agence qui reçoit les images. Recopier à la main entre ces outils crée des légendes, lieux, noms de fichiers et droits incohérents.",
				built: [
					["De Lightroom à l'API", "Les règles de livraison vivent dans une API utilisée par le plugin Lightroom, avec des profils d'export partagés et des sujets IPTC."],
					["Des métadonnées propres", "Le lieu de prise de vue reste distinct du lieu éditorial, et les exports portent les préférences de droits et la provenance."],
					["Content Credentials", "Les exports JPEG portent une signature C2PA vérifiable ; le certificat de production utilise une clé AWS KMS non exportable."],
					["Le produit autour", "Liste d'attente et inscription, aperçus d'images, crédits et signature, plus un environnement de préproduction pour tester sans risque."],
				],
				outcome:
					"Dataflow a obtenu l'approbation de conformité C2PA Spec 2.4 au niveau d'assurance 1, pour la génération et la validation de claims JPEG. L'ouverture publique est prévue le 15 décembre 2026.",
				metrics: [
					["C2PA 2.4", "conformité, niveau d'assurance 1 (JPEG)"],
					["Lightroom", "plugin relié à une API de livraison"],
					["560", "commits depuis août"],
				],
			},
			it: {
				sector: "Fotogiornalismo · Provenienza dei contenuti",
				title: "Metadati editoriali e Content Credentials per fotografi, da Lightroom all'agenzia.",
				summary: "Un flusso di metadati e provenienza per consegnare immagini complete e firmate, senza passarci la serata.",
				challenge:
					"I fotografi ripetono gli stessi passaggi editoriali nel software foto, in uno strumento di revisione e nell'agenzia che riceve le immagini. Copiare a mano tra questi strumenti crea didascalie, luoghi, nomi file e diritti incoerenti.",
				built: [
					["Da Lightroom all'API", "Le regole di consegna stanno in un'API usata dal plugin Lightroom, con profili di export condivisi e soggetti IPTC."],
					["Metadati puliti", "Il luogo di scatto resta separato dal luogo editoriale, e gli export portano preferenze sui diritti e provenienza."],
					["Content Credentials", "Gli export JPEG portano una firma C2PA verificabile; il certificato di produzione usa una chiave AWS KMS non esportabile."],
					["Il prodotto attorno", "Lista d'attesa e registrazione, anteprime, crediti e firma, più un ambiente di preproduzione per testare in sicurezza."],
				],
				outcome:
					"Dataflow ha ottenuto l'approvazione di conformità C2PA Spec 2.4 al livello di garanzia 1, per generazione e validazione di claim JPEG. L'apertura pubblica è prevista per il 15 dicembre 2026.",
				metrics: [
					["C2PA 2.4", "conformità, livello di garanzia 1 (JPEG)"],
					["Lightroom", "plugin collegato a un'API di consegna"],
					["560", "commit da agosto"],
				],
			},
		},
	},
	{
		slug: "listingvid",
		name: "ListingVid",
		url: "https://listingvid.xyz",
		period: "Jan – Aug 2026",
		stack: ["Video rendering", "AI analysis", "Billing", "Marketing site"],
		cover: {
			src: "/images/listingvid-home.webp",
			width: 1374,
			height: 868,
			alt: {
				en: "ListingVid homepage: turn listing photos into stunning videos",
				fr: "Page d'accueil de ListingVid : transformer les photos d'annonce en vidéos",
				it: "Homepage di ListingVid: trasformare le foto degli annunci in video",
			},
		},
		copy: {
			en: {
				sector: "Proptech · Video",
				title: "From property photos to listing videos, without a production step.",
				summary: "A product that turns the photos agents already have into ready-to-post listing videos.",
				challenge:
					"Making a video for every listing adds a production job to a workflow built around photos, property details and publishing deadlines. ListingVid starts from what the agent already has.",
				built: [
					["Import to video", "Paste a property page or upload media; the listing is analyzed, rendered and delivered to a video library."],
					["Guard rails", "Listing-page validation stops unrelated URLs before they enter the pipeline."],
					["Packages and billing", "Billing built around listing packages and entitlements."],
					["Marketing site", "Pages for specific listing portals and product comparisons."],
				],
				outcome:
					"One flow connects property import, video production, the library and billing. It is live at listingvid.xyz.",
				metrics: [
					["1", "flow: import, render, library, billing"],
					["484", "commits, January to August"],
				],
			},
			fr: {
				sector: "Proptech · Vidéo",
				title: "Des photos d'un bien à la vidéo d'annonce, sans étape de production.",
				summary: "Un produit qui transforme les photos que les agents ont déjà en vidéos d'annonce prêtes à publier.",
				challenge:
					"Faire une vidéo par annonce ajoute un travail de production à un quotidien déjà rythmé par les photos, les fiches et les délais de publication. ListingVid part de ce que l'agent a déjà.",
				built: [
					["De l'import à la vidéo", "Collez une page d'annonce ou envoyez les médias : le bien est analysé, rendu en vidéo et rangé dans une bibliothèque."],
					["Garde-fous", "La validation des pages d'annonce bloque les URL hors sujet avant qu'elles n'entrent dans le pipeline."],
					["Forfaits et facturation", "Une facturation construite autour de packs d'annonces et de droits."],
					["Site marketing", "Des pages par portail d'annonces et des comparatifs produit."],
				],
				outcome:
					"Un seul parcours relie import, production vidéo, bibliothèque et facturation. Il est en ligne sur listingvid.xyz.",
				metrics: [
					["1", "parcours : import, rendu, bibliothèque, facturation"],
					["484", "commits, de janvier à août"],
				],
			},
			it: {
				sector: "Proptech · Video",
				title: "Dalle foto dell'immobile al video dell'annuncio, senza fase di produzione.",
				summary: "Un prodotto che trasforma le foto che gli agenti hanno già in video pronti da pubblicare.",
				challenge:
					"Fare un video per ogni annuncio aggiunge un lavoro di produzione a una giornata già scandita da foto, schede e scadenze di pubblicazione. ListingVid parte da ciò che l'agente ha già.",
				built: [
					["Dall'import al video", "Incolla la pagina di un annuncio o carica i media: l'immobile viene analizzato, renderizzato e consegnato in una libreria video."],
					["Controlli", "La validazione delle pagine annuncio blocca gli URL non pertinenti prima che entrino nella pipeline."],
					["Pacchetti e fatturazione", "Fatturazione costruita attorno a pacchetti di annunci e diritti."],
					["Sito marketing", "Pagine per portale immobiliare e confronti di prodotto."],
				],
				outcome:
					"Un solo flusso collega import, produzione video, libreria e fatturazione. È online su listingvid.xyz.",
				metrics: [
					["1", "flusso: import, render, libreria, fatturazione"],
					["484", "commit, da gennaio ad agosto"],
				],
			},
		},
	},
	{
		slug: "hans-lucas",
		logo: { src: "/logos/clients/hans-lucas.webp", width: 414 },
		name: "Hans Lucas / MDALL",
		url: "https://www.hanslucas.com",
		period: "Dec 2025 – 2026",
		stack: ["Laravel 12", "Livewire", "NativePHP Mobile", "SQLite", "iOS + Android"],
		cover: {
			src: "/images/hans-lucas-app.webp",
			width: 1374,
			height: 830,
			alt: {
				en: "Illustration of the Hans Lucas Portfolio app: series grid on iOS and Android, offline-first, French and English",
				fr: "Illustration de l'app Hans Lucas Portfolio : grille de séries sur iOS et Android, hors ligne, français et anglais",
				it: "Illustrazione dell'app Hans Lucas Portfolio: griglia di serie su iOS e Android, offline, francese e inglese",
			},
		},
		copy: {
			en: {
				sector: "Photo agency · Media",
				title: "A mobile portfolio app for the photographers of Hans Lucas, built on the agency's MDALL platform.",
				summary: "An iOS and Android app that puts every photographer's series and publications in their pocket, offline, plus work on MDALL, the media platform behind hanslucas.com.",
				challenge:
					"Hans Lucas is a French photo agency and network whose photographers publish series every day. Its media platform, MDALL, holds the series, metadata and publication records. Photographers wanted to show a series or a tearsheet to an editor or a client from their phone, quickly, even without a connection.",
				built: [
					["Portfolio app for iOS and Android", "Laravel 12 and Livewire running on the device with NativePHP Mobile, with a local SQLite store: series, curated selections and the profile, in French and English."],
					["Offline-first", "Images download in the background after the first sync and are served locally, so a portfolio opens on a plane or in a basement."],
					["Secure link to MDALL", "Token-based sign-in against the MDALL API, stored in the iOS Keychain and Android Keystore, with native navigation and share sheet."],
					["Sharing and tearsheets", "Profile sharing with a QR code, series media and captions, and a tearsheet view aligned with series browsing."],
					["MDALL platform", "Contributions to the Laravel platform: keyword entry, company search and the deployment workflow."],
				],
				outcome:
					"The app ships through a versioned release workflow (v0.8.15 published on iOS after the versioning fix), and runs on both iOS and Android from one Laravel codebase.",
				metrics: [
					["iOS + Android", "from one Laravel codebase"],
					["Offline", "portfolios work without a connection"],
					["v0.8.15", "release published"],
				],
			},
			fr: {
				sector: "Agence photo · Médias",
				title: "Une app mobile de portfolio pour les photographes de Hans Lucas, construite sur la plateforme MDALL de l'agence.",
				summary: "Une app iOS et Android qui met les séries et parutions de chaque photographe dans sa poche, hors ligne, et des évolutions de MDALL, la plateforme média derrière hanslucas.com.",
				challenge:
					"Hans Lucas est une agence et un réseau de photographes français qui publient des séries chaque jour. Sa plateforme média, MDALL, contient les séries, métadonnées et parutions. Les photographes voulaient montrer une série ou une parution à un éditeur ou un client depuis leur téléphone, vite, même sans réseau.",
				built: [
					["App portfolio iOS et Android", "Laravel 12 et Livewire exécutés sur l'appareil avec NativePHP Mobile, base SQLite locale : séries, sélections et profil, en français et en anglais."],
					["Hors ligne d'abord", "Les images se téléchargent en arrière-plan après la première synchro et sont servies localement : un portfolio s'ouvre dans un avion ou un sous-sol."],
					["Connexion sécurisée à MDALL", "Authentification par jeton sur l'API MDALL, stockée dans le Trousseau iOS et le Keystore Android, avec navigation et partage natifs."],
					["Partage et parutions", "Partage du profil avec QR code, médias et légendes des séries, et une vue des parutions alignée sur la navigation des séries."],
					["Plateforme MDALL", "Contributions à la plateforme Laravel : saisie des mots-clés, recherche d'entreprises et déploiement."],
				],
				outcome:
					"L'app est livrée par un processus de publication versionné (v0.8.15 publiée sur iOS après la correction du versionnage) et tourne sur iOS et Android à partir d'une seule base Laravel.",
				metrics: [
					["iOS + Android", "une seule base Laravel"],
					["Hors ligne", "les portfolios marchent sans réseau"],
					["v0.8.15", "version publiée"],
				],
			},
			it: {
				sector: "Agenzia fotografica · Media",
				title: "Un'app mobile di portfolio per i fotografi di Hans Lucas, costruita sulla piattaforma MDALL dell'agenzia.",
				summary: "Un'app iOS e Android che mette in tasca serie e pubblicazioni di ogni fotografo, offline, più lavoro su MDALL, la piattaforma media dietro hanslucas.com.",
				challenge:
					"Hans Lucas è un'agenzia e una rete di fotografi francesi che pubblicano serie ogni giorno. La sua piattaforma media, MDALL, contiene serie, metadati e pubblicazioni. I fotografi volevano mostrare una serie o un tearsheet a un editore o a un cliente dal telefono, in fretta, anche senza rete.",
				built: [
					["App portfolio iOS e Android", "Laravel 12 e Livewire eseguiti sul dispositivo con NativePHP Mobile, con database SQLite locale: serie, selezioni e profilo, in francese e inglese."],
					["Offline prima di tutto", "Le immagini si scaricano in background dopo la prima sincronizzazione e sono servite in locale: un portfolio si apre anche in aereo."],
					["Accesso sicuro a MDALL", "Autenticazione a token sull'API MDALL, salvata nel Portachiavi iOS e nel Keystore Android, con navigazione e condivisione native."],
					["Condivisione e tearsheet", "Condivisione del profilo con QR code, media e didascalie delle serie, e una vista tearsheet allineata alla navigazione delle serie."],
					["Piattaforma MDALL", "Contributi alla piattaforma Laravel: parole chiave, ricerca aziende e deploy."],
				],
				outcome:
					"L'app viene rilasciata con un flusso di versioni (v0.8.15 pubblicata su iOS dopo il fix del versioning) e gira su iOS e Android da un solo codice Laravel.",
				metrics: [
					["iOS + Android", "da un solo codice Laravel"],
					["Offline", "i portfolio funzionano senza rete"],
					["v0.8.15", "release pubblicata"],
				],
			},
		},
	},
	{
		slug: "odyssey",
		logo: { src: "/logos/clients/odyssey.webp", width: 445 },
		name: "Odyssey",
		url: "https://odyssey.photo",
		period: "Aug – Nov 2026",
		stack: ["Astro", "Design tokens", "SEO", "Sitemaps"],
		cover: {
			src: "/images/odyssey-home.webp",
			width: 1374,
			height: 830,
			alt: {
				en: "Odyssey homepage: independent views, one engine",
				fr: "Page d'accueil d'Odyssey : des regards indépendants, un seul moteur",
				it: "Homepage di Odyssey: sguardi indipendenti, un solo motore",
			},
		},
		copy: {
			en: {
				sector: "Photo platform · Media",
				title: "A new public site and better search visibility for Odyssey, a platform for independent photo agencies.",
				summary: "Odyssey brings images from independent agencies and photo collectives into one search engine. We rebuilt its public site and made its collections easier to find.",
				challenge:
					"The redesign had to keep the photography and brand people already recognized, while giving contributors a site they could maintain. The collections themselves live in a separate discovery app that search engines struggled to crawl.",
				built: [
					["Astro rebuild", "The marketing site rebuilt in Astro with the original images, logos and brand colors."],
					["Design system", "Documented design decisions and shared tokens, plus a development-branch workflow for contributors."],
					["Discoverability", "Sitemaps, canonical metadata, static pagination, breadcrumbs and related-series links on the discovery app."],
				],
				outcome:
					"The new site is live at odyssey.photo, and the rebuild passed the repository's build and validation checks at handoff, with a documented way for the team to keep it up to date.",
				metrics: [
					["Astro", "public site rebuild"],
					["38", "commits, August to November"],
				],
			},
			fr: {
				sector: "Plateforme photo · Médias",
				title: "Un nouveau site public et un meilleur référencement pour Odyssey, plateforme d'agences photo indépendantes.",
				summary: "Odyssey réunit les images d'agences et de collectifs indépendants dans un seul moteur. Nous avons refait son site public et rendu ses collections plus faciles à trouver.",
				challenge:
					"La refonte devait garder les photos et la marque que le public connaissait, tout en donnant aux contributeurs un site facile à maintenir. Les collections vivent dans une app de découverte séparée, que les moteurs de recherche exploraient mal.",
				built: [
					["Refonte en Astro", "Le site vitrine reconstruit en Astro avec les images, logos et couleurs d'origine."],
					["Design system", "Décisions de design documentées et tokens partagés, plus un processus de contribution sur une branche de développement."],
					["Référencement", "Sitemaps, métadonnées canoniques, pagination statique, fils d'Ariane et séries liées sur l'app de découverte."],
				],
				outcome:
					"Le nouveau site est en ligne sur odyssey.photo ; la refonte a passé les contrôles de compilation et de validation du dépôt à la livraison, avec une méthode documentée pour que l'équipe le fasse vivre.",
				metrics: [
					["Astro", "refonte du site public"],
					["38", "commits, d'août à novembre"],
				],
			},
			it: {
				sector: "Piattaforma fotografica · Media",
				title: "Un nuovo sito pubblico e una migliore indicizzazione per Odyssey, piattaforma di agenzie fotografiche indipendenti.",
				summary: "Odyssey riunisce le immagini di agenzie e collettivi indipendenti in un solo motore. Abbiamo rifatto il sito pubblico e reso le collezioni più facili da trovare.",
				challenge:
					"Il redesign doveva mantenere le foto e il brand che il pubblico conosceva, dando ai contributori un sito facile da mantenere. Le collezioni vivono in un'app di scoperta separata, che i motori di ricerca esploravano male.",
				built: [
					["Rifacimento in Astro", "Il sito ricostruito in Astro con immagini, loghi e colori originali."],
					["Design system", "Decisioni di design documentate e token condivisi, più un flusso per i contributori su un branch di sviluppo."],
					["Indicizzazione", "Sitemap, metadati canonici, paginazione statica, breadcrumb e serie correlate sull'app di scoperta."],
				],
				outcome:
					"Il nuovo sito è online su odyssey.photo; il rifacimento ha superato i controlli di build e validazione del repository alla consegna, con un metodo documentato per tenerlo aggiornato.",
				metrics: [
					["Astro", "rifacimento del sito pubblico"],
					["38", "commit, da agosto a novembre"],
				],
			},
		},
	},
];

/** Smaller 2026 projects shown on the Work index, without their own page. */
export const moreWork: { name: string; text: L }[] = [
	{
		name: "Veitura",
		text: {
			en: "veitura.net: buy and sell classic and exceptional cars, with advisors across France.",
			fr: "veitura.net : achat et vente de voitures de collection et d'exception, avec des conseillers partout en France.",
			it: "veitura.net: compravendita di auto d'epoca e di prestigio, con consulenti in tutta la Francia.",
		},
	},
	{
		name: "Safenet Systems",
		text: {
			en: "safenet-systems.fr: alarm, video surveillance and access control installer in Bordeaux.",
			fr: "safenet-systems.fr : installateur d'alarmes, vidéosurveillance et contrôle d'accès à Bordeaux.",
			it: "safenet-systems.fr: installatore di allarmi, videosorveglianza e controllo accessi a Bordeaux.",
		},
	},
	{
		name: "SafePlan",
		text: {
			en: "Mobile plan editor for construction sites: upload a PDF plan, place equipment with a tap, attach photos.",
			fr: "Éditeur de plans mobile pour chantiers : importer un plan PDF, placer un équipement d'un tap, joindre des photos.",
			it: "Editor di planimetrie mobile per cantieri: carica un PDF, posiziona un'attrezzatura con un tap, allega foto.",
		},
	},
	{
		name: "GetCreatives",
		text: {
			en: "Brand-aware AI video workspace: brand context, scripts, avatars and reusable creative templates.",
			fr: "Atelier vidéo IA qui connaît la marque : contexte, scripts, avatars et modèles réutilisables.",
			it: "Workspace video AI che conosce il brand: contesto, script, avatar e template riutilizzabili.",
		},
	},
	{
		name: "La Côte Vintage",
		text: {
			en: "Bilingual classic-car valuation: make, model, year, condition and history, on mobile.",
			fr: "Estimation bilingue de voitures de collection : marque, modèle, année, état et historique, sur mobile.",
			it: "Valutazione bilingue di auto d'epoca: marca, modello, anno, condizioni e storia, su mobile.",
		},
	},
	{
		name: "WP AI Answer",
		text: {
			en: "Multi-tenant backend that turns Google “People also ask” questions into drafts on connected WordPress sites.",
			fr: "Backend multi-clients qui transforme les questions « Autres questions posées » de Google en brouillons WordPress.",
			it: "Backend multi-tenant che trasforma le domande “Altre domande” di Google in bozze WordPress.",
		},
	},
	{
		name: "Ora del Garda",
		text: {
			en: "Astro travel publication: photo-led homepage, hotel pages, destination hubs, search and image SEO.",
			fr: "Média voyage en Astro : accueil photo, pages hôtels, hubs destinations, recherche et SEO des images.",
			it: "Magazine di viaggio in Astro: homepage fotografica, pagine hotel, hub di destinazione, ricerca e SEO immagini.",
		},
	},
	{
		name: "Handmade Seller",
		text: {
			en: "Pricing MVP for French makers: work out a sale price that leaves a real margin.",
			fr: "MVP de calcul de prix pour les créateurs : trouver un prix de vente qui laisse une vraie marge.",
			it: "MVP di pricing per artigiani francesi: trovare un prezzo che lasci un margine reale.",
		},
	},
];

export interface WorkCopy {
	nav: string;
	kicker: string;
	title: string;
	titleAccent: string;
	intro: string;
	stats: [string, string][];
	read: string;
	visit: string;
	moreTitle: string;
	moreSub: string;
	challenge: string;
	built: string;
	outcome: string;
	stack: string;
	back: string;
	next: string;
	ctaLead: string;
	ctaAccent: string;
	ctaBody: string;
	seoTitle: string;
	seoDescription: string;
	allWork: string;
}

export const workCopy: Record<SiteLocale, WorkCopy> = {
	en: {
		nav: "Work",
		kicker: "Work · 2026",
		title: "What we shipped this year.",
		titleAccent: "Real clients, real operations.",
		intro: "Training networks, connected machines, real estate agencies, photo agencies and our own SaaS. Every figure on these pages comes from the project itself.",
		stats: [
			["2,700+", "commits shipped in 2026"],
			["8", "case studies"],
			["4", "countries with clients"],
			["1", "SaaS of our own"],
		],
		read: "Read the case study",
		visit: "Visit the live site",
		moreTitle: "Also shipped in 2026",
		moreSub: "Smaller builds, MVPs and internal tools.",
		challenge: "The starting point",
		built: "What we built",
		outcome: "What changed",
		stack: "Stack",
		back: "All work",
		next: "Next case study",
		ctaLead: "Your project could be the next one here.",
		ctaAccent: "Let's talk about it.",
		ctaBody: "Tell us about the workflow, the idea or the half-built product. You talk to the person who will build it.",
		seoTitle: "Work and case studies",
		seoDescription: "Case studies from Lomon Ventures: AFOCAL, Mixologiq, A-Meego, est8, Dataflow, ListingVid, Hans Lucas and Odyssey. Real products, verified results.",
		allWork: "See all case studies",
	},
	fr: {
		nav: "Réalisations",
		kicker: "Réalisations · 2026",
		title: "Ce que nous avons livré cette année.",
		titleAccent: "Pour de vrais clients.",
		intro: "Réseaux de formation, machines connectées, agences immobilières, agences photo et notre propre SaaS. Chaque chiffre de ces pages vient du projet lui-même.",
		stats: [
			["2 700+", "mises à jour livrées en 2026"],
			["8", "études de cas"],
			["4", "pays où nous avons des clients"],
			["1", "SaaS maison"],
		],
		read: "Lire l'étude de cas",
		visit: "Voir le site en ligne",
		moreTitle: "Aussi livré en 2026",
		moreSub: "Projets plus courts, MVP et outils internes.",
		challenge: "Le point de départ",
		built: "Ce que nous avons construit",
		outcome: "Ce qui a changé",
		stack: "Technologies",
		back: "Toutes les réalisations",
		next: "Étude de cas suivante",
		ctaLead: "Votre projet pourrait être le prochain.",
		ctaAccent: "Parlons-en.",
		ctaBody: "Parlez-nous du processus, de l'idée ou du produit à moitié construit. Vous échangez directement avec celui qui va le développer.",
		seoTitle: "Réalisations et études de cas",
		seoDescription: "Études de cas Lomon Ventures : AFOCAL, Mixologiq, A-Meego, est8, Dataflow, ListingVid, Hans Lucas et Odyssey. De vrais produits, des résultats vérifiés.",
		allWork: "Voir toutes les études de cas",
	},
	it: {
		nav: "Progetti",
		kicker: "Progetti · 2026",
		title: "Cosa abbiamo consegnato quest'anno.",
		titleAccent: "Clienti veri, operazioni vere.",
		intro: "Reti di formazione, macchine connesse, agenzie immobiliari, agenzie fotografiche e il nostro SaaS. Ogni numero in queste pagine viene dal progetto stesso.",
		stats: [
			["2.700+", "commit consegnati nel 2026"],
			["8", "casi studio"],
			["4", "paesi con clienti"],
			["1", "SaaS nostro"],
		],
		read: "Leggi il caso studio",
		visit: "Visita il sito",
		moreTitle: "Consegnato anche nel 2026",
		moreSub: "Progetti più brevi, MVP e strumenti interni.",
		challenge: "Il punto di partenza",
		built: "Cosa abbiamo costruito",
		outcome: "Cosa è cambiato",
		stack: "Tecnologie",
		back: "Tutti i progetti",
		next: "Caso studio successivo",
		ctaLead: "Il tuo progetto potrebbe essere il prossimo qui.",
		ctaAccent: "Parliamone.",
		ctaBody: "Raccontaci il workflow, l'idea o il prodotto a metà. Parli con la persona che lo costruirà.",
		seoTitle: "Progetti e casi studio",
		seoDescription: "Casi studio di Lomon Ventures: AFOCAL, Mixologiq, A-Meego, est8, Dataflow, ListingVid, Hans Lucas e Odyssey. Prodotti reali, risultati verificati.",
		allWork: "Vedi tutti i casi studio",
	},
};

export function findCase(slug: string) {
	return caseStudies.find((item) => item.slug === slug);
}
