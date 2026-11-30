// Englische Texte der Website (Can, 30.11.2026: „Englisch auswählbar … International eine Marke.“). Britisch-neutrales Englisch.
// Regeln wie auf Deutsch (UWG gilt auch auf Englisch): keine Garantien, keine Superlative/Alleinstellung, keine erfundenen Zahlen oder
// Kundenstimmen, Zeiten mit „usually“. Preise NIE fest schreiben, immer aus config/pakete-abo.ts (Formatierung en-GB mit €).
// Rechtstexte (Impressum, Datenschutz, AGB) werden NICHT übersetzt; EN-Seiten verlinken die deutschen Fassungen.
// ==Wort== = goldener Marker (lib/hl.ts).
import type { NavItem } from '../nav';
import type { BuehneTexte } from '../i18n';
import {
  ABO_PAKETE, KOMPLETTPAKET as K, EINMALIG_DAZU, LAUFZEIT_MONATE, VERLAENGERUNG_MONATE, KUENDIGUNGSFRIST_MONATE, SEITEN_MAX, aboPreisAb,
  type AboPaket,
} from '../pakete-abo';

// ── Preise (en-GB, €) ────────────────────────────────────────────────────────────────────────────────────────────────────
/** €54.99, €299, €1,000 – ganze Beträge ohne Cent, sonst mit Cent (wie euro() auf Deutsch) */
export const eur = (n: number) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);
export const eurAb = (n: number, ab = false) => `${ab ? 'from ' : ''}${eur(n)}`;

export const NETTO = 'net, plus VAT';
export const B2B = 'For businesses and self-employed only.';
export const UST_AUSLAND = 'For businesses outside Germany (e.g. Austria, Switzerland), VAT according to statutory rules (e.g. reverse charge).';
export const PREIS_HINWEIS = `All prices are net, plus statutory VAT. ${B2B} ${UST_AUSLAND}`;
export const LAUFZEIT = `${LAUFZEIT_MONATE}-month minimum term, then renews for ${VERLAENGERUNG_MONATE} months unless cancelled ${KUENDIGUNGSFRIST_MONATE} months before the end.`;
export const EINRICHTUNG_SOFTWARE = `plus one-off setup ${eurAb(K.einrichtung, K.einrichtungAb)} net`;
export const WEBSITE_AB = () => `Websites from ${eur(aboPreisAb())} net / month, no setup fee`;
export const SOFTWARE_AB = () => `Custom software ${eurAb(K.preis, K.ab)} net / month`;

/** Pakete auf Englisch (Preise und Reihenfolge aus ABO_PAKETE, Leistungen je id übersetzt) */
export const PAKET_EN: Record<AboPaket['id'], { name: string; kurz: string; fuer: string; leistungen: Record<string, string> }> = {
  basis: {
    name: 'Professional Website',
    kurz: 'Essentials',
    fuer: 'For a modern, professional web presence without the template look.',
    leistungen: {
      code: 'Hand-coded, no website builder',
      tempo: 'Fast loading times and a high-quality design',
      geraete: 'Works well on phone, tablet and desktop',
      betreuung: 'Hosting, security and support included',
      vorschau: 'Preview usually by the next working day',
    },
  },
  plus: {
    name: 'Website + Google & AI',
    kurz: 'Our recommendation',
    fuer: 'For winning new customers through Google and AI search.',
    leistungen: {
      google: 'Targeted search engine optimisation for Google',
      ki: 'Optimised for AI answers (ChatGPT & co.)',
      inhalte: 'Structured content designed to win enquiries',
      pflege: 'Ongoing care of your online visibility',
    },
  },
};

export const SOFTWARE_EN = {
  name: 'Custom software (web app)',
  kurz: 'For simpler internal processes or a customer portal.',
  kombi: 'Book it on its own or together with a website package.',
  leistungen: [
    'A web app built around the way you work',
    'Runs in the browser, nothing to install',
    'E.g. customer portal, calculator, job planning',
    'We take care of moving your data',
    'First prototype usually within 3 working days', // wie KOMPLETTPAKET.software[4] („in der Regel“)
  ],
};

