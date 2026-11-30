// „Nächster Schritt“ am Ende jeder Unterseite (WOW-Überarbeitung 30.11.2026, Customer Journey; Konzept:
// docs/superpowers/specs/2026-11-30-wow-redesign-design.md). Komponente: src/components/NaechsterSchritt.astro.
// Nicht auf kontakt, danke, impressum, datenschutz, agb, 404.
// Zielgruppe (Kunde 30.11.2026): kleine Unternehmen UND Mittelstand, alle Branchen – daher „Unternehmen“ statt „Betrieb“.
// Regeln (UWG): keine Garantien, keine Superlative, Zeiten mit „in der Regel“. ==Wort== = goldener Marker (lib/hl.ts).
/** Ein emotionaler Satz je Seite (H2 der Bühne). */
export const SCHRITT_SATZ = {
  preise: 'Der Preis steht. Jetzt fehlt nur noch ==Ihre Website==.',
  leistungen: 'Ihre Kunden suchen schon. ==Lassen Sie sich finden==.',
  leistung: 'Sehen Sie zuerst, wie es ==bei Ihnen== aussehen kann.',
  software: 'Weniger Handarbeit im Alltag. ==Mehr Zeit fürs Wesentliche==.',
  ueberUns: 'Sie kennen uns jetzt. ==Wir möchten Sie kennenlernen==.',
  warumWir: 'Lieber sehen als lesen? ==Ihre Vorschau== ist kostenlos.',
  beispiele: 'Das nächste Beispiel könnte ==Ihr Unternehmen== sein.',
  fragen: 'Noch etwas offen? ==Fragen Sie uns einfach==.',
  wissen: 'Genug gelesen. Zeit für ==Ihre eigene Website==.',
  artikel: 'Aus dem Lesen wird ==ein Plan==.',
  beispielFilm: 'So kann es auch ==bei Ihnen== laufen.',
} as const;

/** Knopftexte (gleich auf allen Seiten) */
export const SCHRITT_KNOPF = 'Kostenlose Vorschau anfragen';
export const SCHRITT_WA = 'Per WhatsApp schreiben';
export const SCHRITT_WA_TEXT = undefined; // = WA_VORLAGE aus site.ts (30.11.2026); vorher 'Hallo webgold, ich hätte gern eine kostenlose Vorschau für meine Website.'
export const SCHRITT_KENN = 'Ihr nächster Schritt';
/** Kleine Zeile unter den Knöpfen */
export const SCHRITT_ZEIT = 'Antwort in der Regel am nächsten Werktag.';
