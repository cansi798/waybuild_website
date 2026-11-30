// Mehrsprachigkeit (Can, 30.11.2026: „Englisch auswählbar, also zwischen mehreren Sprachen. International eine Marke.“).
// Deutsch bleibt Standard ohne Präfix (/preise/), Englisch liegt unter /en/ (/en/pricing/). Weitere Sprachen später:
// 1. Eintrag in SPRACHEN ergänzen, 2. Pfade in PFAD_PAARE ergänzen, 3. Texte unter src/config/i18n/<code>.ts, 4. Seiten unter src/pages/<code>/.
// Genutzt von BaseLayout (lang, og:locale, hreflang, JSON-LD inLanguage), Header/MobileMenu (Sprachumschalter) und Footer.
// Diese Datei importiert nichts aus der Seiten-Konfiguration (kein Zirkelbezug).

export type Sprache = 'de' | 'en';

export type SpracheInfo = {
  code: Sprache;
  /** Name in der eigenen Sprache (Auswahlmenü, title/aria-label) */
  label: string;
  /** Kurzform im Umschalter */
  kurz: string;
  /** Startseite der Sprache (ohne BASE) */
  start: string;
  /** og:locale */
  locale: string;
  /** JSON-LD inLanguage */
  inLanguage: string;
};

export const SPRACHEN: SpracheInfo[] = [
  { code: 'de', label: 'Deutsch', kurz: 'DE', start: '/', locale: 'de_DE', inLanguage: 'de-DE' },
  { code: 'en', label: 'English', kurz: 'EN', start: '/en/', locale: 'en_GB', inLanguage: 'en-GB' },
];

/** Standardsprache (ohne Präfix, x-default für hreflang) */
export const STANDARD: Sprache = 'de';

export const sprache = (code: Sprache) => SPRACHEN.find((s) => s.code === code)!;

/** Eindeutige Seitenpaare (1 : 1, gelten auch für hreflang). Pfade ohne BASE, immer mit Schrägstrich am Ende. */
export const PFAD_PAARE: Partial<Record<Sprache, string>>[] = [
  { de: '/', en: '/en/' },
  { de: '/preise/', en: '/en/pricing/' },
  { de: '/leistungen/', en: '/en/services/' },
  { de: '/ueber-uns/', en: '/en/about/' },
  { de: '/kontakt/', en: '/en/contact/' },
  { de: '/branchen/', en: '/en/industries/' },
  { de: '/danke/', en: '/en/thanks/' },
];

/** Nur für den Sprachumschalter (KEIN hreflang, weil nicht 1 : 1): deutsche Seiten ohne eigene Entsprechung, die inhaltlich zu einer
 *  englischen Seite passen. Präfix-Regel: Pfad beginnt mit dem Schlüssel. Längster Treffer gewinnt. */
const NAEHE_EN: Record<string, string> = {
  '/leistungen/website/': '/en/services/#websites',
  '/leistungen/software/': '/en/services/#software',
  '/leistungen/': '/en/services/',
  '/branchen/': '/en/industries/',
  '/warum-wir/': '/en/about/',
  '/beispiele/': '/en/about/',
  '/fragen/': '/en/pricing/',
};

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Pfad ohne BASE (GitHub-Pages-Vorschau liegt unter einem Unterpfad), mit Schrägstrich am Ende, ohne Query/Hash. */
export function ohneBase(pfad: string): string {
  let p = pfad.split(/[?#]/)[0] || '/';
  if (BASE && (p === BASE || p.startsWith(`${BASE}/`))) p = p.slice(BASE.length) || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p = `${p}/`;
  return p;
}

/** Sprache einer Seite aus ihrem Pfad (mit oder ohne BASE). */
export function spracheVon(pfad: string): Sprache {
  const p = ohneBase(pfad);
  const treffer = SPRACHEN.find((s) => s.code !== STANDARD && p.startsWith(s.start));
  return treffer ? treffer.code : STANDARD;
}

/** Entsprechung einer Seite in einer anderen Sprache (nur echte 1 : 1-Paare), sonst undefined. */
export function entsprechung(pfad: string, ziel: Sprache): string | undefined {
  const p = ohneBase(pfad);
  const paar = PFAD_PAARE.find((x) => Object.values(x).includes(p));
  return paar?.[ziel];
}

/** Alle Sprachfassungen einer Seite (inkl. der eigenen), nur wenn es mindestens eine Entsprechung gibt – für hreflang. */
export function alternativen(pfad: string): { code: Sprache; pfad: string }[] {
  const p = ohneBase(pfad);
  const paar = PFAD_PAARE.find((x) => Object.values(x).includes(p));
  if (!paar) return [];
  const liste = SPRACHEN.flatMap((s) => (paar[s.code] ? [{ code: s.code, pfad: paar[s.code]! }] : []));
  return liste.length > 1 ? liste : [];
}

/** Ziel des Sprachumschalters: Entsprechung der aktuellen Seite, sonst eine passende Seite, sonst die Startseite der Sprache. */
export function umschaltZiel(pfad: string, ziel: Sprache): string {
  const p = ohneBase(pfad);
  // 404-Seite: kein Verweis auf /404/ selbst (toter Link im SEO-Audit), sondern auf die Startseite der Sprache (DE → /, EN → /en/)
  if (/^\/404(\.html|\/)$/.test(p)) return sprache(ziel).start;
  if (spracheVon(p) === ziel) return p;
  const genau = entsprechung(p, ziel);
  if (genau) return genau;
  if (ziel === 'en') {
    const schluessel = Object.keys(NAEHE_EN).filter((k) => p.startsWith(k)).sort((a, b) => b.length - a.length)[0];
    if (schluessel) return NAEHE_EN[schluessel];
  }
  return sprache(ziel).start;
}

/** Texte der Bühne im Hero (J6Buehne.astro). Deutsch: J_HERO_BUEHNE (config/start-6176.ts), Englisch: BUEHNE in config/i18n/en.ts. */
export type BuehneTexte = {
  hinweis: string;
  sr: string;
  tab: string;
  menue: readonly string[];
  beispiele: readonly {
    stil: string;
    bild: 'bad' | 'praxis' | 'werk';
    adresse: string;
    firma: string;
    zeile: string;
    titel: string;
    knopf: string;
    kacheln: readonly { icon: string; text: string }[];
    karten: readonly { art: string; titel: string; text: string; zeit: string }[];
  }[];
};