/** Englische Pakete fertig zum Anzeigen (Preise aus pakete-abo.ts) */
export const paketeEn = () =>
  ABO_PAKETE.map((p) => ({
    id: p.id,
    preis: p.preis,
    empfohlen: !!p.empfohlen,
    ...PAKET_EN[p.id],
    baut: p.baut ? PAKET_EN[p.baut].name : undefined,
    liste: p.leistungen.map((l) => PAKET_EN[p.id].leistungen[l.id] ?? l.text),
  }));

/** Einmalige Extras (Festpreise aus EINMALIG_DAZU) */
const EXTRA_EN: Record<string, { name: string; text: string }> = {
  logo: { name: 'Logo', text: '3 drafts, 2 rounds of revisions, files for web and print.' },
  papiere: { name: 'Business stationery (DIN 5008)', text: 'Letterhead, quote and invoice in the same style.' },
  visitenkarten: { name: 'Business cards', text: 'Designed to match your logo, as a print-ready file. Printing is not included.' },
  signatur: { name: 'Email signature (DIN 5008)', text: 'One consistent signature for all your mailboxes.' },
  alle: { name: 'All four extras', text: 'Logo, business stationery, business cards and email signature together.' },
};
export const extrasEn = () => [...EINMALIG_DAZU.liste, EINMALIG_DAZU.gesamt].map((e) => ({ id: e.id, preis: e.preis, ...(EXTRA_EN[e.id] ?? { name: e.name, text: e.text }) }));

// ── Kopfzeile, Menü, Fußzeile ────────────────────────────────────────────────────────────────────────────────────────────
export const NAV_EN: NavItem[] = [
  {
    label: 'Services',
    children: [
      { label: 'Websites', path: '/en/services/#websites', icon: 'layout' },
      { label: 'Custom software (web app)', path: '/en/services/#software', icon: 'code' },
      { label: 'Industries', path: '/en/industries/', icon: 'users' },
    ],
  },
  { label: 'Pricing', path: '/en/pricing/' },
  { label: 'About', path: '/en/about/' },
  { label: 'Contact', path: '/en/contact/' },
];

export const UI_EN = {
  skip: 'Skip to content',
  logo: 'webgold, home',
  nav: 'Main navigation',
  navMobil: 'Mobile navigation',
  menueAuf: 'Open menu',
  menueZu: 'Close menu',
  cta: 'Free consultation',
  ctaPfad: '/en/contact/',
  sprache: 'Language',
  whatsapp: 'WhatsApp',
  whatsappSchreiben: 'Message us on WhatsApp',
  neuerTab: '(opens in a new tab)',
  zeiten: 'Monday to Friday, 9 am to 5 pm (CET)',
  antwort: 'We usually reply by the next working day.',
  stickyLabel: 'Quick contact',
  /** Vorlage für WhatsApp-Links auf englischen Seiten */
  waText: ['Hello webgold, I would like a free preview.', 'Company and industry: ', 'Website (or "none yet"): ', 'Town/city: '].join('\n'),
};

export const FOOTER_EN = {
  claim: 'Human advice. AI-assisted delivery. Continuous improvement.',
  leistungen: 'Services',
  unternehmen: 'Company',
  recht: 'Legal',
  links: {
    leistungen: [
      { label: 'Websites', path: '/en/services/#websites' },
      { label: 'Custom software (web app)', path: '/en/services/#software' },
      { label: 'Industries', path: '/en/industries/' },
      { label: 'Pricing', path: '/en/pricing/' },
    ],
    unternehmen: [
      { label: 'About us', path: '/en/about/' },
      { label: 'Contact', path: '/en/contact/' },
      { label: 'Deutsche Website', path: '/' },
    ],
    recht: [
      { label: 'Imprint (German)', path: '/impressum/' },
      { label: 'Privacy (German)', path: '/datenschutz/' },
      { label: 'Terms (German)', path: '/agb/' },
    ],
  },
  rechtHinweis: 'The German version is legally binding.',
  unten: (jahr: number, name: string, firma: string) => `© ${jahr} ${name} is a service of ${firma}. All prices net, plus statutory VAT.`,
};

