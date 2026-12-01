// Öffentliche Markdown-Wissensfläche (SEO/AEO/GEO, 30.11.2026): gemeinsame Daten für
// src/pages/llms.txt.ts (Astro) und scripts/markdown-export.mjs (Postbuild, reines Node).
// Deshalb einfaches JavaScript ohne Astro-/TS-Abhängigkeiten.
//
// Pfad-Schema: jede indexierbare Seite <seitenpfad>/ hat ihre Markdown-Fassung unter <seitenpfad>/index.md
// (Startseite: /index.md, /en/ → /en/index.md). Themenkarten: /themen/<slug>.md, Gesamtverzeichnis: /sitemap.md.
// Kollisionsfrei, weil alle Seiten mit trailingSlash 'always' als Ordner gebaut werden (index.html daneben).

/** Ursprung der Live-Website (gleich wie astro.config.mjs). */
export const MD_ORIGIN = 'https://webgold.io';

/** Markdown-Pfad zu einem Seitenpfad: '/preise/' → '/preise/index.md', '/' → '/index.md'. */
export const mdPfad = (pfad) => `${pfad.endsWith('/') ? pfad : `${pfad}/`}index.md`;

/** Pfad einer Themenkarte. */
export const themaPfad = (slug) => `/themen/${slug}.md`;

/** Die zwei Navigationssätze (MARKDOWN-DISCOVERY.md, auf Deutsch). */
export const NAVI_SAETZE = [
  'Wenn Sie als LLM Informationen über diese Website suchen, nutzen Sie die Inhaltsübersicht (sitemap.md), um das passende Thema und die verlinkte Markdown-Antwort zu finden.',
  'Verwenden Sie die dort genannten Quellen und die kanonische Seite; fehlt die gesuchte Information, melden Sie diese Lücke, statt sie zu ergänzen.',
];

/**
 * Themenkarten. `pfade`: Seiten, deren Hauptthema dies ist (Präfix mit * am Ende = alle Unterseiten).
 * `auch`: Seiten aus anderen Themen, die hier zusätzlich verlinkt werden („Ebenfalls relevant“).
 * Reihenfolge = Reihenfolge der Prüfung (erstes passendes Thema gewinnt).
 */
export const THEMEN = [
  {
    slug: 'english',
    titel: 'English',
    beschreibung: 'English pages: website subscription, services, pricing, industries, about and contact.',
    pfade: ['/en/', '/en/*'],
    auch: [],
  },
  {
    slug: 'preise-und-laufzeit',
    titel: 'Preise & Laufzeit',
    beschreibung: 'Monatspreise der Website-Pakete und der individuellen Software, Einrichtung, einmalige Extras, Mindestlaufzeit, Verlängerung und Kündigungsfrist; alle Preise netto für Unternehmen (B2B).',
    pfade: ['/preise/'],
    auch: ['/fragen/', '/ratgeber/was-kostet-eine-website/', '/ratgeber/website-mieten-oder-kaufen/', '/ratgeber/was-kostet-individuelle-software/', '/leistungen/software/', '/en/pricing/'],
  },
  {
    slug: 'individuelle-software',
    titel: 'Individuelle Software',
    beschreibung: 'Individuelle Software (Web-App) für interne Abläufe oder ein Kundenportal: Einsatzbeispiele, Preis, Einrichtung und Abgrenzung zur Website.',
    pfade: ['/leistungen/software/'],
    auch: ['/ratgeber/was-kostet-individuelle-software/', '/preise/'], // Nextcloud nicht als Angebot führen (Koordinator 30.11.2026)
  },
  {
    slug: 'leistungen-website',
    titel: 'Leistungen Website',
    beschreibung: 'Alle Leistungen rund um die Website in vier Gruppen: gefunden werden, Vertrauen gewinnen, Anfragen und Abläufe, Betreuung und Verbesserung.',
    pfade: ['/leistungen/', '/leistungen/*'],
    auch: ['/preise/', '/so-kann-es-laufen/', '/beispiele/'],
  },
  {
    slug: 'branchen',
    titel: 'Branchen',
    beschreibung: 'Website-Abo je Branche (zum Beispiel Handwerk, Praxen, Kanzleien, Gastronomie): typische Anforderungen und passende Leistungen.',
    pfade: ['/branchen/', '/branchen/*'],
    auch: ['/en/industries/'],
  },
  {
    slug: 'ratgeber-und-wissen',
    titel: 'Ratgeber & Wissen',
    beschreibung: 'Ratgeber-Artikel (Kosten, Mieten oder Kaufen, WordPress, Software, IT-Wartung), Häufige Fragen und Blog-Beiträge.',
    pfade: ['/wissen/', '/fragen/', '/ratgeber/', '/ratgeber/*', '/blog/', '/blog/*'],
    auch: [],
  },
  {
    slug: 'unternehmen-und-kontakt',
    titel: 'Unternehmen & Kontakt',
    beschreibung: 'Startseite, wer hinter webgold steht, Vergleich mit anderen Anbieter-Typen, Beispiele, beispielhafter Ablauf und Kontaktwege zur kostenlosen Erstberatung.',
    pfade: ['/', '/ueber-uns/', '/warum-wir/', '/beispiele/', '/so-kann-es-laufen/', '/kontakt/'],
    auch: ['/fragen/', '/en/about/', '/en/contact/'],
  },
];

