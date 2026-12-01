// /llms.txt – Einstieg für KI-Leser in die öffentliche Markdown-Wissensfläche (SEO/AEO/GEO, 30.11.2026).
// Kurz gehalten: Zusammenfassung, zwei Navigationssätze, Links auf /sitemap.md, die Themenkarten und die wichtigsten
// Markdown-Antworten (<seitenpfad>/index.md, erzeugt von scripts/markdown-export.mjs nach dem Build) plus Kurzfakten.
// Fakten nur aus src/config (gleiche Quelle wie die Seiten): keine Superlative, keine Garantien, Preise netto, nur B2B.
// Vorher stand hier ein vollständiger Textauszug der Startseite und aller Leistungen; der liegt jetzt je Seite als .md vor.
// Alle .md-Links prüft scripts/markdown-export.mjs beim Build (fehlende Datei = Build-Fehler).
import { ohneHl } from '../lib/hl';
import type { APIRoute } from 'astro';
import { company, isMissing, PHONE_IS_PLACEHOLDER, FAKTEN, whatsappLink, PAKETE, formatEuro, brutto, HOURS } from '../config/site';
import { EINMALIG_DAZU, aboPreisAb, komplettZeile, SEITEN_MAX, LAUFZEIT_SATZ, B2B_HINWEIS } from '../config/pakete-abo';
import { absolute } from '../lib/paths';
import { getCollection } from 'astro:content';
import { mdPfad, themaPfad, THEMEN, NAVI_SAETZE, WICHTIGE_ANTWORTEN } from '../lib/markdown-themen.mjs';

export const GET: APIRoute = async ({ site }) => {
  const url = (p: string) => absolute(p, site);
  const md = (p: string) => url(mdPfad(p));
  const artikel = await getCollection('ratgeber');
  // Blog: nur freigegebene Beiträge (draft: true ist noindex und hat keine .md)
  const blog = (await getCollection('blog')).filter((b) => !b.data.draft).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  const stand = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());
  const lines = [
    `# ${company.name} – ein Angebot der ${company.legalName}`,
    '',
    `> ${company.name} aus ${company.city} (bei Hamburg) erstellt und betreut Websites für kleine und mittlere Unternehmen in Deutschland, Österreich und der Schweiz als Website-Abo, auf Wunsch mit individueller Software (Web-App). Website-Pakete ab ${formatEuro(aboPreisAb())} im Monat netto ohne Einrichtungskosten, mit bis zu ${SEITEN_MAX} Seiten. Nur für Unternehmen (B2B).`,
    '',
    B2B_HINWEIS,
    `Sprache der Website: Deutsch; englische Fassung unter ${url('/en/')}. Stand dieser Datei: ${stand} (wird bei jedem Build neu erzeugt, Pflege: ${company.name}).`,
    `Markdown-Fassungen: jede Seite unter Seitenpfad + index.md (zum Beispiel ${url('/preise/index.md')}); die kanonische HTML-Seite ist der Seitenpfad ohne index.md.`,
    '',
    // Kurzfakten aus der Konfiguration, die auch /preise/ und /fragen/ speist (Hinweisteil vor dem ersten Abschnitt:
    // llms.txt-Abschnitte mit ## enthalten nur Linklisten, siehe validate_llms_txt.py der SEO-Suite)
    `Kurzfakten (Stand ${stand}, Quelle: ${url('/preise/')}):`,
    ...PAKETE.map((p) => `- Paket ${p.name}: ${formatEuro(p.preis)} im Monat netto zzgl. MwSt. (${formatEuro(brutto(p.preis))} inkl. 19 % MwSt.), ohne Einrichtungskosten.`),
    `- ${komplettZeile()}`,
    `- ${EINMALIG_DAZU.titel} (einmaliger Festpreis netto zzgl. MwSt.): ${EINMALIG_DAZU.liste.map((e) => `${e.name} ${formatEuro(e.preis)}`).join(', ')}; ${EINMALIG_DAZU.gesamt.name} ${formatEuro(EINMALIG_DAZU.gesamt.preis)}.`,
    `- Laufzeit: ${LAUFZEIT_SATZ}`,
    '- Kein Online-Kauf: Anfrage über das Kontaktformular, verbindlich erst mit Vertrag und Auftragsbestätigung per E-Mail.',
    `- Kontakt: ${company.email}${isMissing(company.phone) || PHONE_IS_PLACEHOLDER ? '' : `, Telefon ${company.phone}, WhatsApp ${whatsappLink().split('?')[0]}`}; ${HOURS}. Kontaktseite: ${url('/kontakt/')}`,
    `- Anschrift: ${company.legalName}, ${company.street}, ${company.zip} ${company.city}`,
    `- Unternehmen: ${FAKTEN.map((x) => `${x.wert} ${x.text}`).join(', ')}.`,
    '',
    // Zwei Navigationssätze (Markdown-Discovery-Profil), direkt vor dem ersten Abschnitt
    ...NAVI_SAETZE,
    '',
    '## Inhaltsübersicht',
    `- [Inhaltsübersicht (sitemap.md)](${url('/sitemap.md')}): alle indexierbaren Seiten (Deutsch und Englisch) mit direkt abrufbarer Markdown-Fassung, Sprache, Zweck und Thema.`,
    '',
    '## Themenkarten',
    ...THEMEN.map((t: { slug: string; titel: string; beschreibung: string }) => `- [${t.titel}](${url(themaPfad(t.slug))}): ${t.beschreibung}`),
    '',
    '## Wichtigste Antworten',
    ...WICHTIGE_ANTWORTEN.map(([p, titel, text]: string[]) => `- [${titel}](${md(p)}): ${text}`),
    '',
    '## Optional',
    ...artikel.map((a) => `- [Ratgeber: ${a.data.title}](${md(`/ratgeber/${a.id}/`)}): ${a.data.kurz.join(' ')}`),
    ...blog.map((b) => `- [Blog: ${b.data.title}](${md(`/blog/${b.id}/`)}): ${b.data.description}`),
  ];
  // Marker ==…== der Überschriften (lib/hl.ts) gehören nicht in den reinen Text
  return new Response(ohneHl(lines.join('\n')) + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