// ── Nächster Schritt (Ende jeder Seite) ──────────────────────────────────────────────────────────────────────────────────
export const SCHRITT_EN = {
  kenn: 'Your next step',
  text: 'Tell us briefly what you need. You get a free preview first, then you decide.',
  knopf: 'Request a free preview',
  wa: 'Message us on WhatsApp',
  zeit: 'We usually reply by the next working day.',
  satz: {
    start: 'Your customers are already searching. ==Let them find you==.',
    preise: 'The price is set. Now all that is missing is ==your website==.',
    leistungen: 'Less manual work. ==More time for what matters==.',
    ueber: 'Now you know us. ==We would like to meet you==.',
    branchen: 'Your industry, your customers. ==Your website==.',
  },
};

// ── Startseite ───────────────────────────────────────────────────────────────────────────────────────────────────────────
export const START_EN = {
  seoTitel: 'Website and web app on subscription for SMEs', // ≤ 60 Zeichen inkl. „ | webgold“
  seoText: () => `Your website on subscription, with a web app if you need one: fixed packages from ${eur(aboPreisAb())} a month net, no setup fee for websites. Hosted in Germany.`,
  hero: {
    hinweis: 'For small businesses and SMEs – in every industry',
    titel: 'Get ==found==. Work ==smarter==.',
    unter: 'Your website and your software from one team – connected into one system that works the way your business does.',
    unterKurz: 'Website and software from one team – connected into one system.',
    knopf: 'Free consultation',
    knopf2: 'See pricing',
    vorschau: 'Free preview first.',
  },
  // KISS 30.11.2026 wie die deutsche Startseite (J6Problem): je Paar EINE Karte – Problem als durchgestrichene Zeile, darunter Lösung + ein Satz (≤ 9 Wörter)
  problem: {
    titel: "It's 9 pm. You're ==still writing quotes==.",
    heute: 'Today',
    karten: [
      { icon: 'brief', problem: 'Your website is just a business card', titel: 'Your website works for you', kurz: 'Enquiries arrive complete – straight into your software.' },
      { icon: 'puzzle', problem: "Your software doesn't fit", titel: 'Software that fits you', kurz: 'Built around your processes – not the other way round.' },
      { icon: 'pfeile', problem: 'You type everything twice', titel: 'Enter it once. Done.', kurz: 'Every enquiry becomes a job straight away.' },
      { icon: 'lupe', problem: 'Where was that information again?', titel: 'Everyone is up to date', kurz: 'Agreements, documents, status: all in one place.' },
    ],
  },
  leistungen: {
    titel: 'More enquiries. ==More time off.==',
    lead: 'The website brings in enquiries. The web app handles the rest.',
    karten: [
      { id: 'websites', icon: 'layout' as const, marke: 'Website', einzeiler: 'A web presence you can be proud of.',
        text: 'So customers find you – and visitors turn into enquiries.', fluss: ['Google', 'Your website', 'Enquiry'],
        vorteile: ['Be found – on Google and on mobile', 'Enquiries arrive in good order', 'Hosting, updates and backups included', 'Ongoing support and development'] },
      { id: 'software', icon: 'code' as const, marke: 'Web app', einzeiler: 'Software that works the way you do.',
        text: 'Your own software in the browser – on desktop, tablet and phone, nothing to install.', fluss: ['Enquiry', 'Job', 'Invoice'],
        vorteile: ['Exactly your processes, nothing you do not need', 'Everything in one place instead of many tools', 'Connects to the programs you already use', 'AI on request, e.g. to pre-sort enquiries'] },
    ],
    mehr: 'More about our services',
  },
  // wie J6Erstsehen / J_ERST (KISS 30.11.2026): vier Stationen auf einer Linie, je Titel + höchstens 1 Satz
  erst: {
    titel: 'See your new website ==before you decide==.',
    unter: 'No brief, no effort: you get a first draft free of charge.',
    s1: { nr: '01', titel: 'You talk, we listen', text: 'A short call – or simply send us your website address.', knopf: 'Request a free preview' },
    s2: { nr: '02', titel: 'Your free preview', adresse: 'preview.your-company.com', fertig: 'Your preview is ready',
      kennzahlen: [{ wert: '1 working day', text: 'usually until your website preview' }, { wert: '3 working days', text: 'usually until your software prototype' }] },
    s3: { nr: '03', titel: 'Fine-tuning at your pace', text: 'Send requests by voice message, screenshot or text.' },
    s4: { nr: '04', titel: 'Your solution grows with you', text: 'Even after launch – whenever you need something.', wieder: '… and round again' },
  },
  preise: {
    kenn: 'Agency quality on a monthly subscription',
    titel: 'Clear monthly prices. ==No nasty surprises.==',
    link: 'All prices and details',
    proMonat: 'net / month',
  },
};