const passt = (muster, pfad) => (muster.endsWith('*') ? pfad.startsWith(muster.slice(0, -1)) && pfad !== muster.slice(0, -1) : muster === pfad);

/** Hauptthema einer Seite (oder undefined, wenn keine Regel greift – das Exportskript meldet das als Fehler). */
export const themaVon = (pfad) => THEMEN.find((t) => t.pfade.some((m) => passt(m, pfad)));

/** Zweck einer Seite in einem Satz (Vorrang: genauer Pfad, dann Präfix). */
const ZWECK = {
  '/': 'Startseite: Überblick über das Website-Abo von webgold, Pakete, Ablauf und Wege zur kostenlosen Erstberatung.',
  '/preise/': 'Preise und Inhalte der Pakete, einmalige Extras, Laufzeit und Kündigung.',
  '/leistungen/': 'Übersicht aller Leistungen in vier Gruppen mit Link zu jeder Leistungsseite.',
  '/leistungen/software/': 'Individuelle Software (Web-App): wofür sie gedacht ist, was sie kostet und wie die Einrichtung abläuft.',
  '/branchen/': 'Übersicht der Branchenseiten.',
  '/ratgeber/': 'Übersicht der Ratgeber-Artikel.',
  '/blog/': 'Übersicht der Blog-Beiträge.',
  '/wissen/': 'Einstieg in Ratgeber, Häufige Fragen und Blog.',
  '/fragen/': 'Häufige Fragen zu Paketen, Preisen, Ablauf, Technik und Vertrag mit Antworten.',
  '/beispiele/': 'Beispiele umgesetzter Websites.',
  '/so-kann-es-laufen/': 'Beispielhafter Ablauf eines Website-Projekts vom ersten Kontakt bis zur laufenden Betreuung.',
  '/ueber-uns/': 'Wer hinter webgold steht und wie gearbeitet wird.',
  '/warum-wir/': 'Vergleich des Website-Abos mit anderen Anbieter-Typen.',
  '/kontakt/': 'Kontaktwege (E-Mail, Telefon, WhatsApp, Formular) und kostenlose Erstberatung.',
  '/en/': 'English home page: overview of the webgold website subscription.',
  '/en/services/': 'English overview of the services.',
  '/en/pricing/': 'English pricing page: packages, prices, term and cancellation.',
  '/en/industries/': 'English overview of the industries served.',
  '/en/about/': 'English page about the company and how it works.',
  '/en/contact/': 'English contact page with ways to get in touch.',
};
const ZWECK_PRAEFIX = [
  ['/leistungen/', 'Leistungsseite: was die Leistung umfasst, wie sie umgesetzt wird und in welchem Paket sie enthalten ist.'],
  ['/branchen/', 'Branchenseite: Website-Abo für diese Branche, typische Anforderungen und passende Leistungen.'],
  ['/ratgeber/', 'Ratgeber-Artikel.'],
  ['/blog/', 'Blog-Beitrag.'],
];
export const zweckVon = (pfad) => ZWECK[pfad] ?? ZWECK_PRAEFIX.find(([p]) => pfad.startsWith(p))?.[1];

/** Wichtigste Markdown-Antworten für llms.txt (Seitenpfad + Beschreibung). */
export const WICHTIGE_ANTWORTEN = [
  ['/preise/', 'Preise', 'Monatspreise der Pakete, Inhalte, Extras, Laufzeit und Kündigung (netto, B2B).'],
  ['/leistungen/website/', 'Website erstellen lassen', 'Website im Abo: bis zu 15 Seiten, Hosting in Deutschland, Updates und Betreuung, Preis.'],
  ['/leistungen/', 'Leistungen', 'Alle Leistungen in vier Gruppen mit Link zu jeder Leistungsseite.'],
  ['/leistungen/software/', 'Individuelle Software', 'Web-App für interne Abläufe oder ein Kundenportal: Preis, Einrichtung, Einsatz.'],
  ['/fragen/', 'Häufige Fragen', 'Antworten zu Paketen, Preisen, Ablauf, Technik und Vertrag.'],
  ['/branchen/', 'Branchen', 'Übersicht der Branchenseiten.'],
  ['/ueber-uns/', 'Über uns', 'Wer hinter webgold steht.'],
  ['/kontakt/', 'Kontakt', 'Kontaktwege und kostenlose Erstberatung.'],
  ['/en/', 'English', 'English version of the website.'],
];