/** Englische Bühnen-Texte (J6Buehne.astro, Prop `texte`). Erfundene Musterbetriebe, keine echten Firmen. */
export const BUEHNE: BuehneTexte = {
  hinweis: 'Illustrative example',
  sr: 'Illustrative example: the new website of a sample business, alternating between a trade business, a practice and an engineering company. In the evening an enquiry comes in through the website; then an appointment or call-back is scheduled and a quote or order is ready as a draft.',
  tab: 'Your new website',
  menue: ['Services', 'About', 'Contact'],
  beispiele: [
    {
      stil: 'handwerk', bild: 'bad',
      adresse: 'meisterbetrieb-muster.de', firma: 'Sample Plumbing & Heating',
      zeile: 'Bathrooms · Heating · Plumbing', titel: 'Your new bathroom. From one team.', knopf: 'Send enquiry',
      kacheln: [{ icon: 'tropfen', text: 'Bathrooms' }, { icon: 'flamme', text: 'Heating' }, { icon: 'schluessel', text: 'Maintenance' }],
      karten: [
        { art: 'anfrage', titel: 'New enquiry', text: 'Bathroom renovation', zeit: '21:47' },
        { art: 'termin', titel: 'Appointment confirmed', text: 'Thu 10:00 · on site', zeit: '21:48' },
        { art: 'angebot', titel: 'Quote ready', text: 'Ready to approve', zeit: '21:52' },
      ],
    },
    {
      stil: 'praxis', bild: 'praxis',
      adresse: 'praxis-muster.de', firma: 'Sample Physio Practice',
      zeile: 'Physiotherapy', titel: 'Moving well again.', knopf: 'Request appointment',
      kacheln: [{ icon: 'herz', text: 'Physiotherapy' }, { icon: 'puls', text: 'Exercise therapy' }, { icon: 'haus', text: 'Home visits' }],
      karten: [
        { art: 'anfrage', titel: 'Appointment request', text: 'Physiotherapy', zeit: '20:58' },
        { art: 'rueckruf', titel: 'Call-back scheduled', text: 'Mon 8:30', zeit: '20:59' },
        { art: 'angebot', titel: 'Confirmation ready', text: 'Ready to send', zeit: '21:03' },
      ],
    },
    {
      stil: 'industrie', bild: 'werk',
      adresse: 'muster-maschinenbau.de', firma: 'Sample Engineering GmbH',
      zeile: 'Special machinery · Service', titel: 'Machines that fit your production.', knopf: 'Request a project',
      kacheln: [{ icon: 'zahnrad', text: 'Special machinery' }, { icon: 'paket', text: 'Spare parts' }, { icon: 'schluessel', text: 'Service' }],
      karten: [
        { art: 'anfrage', titel: 'New enquiry', text: 'Spare part with drawing', zeit: '21:36' },
        { art: 'rueckruf', titel: 'Call-back scheduled', text: 'Tue 9:00 · Sales', zeit: '21:37' },
        { art: 'auftrag', titel: 'Order created', text: 'Line items transferred', zeit: '21:41' },
      ],
    },
  ],
};

// ── Preise ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const PREISE_EN = {
  seoTitel: () => `Pricing: website subscription from ${eur(aboPreisAb())} a month`,
  seoText: () => `Website packages from ${eur(aboPreisAb())} a month net, no setup fee. ${SOFTWARE_EN.name} ${eurAb(K.preis, K.ab)} a month net, ${EINRICHTUNG_SOFTWARE}.`,
  eyebrow: 'Pricing',
  titel: 'Fixed prices. ==Plan with confidence==.',
  unter: 'You know in advance what it costs. Every month.',
  lead: () => `Websites from ${eur(aboPreisAb())} a month net, no setup fee.`,
  paketeKenn: 'Agency quality on a monthly subscription',
  paketeTitel: 'The packages ==at a glance==',
  alles: (name: string) => `Everything in ${name}, plus:`,
  waehlen: 'Ask about this package',
  gleichTitel: 'Included in ==every website package==',
  gleich: [
    'No setup fee for the website',
    `Up to ${SEITEN_MAX} pages`,
    'Mobile-friendly on phone, tablet and desktop',
    'Texts developed together with you',
    'Technical integration of your imprint and privacy policy',
    'Hosting in Germany, SSL, updates and backups',
    'Changes by message, within a fair scope',
  ],
  extrasTitel: 'One-off extras',
  extrasText: 'Fixed one-off price, no monthly costs. All prices net, plus VAT.',
  nichtTitel: 'Not included',
  nicht: ['Photos and photo shoots', 'Printing of business cards', 'Online shops (we do not offer them)'],
  recht: 'We integrate your imprint and privacy policy technically. You are responsible for their content; we do not provide legal or tax advice.',
};

// ── Leistungen ───────────────────────────────────────────────────────────────────────────────────────────────────────────
export const LEISTUNGEN_EN = {
  seoTitel: 'Services: websites and custom software (web apps)',
  seoText: 'Websites on subscription and custom web apps for small businesses and SMEs in Germany, Austria and Switzerland – planned, built and looked after by one team.',
  eyebrow: 'Services',
  titel: 'Two services. ==One system==.',
  unter: 'Get found with your website. Work more simply with your web app.',
  lead: 'Book either on its own or both together – from one team, at a fixed monthly price.',
  website: {
    kenn: 'Website',
    titel: 'A website that ==brings in enquiries==.',
    lead: 'We design, write, build and host your website – and keep looking after it.',
    punkte: [
      { icon: 'pen' as const, titel: 'Designed for you', text: 'Hand-coded, no website builder, no template look.' },
      { icon: 'search' as const, titel: 'Found on Google and by AI', text: 'Clear structure and content, so people and search engines understand you.' },
      { icon: 'mail' as const, titel: 'Enquiries in good order', text: 'Forms that ask the right questions, so you know what it is about before you call back.' },
      { icon: 'shield' as const, titel: 'Looked after', text: 'Hosting in Germany, SSL, updates, backups and changes by message.' },
    ],
  },
  software: {
    kenn: 'Custom software (web app)',
    titel: 'Software that ==works the way you do==.',
    lead: 'Your own software in the browser – on desktop, tablet and phone, nothing to install.',
    beispiele: [
      { icon: 'portal' as const, titel: 'Customer portal', text: 'Customers upload documents, see the status and download files.' },
      { icon: 'calendar' as const, titel: 'Appointments and planning', text: 'Bookings, shifts and jobs in one shared view.' },
      { icon: 'euro' as const, titel: 'Calculator and quotes', text: 'Prices calculated online, quotes prepared as drafts.' },
      { icon: 'database' as const, titel: 'Connected to your tools', text: 'Connections to the programs you already use, e.g. accounting software.' },
    ],
  },
  ablauf: {
    kenn: 'How it works',
    titel: 'From first call to ==go-live==.',
    schritte: [
      { titel: 'Initial consultation', text: 'About 20 minutes, free of charge. You tell us what you need.' },
      { titel: 'Free preview', text: 'Website usually by the next working day, software prototype usually within 3 working days.' },
      { titel: 'Fine-tuning', text: 'We refine content and design together, at your pace.' },
      { titel: 'Go-live and support', text: 'We put everything online and keep looking after it.' },
    ],
  },
};

// ── Über uns ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const UEBER_EN = {
  seoTitel: 'About us: the people behind webgold',
  seoText: 'webgold combines personal advice with AI-assisted delivery: your website on subscription and, if you like, a web app – for small businesses and SMEs.',
  eyebrow: 'About us',
  titel: 'We are ==webgold==.',
  unter: 'Personal advice. Fast delivery. By your side for the long term.',
  lead: 'Your website on subscription and, if you like, a web app for your day-to-day business.',
  missionKenn: 'Our mission',
  mission: 'Many businesses know AI exists, but not how to turn it into a website that brings in customers. ==That is where we help.==',
  missionLead: 'We combine personal advice with the speed of modern AI systems.',
  missionText: 'So that small businesses and SMEs can present themselves professionally, work more simply and grow. The website is the first step.',
  fakten: (jahr: string, websites: number) => [
    { wert: jahr, text: 'founded' },
    { wert: String(websites), text: 'websites in our care' },
    { wert: '0', text: 'tracking cookies' },
  ],
  teamKenn: 'Team',
  teamTitel: 'Who is ==behind webgold==',
  teamLead: 'You talk to people, not to a hotline.',
  team: [
    { name: 'Can Siebert', rolle: 'Chief Executive Officer', aufgabe: 'Looks after the technology behind the scenes: website, web app, hosting and security.' },
    { name: 'Jamil Iqbal', rolle: 'Chief Operating Officer', aufgabe: 'Your point of contact, from the first conversation to ongoing support.' },
  ],
  werteKenn: 'Our values',
  werteTitel: 'What we ==stand for==.',
  werte: [
    { titel: 'Human', text: 'Strategy, experience and an understanding of your business.' },
    { titel: 'Fast', text: 'AI speeds up the delivery.' },
    { titel: 'Transparent', text: 'A fixed monthly price, all costs at a glance.', link: { label: 'See pricing', path: '/en/pricing/' } },
    { titel: 'Long-term', text: 'We keep developing your website. Customers should stay because it works for them.' },
  ],
  ort: (stadt: string) => `Based in ${stadt} near Hamburg. For businesses in Germany, Austria and Switzerland.`,
};

// ── Branchen ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const BRANCHEN_EN = {
  seoTitel: 'Industries: website subscriptions for your sector',
  seoText: 'Websites on subscription for trades, practices, tax advisers, hospitality, salons, estate agents, garages and more – with a web app if you need one.',
  eyebrow: 'Industries',
  titel: 'A website for ==your industry==.',
  unter: 'Every sector has its own questions. We know the typical ones.',
  lead: 'For small businesses and SMEs in every industry – here are some examples.',
  listeTitel: 'Industries at a glance',
  fehlt: 'Your industry is not listed?',
  fehltText: 'No problem. We work for businesses in every sector. Tell us what you do.',
  fehltLink: 'Tell us about it',
  liste: [
    { slug: 'handwerk', icon: 'tools' as const, name: 'Trades and crafts', kurz: 'Emergency service visible, enquiries with photos, a clear service area.' },
    { slug: 'praxen', icon: 'calendar' as const, name: 'Medical and therapy practices', kurz: 'Online appointment requests, services explained clearly, vacancies filled.' },
    { slug: 'kanzleien-steuerberater', icon: 'folder' as const, name: 'Tax advisers and law firms', kurz: 'A professional presence, clear specialisms, client uploads as a web app.' },
    { slug: 'gastronomie-hotels', icon: 'pin' as const, name: 'Restaurants and hotels', kurz: 'An up-to-date menu, online reservations, events and groups.' },
    { slug: 'friseure-kosmetik', icon: 'spark' as const, name: 'Hair, beauty and cosmetics', kurz: 'Online appointments, a clear price list, pictures of your work.' },
    { slug: 'immobilienmakler', icon: 'home' as const, name: 'Estate agents', kurz: 'Present properties well, win owners, follow up on enquiries.' },
    { slug: 'kfz-werkstaetten', icon: 'gauge' as const, name: 'Car garages', kurz: 'Requests for servicing and tyres, clear services, photos of the damage.' },
    { slug: 'fitness-studios', icon: 'zap' as const, name: 'Gyms and health studios', kurz: 'Class timetable online, trial sessions on request, memberships explained.' },
    { slug: 'pflegedienste', icon: 'users' as const, name: 'Care and social services', kurz: 'Services in plain language, enquiries from relatives, a careers page.' },
    { slug: 'industrie-mittelstand', icon: 'cpu' as const, name: 'Industry and SMEs', kurz: 'Careers page, product catalogue, dealer and customer portal as a web app.' },
  ],
};

// ── Kontakt ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const KONTAKT_EN = {
  seoTitel: 'Contact: free initial consultation',
  seoText: 'Get in touch with webgold: free initial consultation and free preview. We usually reply by the next working day. Phone, WhatsApp or email.',
  eyebrow: 'Contact',
  titel: "A few lines are enough. ==We'll handle the rest==.",
  lead: 'Free initial consultation and preview. We usually reply by the next working day.',
  formKenn: 'Free initial consultation',
  formTitel: 'Tell us briefly ==what it is about==.',
  formText: 'A few details are enough. Required fields are marked with *.',
  interesse: 'What is it about?',
  interesseOffen: 'Not sure yet – please advise me',
  name: 'Name',
  email: 'Email',
  telefon: 'Phone',
  telefonZusatz: '(for a call-back)',
  firma: 'Company',
  nachricht: 'Message',
  nachrichtZusatz: '(optional)',
  nachrichtPlatzhalter: 'E.g. industry, number of employees, existing domain or software …',
  datenschutz: ['I have read the ', 'privacy policy (German)', ' and agree to my details being processed to handle my enquiry.*'],
  absenden: 'Request free consultation',
  danach: [
    { strong: 'Today', text: 'Send your enquiry' },
    { strong: '1 working day', text: 'We usually get back to you' },
    { strong: '20 min', text: 'Initial consultation' },
  ],
  danachLabel: 'What happens next',
  status: {
    pflicht: 'Please fill in your name, a valid email address and confirm the privacy notice.',
    senden: 'Sending …',
    mail: 'Your email program has opened. Please send the message from there.',
    pruefen: 'Please check your email address or phone number.',
    zuViele: 'Too many requests. Please try again in a few minutes.',
    fehler: (mail: string) => `Sorry, that did not work. Please email us directly at ${mail}.`,
  },
  betreff: 'Enquiry',
  drahtTitel: 'Direct line',
  drahtText: 'Prefer to talk straight away? You can also reach us here.',
  telefonLabel: 'Phone',
  waLabel: 'WhatsApp',
  waText: 'Send a message',
  mailLabel: 'Email',
  land: 'Germany',
};

// ── Danke ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const DANKE_EN = {
  seoTitel: 'Thank you for your enquiry',
  seoText: 'Your enquiry has reached us.',
  titel: ['Thank you', '! Your enquiry ', 'has arrived', '.'],
  lead: 'We will get back to you personally, usually by the next working day.',
  schritte: [
    { icon: 'mail' as const, strong: 'Enquiry sent', text: 'Done', fertig: true },
    { icon: 'chat' as const, strong: 'We get in touch', text: 'by email or phone' },
    { icon: 'calendar' as const, strong: 'Initial call', text: '20 min, free of charge' },
    { icon: 'rocket' as const, strong: 'Usually 14 days', text: 'online after we have your content' },
  ],
  vorbereitung: 'To prepare (optional)',
  website: 'For your website',
  websiteListe: ['Your logo and, if you have them, your company colours', 'Your existing domain or website, if any', '2–3 websites you like'],
  app: 'For the web app',
  appListe: [
    'How do enquiries reach you today (phone, email, WhatsApp, form)?',
    'Which programs do you already use, e.g. for quotes and invoices?',
    'Which step costs you the most time in your day-to-day work?',
  ],
  antwort: 'Simply reply to our email: ',
  weiter: 'In the meantime',
  links: [
    { label: 'Our services', path: '/en/services/' },
    { label: 'Pricing', path: '/en/pricing/' },
    { label: 'Back to the home page', path: '/en/' },
  ],
};
