// Zentrale Inhalte der Website. Alles mit "TODO" sind Platzhalter, bis die echten Firmendaten vorliegen.
import { ABO_PAKETE, KOMPLETTPAKET, EINMALIG_DAZU, LAUFZEIT_MONATE, VERLAENGERUNG_MONATE, KUENDIGUNGSFRIST_MONATE, LAUFZEIT_SATZ, MWST_SATZ, SEITEN_MAX, WARUM_24, paketById, einmalSumme, komplettZeile, kombiPreise, kombiZeile, type AboPaket } from './pakete-abo';
import { START_ABLAUF_KURZ } from './start-ablauf'; // FAQ „Wie läuft die Zusammenarbeit ab?“ (SEO/AEO 30.11.2026); start-ablauf.ts importiert nichts → kein Kreis

/**
 * Gelbe "Fehlt: …"-Hinweise auf der Website anzeigen (nur Vorschau).
 * Im Live-Build automatisch aus – dann verschwinden alle Hinweise und Platzhalter-Bereiche.
 */
// Hinweise nur in der Vorschau (GitHub Pages), im Live-Build nie: so kann kein „Fehlt: …“ versehentlich online gehen.
export const SHOW_HINTS = import.meta.env.PUBLIC_PREVIEW === 'true';

/** Ein Wert gilt als fehlend, wenn er leer ist oder mit "TODO" beginnt. */
export const isMissing = (v?: string | null) => !v || v.trim().startsWith('TODO');

export const company = {
  name: 'webgold',
  legalName: 'Waybuild UG (haftungsbeschränkt)',
  slogan: 'Menschliche Beratung. KI-gestützte Umsetzung. Kontinuierliche Verbesserung.',
  email: 'service@webgold.io', // Jamil #6055 Fr. 12 (vorher kontakt@waybuild.de); auch im Impressum
  /** Telefon und WhatsApp (Jamil #6055 Fr. 1 + 2: 015156156578, auch WhatsApp). Anzeige gegliedert, tel:/wa.me über phoneTel(). */
  phone: '0151 56156578',
  street: 'Kuno-Liesenberg-Kehre 32a', // laut Handelsregister (Can, Talk qh87y3sj #5978/#5980, 15.11.2026); vorher Rathausallee 76, 22846
  zip: '22844',
  city: 'Norderstedt',
  country: 'DE',
  managingDirector: 'Can Siebert',
  registerCourt: 'Amtsgericht Kiel', // Handelsregister-Auszug vom 15.11.2026 (Can, Talk qh87y3sj #5978)
  registerNumber: 'HRB 29883 KI', // Handelsregister-Auszug vom 15.11.2026 (Can, Talk qh87y3sj #5978)
  vatId: '', // keine USt-IdNr. vorhanden → Zeile im Impressum ausgeblendet (Can #5980); sobald vorhanden hier eintragen
  /** Wirtschafts-Identifikationsnummer (§ 139c AO, „DE…-00001“), Pflichtangabe im Impressum nach § 5 Abs. 1 Nr. 6 DDG, sobald zugeteilt.
   *  Abmahn-Check 30.11.2026: noch keine bekannt → leer lassen, nichts erfinden. */
  wirtschaftsId: '',
  /** Server-Hoster für die Datenschutzerklärung, z. B. 'IONOS SE, Elgendorfer Str. 57, 56410 Montabaur' */
  hoster: 'ALL-INKL.COM – Neue Medien Münnich, Inhaber René Münnich, Hauptstraße 68, 02742 Friedersdorf', // Webspace ALL-INKL (Can #5980)
  /** Links zu Google-Unternehmensprofil, LinkedIn, Instagram … – stärkt die Marke bei Google (JSON-LD sameAs). */
  sameAs: [] as string[],
  /** Gründungsjahr (Jamil #6055 Fr. 11), auch JSON-LD foundingDate */
  foundingYear: '2026',
};

/** Belegbare Vertrauens-Fakten (Jamil #6055 Fr. 11: Gründungsjahr 2026, 5 betreute Websites, keine Tracking-Cookies). Keine IHK-Angabe (nicht bestätigt).
 *  Websites-Zahl bei neuen Kunden hier anpassen. „Keine Tracking-Cookies“ stimmt: die Seite setzt keine Cookies; Matomo läuft selbst gehostet ohne Cookies (05.12.2026). */
export const BETREUTE_WEBSITES = 5;
export const FAKTEN = [
  { wert: company.foundingYear, text: 'gegründet' },
  { wert: String(BETREUTE_WEBSITES), text: 'betreute Websites' },
  { wert: '0', text: 'Tracking-Cookies' },
];

/** Solange true, gilt company.phone als erfundene Platzhalter-Nummer (Checkliste offen, nicht an Google melden). */
export const PHONE_IS_PLACEHOLDER = false; // echte Nummer seit Jamil #6055 Fr. 1
/** Telefon-Helfer: tel:-Link und WhatsApp-Link (wa.me) aus company.phone. */
export const phoneTel = () => '+49' + company.phone.replace(/\s/g, '').replace(/^0/, '');
// Vorlagetext wie auf der Startseite (Jamil #6038, Audit K1; vorher „… für Website as a Service.“)
/** WhatsApp mit vorausgefüllter Vorlage (Can, 30.11.2026: „wesentlich vorausgefüllt, damit es losgehen kann“). Am Handy öffnet
 *  WhatsAppSchnell.astro vorher ein kleines Blatt mit 4 Feldern. Vorher: 'Hallo webgold, ich interessiere mich für eine kostenlose Erstberatung.' */
export const WA_VORLAGE = ['Hallo webgold, ich hätte gern eine kostenlose Vorschau.', 'Firma und Branche: ', 'Website (oder „noch keine“): ', 'Ort: '].join(String.fromCharCode(10));
export const whatsappLink = (text = WA_VORLAGE) =>
  `https://wa.me/${phoneTel().replace('+', '')}?text=${encodeURIComponent(text)}`;
/** Erreichbarkeit (Footer-Kopf, Kontakt, Menü, llms.txt). Can, 30.11.2026: keine Uhrzeiten, sondern „24 Stunden erreichbar“ als Vorteil –
 *  aber ehrlich: Nachrichten kommen jederzeit an, beantwortet wird in der Regel am nächsten Werktag (kein Sofort-Versprechen, UWG).
 *  Vorher: 'Montag bis Freitag, 9 bis 17 Uhr' (Jamil #5322). Bearbeitungszeiten regelt AGB § 7 (werktags, ohne Uhrzeit). */
export const ERREICHBAR = 'Nachrichten rund um die Uhr'; // nicht „erreichbar“ neben der Telefonnummer (Abmahnprüfung B, Can 30.11.2026)
export const ANTWORT_ZEIT = 'Antwort in der Regel am nächsten Werktag';
export const HOURS = `${ERREICHBAR} – ${ANTWORT_ZEIT}`;

/** Referenzprojekte – leer lassen, bis echte Kundenprojekte (mit Freigabe) vorliegen. */
// Beispiel: { name: 'Tischlerei Muster', branche: 'Handwerk', url: 'https://…', text: 'Neue Website, 3× mehr Anfragen', bild: 'referenzen/projekt-1' }
export const references: { name: string; branche: string; url?: string; text: string; bild?: string }[] = [];

export const VAT_RATE = MWST_SATZ;

/* ─────────────────────────────────────────────────────────────────────────────
 * DAS ANGEBOT „Website as a Service“ in festen Monatspaketen ohne Einrichtungskosten (Extras einmalig dazubuchbar)
 * (Jamil, Talk qh87y3sj #5056, 08.11.2026): Basis · Plus, optional dazu das Komplettpaket (Auftragsverwaltung, #5450–#5464).
 * EINZIGE Datenquelle für Namen, Preise und Inhalte: config/pakete-abo.ts (ABO_PAKETE, KOMPLETTPAKET, EINMALIG_DAZU).
 * PAKETE hier ist nur die daraus abgeleitete Kurzform für ältere Komponenten, FAQ, JSON-LD und llms.txt.
 * Preise sind NETTO zzgl. 19 % USt (B2B), der Bruttopreis steht klein darunter.
 * Preise NIE fest in Texte schreiben – immer aus pakete-abo.ts bzw. PAKETE.
 * Laufzeit: 24 Monate Mindestlaufzeit, danach Verlängerung um je 12 Monate, Kündigungsfrist 3 Monate (AGB § 9, seit 30.11.2026).
 * Keine Eigentumsaussagen zu Website/Code/Domain (Can, Talk 4513 – Mietmodell offen).
 * (Frühere Pakete Fundament/Wegweiser/Wahrzeichen und der Abo-Baukasten: siehe Git-Historie.)
 * ───────────────────────────────────────────────────────────────────────────── */
export const WAAS = {
  name: 'Website-Abo', // Jamil #6055 Fr. 21 (vorher „Website as a Service“)
  claim: 'Ein Ansprechpartner, ein System, ein fester Monatspreis.',
  einrichtung: 0,
  laufzeitMonate: LAUFZEIT_MONATE,
  /** Laufzeit in einem Satz (AGB § 5). */
  laufzeit: `${LAUFZEIT_MONATE} Monate Mindestlaufzeit, danach Verlängerung um je ${VERLAENGERUNG_MONATE} Monate (Kündigung ${KUENDIGUNGSFRIST_MONATE} Monate vor Ablauf)`,
};

export type Paket = {
  id: AboPaket['id'];
  name: string;
  /** Kurz-Nutzen unter dem Namen */
  kurz: string;
  /** Monatspreis NETTO zzgl. 19 % USt */
  preis: number;
  /** Für wen – ein Satz aus Kundensicht */
  fuer: string;
  /** Herausgehobene Extras als Chips (bei den neuen Paketen leer) */
  extras: string[];
  /** Inhalte als Kurztexte; ab Plus beginnt die Liste mit „Alles aus …“ */
  features: string[];
  empfohlen?: boolean;
};

/** Kurztext einer Paket-Leistung (der längere von text/zeile); Mengenangaben (z. B. „1 Verbesserung im Monat“) in Klammern. */
const leistungText = (l: AboPaket['leistungen'][number]) =>
  l.wert && /\d/.test(l.wert) ? `${l.text} (${l.wert})` : [l.text, l.zeile ?? ''].sort((x, y) => y.length - x.length)[0];

export const PAKETE: Paket[] = ABO_PAKETE.map((p) => ({
  id: p.id,
  name: p.name,
  kurz: p.kurz,
  preis: p.preis,
  fuer: p.fuer,
  empfohlen: p.empfohlen,
  extras: [],
  features: [...(p.baut ? [`Alles aus „${paketById(p.baut).name}“`] : []), ...p.leistungen.map(leistungText)],
}));

/** Paket per id (für „ab Paket …“-Hinweise auf Leistungs-, Branchen- und Ratgeberseiten). */
export const paketVon = (id: Paket['id']) => PAKETE.find((p) => p.id === id)!;

/** Einmalig dazubuchbare Leistungen als eine Zeile, z. B. „Logo 590 €, …“. */
export const einmaligZeile = () => EINMALIG_DAZU.liste.map((e) => `${e.name} ${formatEuro(e.preis)}`).join(', ');

/** In beiden Paketen enthalten (aus den Basis-Leistungen in pakete-abo.ts). */
export const IN_ALLEN = [
  `Bis zu ${SEITEN_MAX} Seiten`, // Jamil #6055 Fr. 30 (vorher „Keine Seitenbegrenzung“)
  'Mobilfreundlich für Handy, Tablet und PC',
  '0 € Einrichtung',
  'Bis zu 20 E-Mail-Postfächer',
  // „E-Mail-Signatur nach DIN 5008“ entfernt (30.11.2026): ist ein Extra für 49 € (EINMALIG_DAZU) – beides zugleich wäre irreführend (§ 5 UWG)
  'Suchmaschinen-Optimierung beim Erstellen',
  'Aufbereitung für KI-Assistenten',
  'Technische Einbindung von Impressum und Datenschutzerklärung (keine Rechtsberatung)', // RDG-Check 30.11.2026
  'Hosting in Deutschland, datenschutzfreundlich eingerichtet', // Abmahn-Check Teil B 30.11.2026 (vorher „DSGVO-orientiert“: unbestimmte Rechtskonformitäts-Aussage)
  'SSL, Domain, Updates und Backups',
  'Änderungen per Nachricht, im fairen Rahmen',
  `${LAUFZEIT_MONATE} Monate Mindestlaufzeit`,
];

export const VAT_FAKTOR = 1 + VAT_RATE;
/** Bruttopreis zu einem Nettopreis (kaufmännisch auf Cent gerundet). */
export const brutto = (netto: number) => Math.round(netto * VAT_FAKTOR * 100) / 100;

/** Gesamtkosten über die Mindestlaufzeit (0 € Einrichtung). */
export const gesamtLaufzeit = (p: Paket) => Math.round(p.preis * WAAS.laufzeitMonate * 100) / 100;

export const preisAb = () => Math.min(...PAKETE.map((p) => p.preis));

/** Euro-Format: ganze Beträge ohne Cent (490 €), sonst mit Cent (79,99 €). */
export const formatEuro = (n: number) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);

/** Preis-Zeilen für alle Seiten (aus PAKETE). */
export const preisKurz = () => `ab ${formatEuro(preisAb())} / Monat`;
export const preiseAlle = () => PAKETE.map((p) => `${p.name}: ${formatEuro(p.preis)} / Monat`).join(' · ') + ' (netto, zzgl. MwSt.)';
/** Hinweis unter den Paketpreisen. */
// Abmahn-Check 30.11.2026: B2B-Abgrenzung ausdrücklich (§ 14 BGB, keine Verbraucher)
export const PREIS_HINWEIS = 'Alle Preise netto zzgl. gesetzlicher MwSt. Das Angebot richtet sich ausschließlich an Unternehmer im Sinne von § 14 BGB (Unternehmen und Selbstständige), nicht an Verbraucher.';

/** Das Angebot in einem Satz. */
export const OFFER = 'Website, Hosting, Domain, SSL, Wartung, Backups und Betreuung sind im festen Monatspreis enthalten.';

export type IconName =
  | 'mail' | 'calendar' | 'rocket' | 'gauge' | 'key' | 'search' | 'chat' | 'pen' | 'server' | 'shield'
  | 'phone' | 'whatsapp' | 'chevron' | 'menu' | 'close' | 'arrow' | 'arrow-left' | 'check' | 'doc' | 'eye'
  | 'euro' | 'clock' | 'user' | 'layout' | 'cart' | 'target' | 'refresh' | 'tools' | 'pin' | 'globe' | 'chart'
  | 'code' | 'cloud' | 'cpu' | 'compass' | 'layers' | 'lock' | 'mic' | 'spark' | 'database' | 'home' | 'unlock'
  | 'users' | 'ticket' | 'book' | 'bot' | 'zap' | 'portal' | 'folder'
  // Prozess-Story „So arbeiten wir“ (aus der Hauptseite übernommen, 03.11.2026)
  | 'idee' | 'frage' | 'stern' | 'warnung' | 'ablauf' | 'impuls';

/** Geschäftsmodell in Stichpunkten (Langfassung als Siegel: config/versprechen.ts). */
export const MODELL = [
  'Websites ohne Einrichtungskosten', // Software: Einrichtung ab 1.000 € (Can 30.11.2026)
  `Bis zu ${SEITEN_MAX} Seiten`, // Jamil #6055 Fr. 30
  'Fester Monatspreis, netto zzgl. MwSt.',
  `${WAAS.laufzeitMonate} Monate Mindestlaufzeit`,
  'Alle Kosten auf einen Blick', // Jamil #6011, Audit #5953 W3
];

/** Ablauf aus Kundensicht in vier Schritten (auch Grundlage der animierten Ablauf-Szene). */
export const steps: { icon: IconName; title: string; short: string; text: string }[] = [
  { icon: 'calendar', title: 'Erstgespräch', short: 'Kostenlos, unverbindlich', text: 'Wir lernen Ihr Unternehmen kennen und klären, was Ihre Website leisten soll.' },
  { icon: 'chat', title: 'Beratung', short: 'Persönlich, mit Ihnen', text: 'Gemeinsam klären wir Zielgruppen, Positionierung und Customer Journey und planen, wie die Website Vertrauen aufbaut und Anfragen bringt.' },
  { icon: 'spark', title: 'KI-Umsetzung', short: 'Sie prüfen und geben frei', text: 'Unsere KI setzt die Ergebnisse schnell um. Sie prüfen den Entwurf, wir arbeiten nach, bis alles passt.' },
  { icon: 'chart', title: 'Live & betreut', short: 'Laufend verbessert', text: 'Ihre Website geht online. Danach pflegen wir sie und entwickeln sie laufend weiter.' },
];

/** Gemeinsam in der Beratung erarbeitet. */
export const BERATUNG_THEMEN = ['Zielgruppen', 'Positionierung', 'Customer Journey', 'Vertrauensaufbau', 'Lead-Generierung', 'Digitale Prozesse'];

export const faqs = [
  {
    q: 'Was kostet eine Website bei webgold?', // „drei Pakete“: Jamil #6011, Audit #5953 P1 (vorher „zwei feste Monatspakete“)
    // Abmahn-Check Teil B 30.11.2026: interne Notiz „(seit Jamil #6400)“ war sichtbar; „Keine Einrichtungsgebühr“ galt pauschal, obwohl
    // die Software eine Einrichtung hat; Laufzeit fehlte; Brutto als „19 % deutsche USt.“ (Kunden auch in AT/CH)
    a: `Es gibt drei Pakete mit festem Monatspreis: ${PAKETE.map((p) => `${p.name} für ${formatEuro(p.preis)} netto im Monat (${formatEuro(brutto(p.preis))} inkl. 19 % deutscher USt.)`).join(', ')} und ${KOMPLETTPAKET.name} ab ${formatEuro(KOMPLETTPAKET.preis)} netto im Monat zzgl. einmaliger Einrichtung ab ${formatEuro(KOMPLETTPAKET.einrichtung)} netto, kombinierbar oder einzeln. Die Website-Pakete haben keine Einrichtungsgebühr. Mindestlaufzeit ${LAUFZEIT_MONATE} Monate, danach Verlängerung um je ${VERLAENGERUNG_MONATE} Monate, wenn nicht ${KUENDIGUNGSFRIST_MONATE} Monate vor Ablauf gekündigt wird. Die erste Vorschau ist kostenlos und unverbindlich. Wer möchte, bucht einmalig dazu: ${einmaligZeile()}. Alle Preise netto zzgl. gesetzlicher MwSt.`,
  },
  {
    q: 'Was ist der Unterschied zwischen den Paketen?',
    a: `${PAKETE[0].name}: ${ABO_PAKETE[0].fuer} ${ABO_PAKETE[0].leistungen.map((l) => l.text).join(', ')}. ${PAKETE[1].name}: ${ABO_PAKETE[1].fuer} Alles aus dem ${PAKETE[0].name}-Paket, dazu ${ABO_PAKETE[1].leistungen.map((l) => l.text).join(', ')}. ${KOMPLETTPAKET.name}: ${KOMPLETTPAKET.kurz} ${KOMPLETTPAKET.software.join(', ')}. Kombinierbar oder einzeln buchbar.`,
  },
  {
    q: 'Was ist im Website-Abo enthalten?', // Jamil #6055 Fr. 21 (vorher „… bei Website as a Service …“)
    a: `Schon im Paket ${PAKETE[0].name}: ${ABO_PAKETE[0].leistungen.map((l) => l.text).join(', ')}. Sie zahlen einen festen Monatspreis und keine Einrichtungskosten.`, // seit #6400 nur Jamils Wortlaut
  },
  {
    q: 'Wie lange läuft der Vertrag?',
    a: LAUFZEIT_SATZ, // AGB § 9
  },
  {
    q: 'Was passiert nach 24 Monaten?',
    a: `Der Preis bleibt gleich. Ihre Website läuft mit derselben Betreuung weiter, jeweils für ${VERLAENGERUNG_MONATE} Monate. Wenn Sie aufhören möchten, kündigen Sie spätestens ${KUENDIGUNGSFRIST_MONATE} Monate vor Ablauf, eine E-Mail genügt.`, // Jamil #6055 Fr. 8 (Preis bleibt), Verlängerung AGB § 9
  },
  {
    q: 'Warum 24 Monate?', // Jamil #6055 Fr. 31
    a: WARUM_24,
  },
  {
    q: 'Gibt es Einrichtungskosten?',
    a: `Für die Website-Pakete nicht. Beim Paket „${KOMPLETTPAKET.name}“ fällt einmalig eine Einrichtung ab ${formatEuro(KOMPLETTPAKET.einrichtung)} netto an; den genauen Betrag nennen wir Ihnen vorher im Angebot.`, // Can 30.11.2026
  },
  {
    q: 'Was kann ich einmalig dazubuchen?',
    a: `${EINMALIG_DAZU.liste.map((e) => `${e.name} für ${formatEuro(e.preis)}`).join(', ')}, oder alle vier zusammen als Gesamtpaket für ${formatEuro(EINMALIG_DAZU.gesamt.preis)} statt einzeln zusammen ${formatEuro(einmalSumme())}. Das sind einmalige Festpreise netto zzgl. MwSt., ohne monatliche Kosten.`,
  },
  {
    q: 'Wie viele Seiten bekommt meine Website?', // Jamil #6055 Fr. 30: 15-Seiten-Grenze
    a: `Bis zu ${SEITEN_MAX} Seiten sind in jedem Paket im Monatspreis enthalten. Welche Seiten Ihre Kunden wirklich brauchen, legen wir gemeinsam mit Ihnen fest. Brauchen Sie mehr, sprechen Sie uns an.`,
  },
  {
    q: 'Kann ich später in ein größeres Paket wechseln?',
    a: 'Ja, ein Wechsel in ein größeres Paket ist möglich. Sagen Sie uns einfach Bescheid, die Einzelheiten besprechen wir mit Ihnen.',
  },
  {
    q: 'Wie schnell ist meine Website online?',
    a: 'In der Regel innerhalb von 14 Tagen, nachdem Ihre Inhalte (Texte, Bilder, Logo) vorliegen. Auf Wunsch erarbeiten wir die Inhalte gemeinsam mit Ihnen.',
  },
  {
    q: 'Welche Rolle spielt KI?',
    a: 'Strategie, Positionierung und Inhalte erarbeiten wir persönlich mit Ihnen. Danach setzt unsere KI die Ergebnisse um, und das geht schneller als von Hand. Die Ideen kommen weiter von Menschen.',
  },
  {
    q: 'Kann ich meine bestehende Domain mitnehmen?',
    a: 'Ja. Wir übernehmen die Verwaltung Ihrer bestehenden Domain, in der Regel ohne Ausfall.', // „in der Regel“ (Jamil #6038, Audit W4)
  },
  {
    q: 'Bietet webgold auch Software und IT an?',
    a: 'Ja. Neben dem Website-Abo entwickeln wir individuelle Software als Web-App zum festen Monatspreis, einzeln oder kombiniert mit der Website (Preise siehe Preisseite). IT-Betreuung setzen wir auf Anfrage als eigenes Projekt um.',
  },
  // Fehlende Einwände (Jamil #6038, Audit F3): nur mit Aussagen, die schon in pakete-abo.ts bzw. den FAQ oben stehen
  {
    q: 'Kann ich die Web-App ohne Website buchen?',
    a: `Ja. „${KOMPLETTPAKET.name}“ ist kombinierbar oder einzeln buchbar, ab ${formatEuro(KOMPLETTPAKET.preis)} netto im Monat.`, // seit #6400, „ab“ seit #6964
  },
  {
    q: 'Ich habe schon eine Website. Was passiert damit?',
    a: 'Wir bauen Ihre neue Website im Hintergrund auf. Online geht sie erst nach Ihrer Freigabe, bis dahin kann Ihre bisherige Website online bleiben. Ihre bestehende Domain können Sie mitnehmen.',
  },
  {
    q: 'Sind die Preise netto?',
    a: `Ja. Alle Preise verstehen sich netto zzgl. der gesetzlichen Umsatzsteuer von 19 %. Zum Beispiel kostet ${PAKETE[0].name} ${formatEuro(PAKETE[0].preis)} netto im Monat, das sind ${formatEuro(brutto(PAKETE[0].preis))} inkl. MwSt. Unser Angebot richtet sich ausschließlich an Unternehmen und Selbstständige (B2B).`,
  },
  // Jamil #5933 (14.11.2026): Fragen, die Ängste nehmen. Nur Aussagen aus den Configs (14 Tage nach Inhalten, Domain ohne
  // Ausfall, Freigabe vor Veröffentlichung, fester Ansprechpartner, Hosting in Deutschland), keine Garantien (UWG).
  // Eigentum/Rechte bewusst weggelassen: in pakete-abo.ts noch offen (Platzhalter beim Logo).
  {
    q: 'Was passiert mit meinen alten E-Mails?', // Jamil #5933
    a: 'Das besprechen wir vorab mit Ihnen. In der Regel lassen sich Ihre bestehenden E-Mails in die neuen Postfächer übertragen. Wann und wie wir umstellen, stimmen wir mit Ihnen ab.',
  },
  {
    q: 'Wie lange dauert die Umstellung?', // Jamil #5933
    a: 'Ihre neue Website ist in der Regel innerhalb von 14 Tagen online, nachdem Ihre Inhalte (Texte, Bilder, Logo) vorliegen. Den Zeitpunkt der Umstellung von Domain und E-Mail-Postfächern legen wir gemeinsam mit Ihnen fest.',
  },
  {
    q: 'Kann ich während der Umstellung normal weiterarbeiten?', // Jamil #5933 („Werde ich arbeitsunfähig sein für eine Zeit?“)
    a: 'Das ist unser Ziel. Wir bauen Ihre neue Website im Hintergrund auf, und online geht sie erst nach Ihrer Freigabe. Die Verwaltung Ihrer bestehenden Domain übernehmen wir in der Regel ohne Ausfall. Den Zeitpunkt für die E-Mail-Umstellung stimmen wir vorab mit Ihnen ab.',
  },
  {
    q: 'Muss ich mich mit Technik auskennen?', // Jamil #5933
    a: 'Nein. Hosting, Sicherheitsupdates, SSL und Backups erledigen wir im Hintergrund. Änderungswünsche schicken Sie uns einfach per Nachricht, auch als Sprachnachricht. Was wir für Google und KI-Assistenten tun, erklären wir Ihnen in leichter Sprache.',
  },
  {
    q: 'Was ist, wenn mir die Website nicht gefällt?', // Jamil #5933
    a: 'Sie sehen die Website, bevor sie online geht. Wir erarbeiten die Inhalte mit Ihnen, setzen sie um, und Sie geben frei. Was Ihnen nicht gefällt, sagen Sie uns, und wir besprechen die Änderungen mit Ihnen.',
  },
  {
    q: 'Was passiert bei Problemen oder Ausfällen?', // Jamil #5933
    a: `Sie melden sich bei Ihrem festen Ansprechpartner, mit Vertretung bei Urlaub oder Krankheit – rund um die Uhr per Formular, WhatsApp oder E-Mail; bearbeitet wird werktags, in der Regel ab dem nächsten Werktag. Sie landen weder in einem Callcenter noch in einem Ticketsystem. Wartung, Sicherheitsupdates und Backups sind im Monatspreis enthalten.`, // Jamil #6055 Fr. 29 (Vertretung)
  },
  {
    q: 'Ich habe wenig Zeit. Schaffe ich das neben dem Tagesgeschäft?', // Jamil #5933
    a: 'Ja, der Aufwand für Sie bleibt überschaubar. Das Erstgespräch dauert rund 20 Minuten. Auf Wunsch erarbeiten wir die Inhalte gemeinsam mit Ihnen, und Änderungen schicken Sie einfach per Nachricht.', // Jamil #6055 Fr. 15 (20 Minuten)
  },
  // SEO/AEO 30.11.2026 (Recherche/Inhalt): Kernfragen, die bisher keine eigene direkte Antwort hatten. Nur belegte Aussagen:
  // Zielgruppe (J_HERO.hinweis, BRANCHEN_SEITE.fehltText, PREIS_HINWEIS), Domain/Inhalte/Code (AGB § 10, seit 30.11.2026),
  // Abo vs. Kauf (OFFER, IN_ALLEN, Ratgeber „Website mieten oder kaufen?“), Ablauf (START_ABLAUF_KURZ, 14 Tage aus den FAQ oben).
  {
    q: 'Für wen ist das Angebot von webgold?',
    a: 'Für kleine Unternehmen, Selbstständige und den Mittelstand aus allen Branchen in Deutschland, Österreich und der Schweiz. Das Angebot richtet sich ausschließlich an Unternehmer im Sinne von § 14 BGB, nicht an Verbraucher.',
  },
  {
    q: 'Gehört mir die Domain?',
    a: 'Ja. Die Domain wird auf Ihren Namen registriert oder bleibt auf Ihren Namen registriert. Bei Vertragsende geben wir sie frei und stellen Ihnen die Daten für den Umzug bereit, zum Beispiel den Auth-Code. Ihre Inhalte (Texte, Bilder, Logo, Daten und E-Mails) gehören ebenfalls Ihnen. Die Rechte am Programmcode und an unseren Vorlagen bleiben bei uns; eine Übernahme des Codes kann gegen gesonderte Vergütung vereinbart werden (AGB § 10).',
  },
  {
    q: 'Was ist der Unterschied zwischen Website-Abo und Website-Kauf?',
    a: `Beim Kauf bezahlen Sie die Erstellung einmal und kümmern sich danach selbst um Hosting, Updates und Änderungen oder bezahlen sie jeweils extra. Im Website-Abo zahlen Sie einen festen Monatspreis: ${OFFER} Bei webgold gibt es für die Website-Pakete keine Einrichtungskosten, die Mindestlaufzeit beträgt ${LAUFZEIT_MONATE} Monate. Mehr dazu im Ratgeber „Website mieten oder kaufen?“.`,
  },
  {
    q: 'Wie läuft die Zusammenarbeit ab?',
    a: `In fünf Schritten: ${START_ABLAUF_KURZ.schritte.map((s, i) => `${i + 1}. ${s.titel} (${s.zeit.replace(/^Dauer: /, '').replace(/^./, (c) => c.toLowerCase())})`).join(', ')}. Ihre Website ist in der Regel innerhalb von 14 Tagen online, nachdem Ihre Inhalte vorliegen.`,
  },
];

/** Vorschaubild beim Teilen (og:image/twitter:image). Jamil #6435–#6437: bei jeder Design-Änderung direkt mit anpassen;
 *  neuer Dateiname = neuer Cache bei WhatsApp/LinkedIn & Co. Vorher: /og-image.png (alte Farben, „waybuild“). */
export const OG_BILD = '/og-webgold-20261122-weiss.png'; // seit Jamil #6982 neue H1 „Gefunden werden. Einfacher arbeiten.“ (davor -20261120-weiss.png, #6453; -gold.png, #6442)
export const OG_BILD_ALT = 'webgold: Gefunden werden. Einfacher arbeiten. Websites & Software nach Maß';

/** Hero + Fußzeile (Jamil #6442/#6448): 'gold' = goldene Flächen (live seit #6442); 'weiss' = Hero weiß mit Gold-Akzenten,
 *  Fußzeile Anthrazit #111827 – vorbereitet, Jamil wird gefragt. Umschalten: nur diesen Wert ändern. */
export const HERO_STIL: 'gold' | 'weiss' = 'weiss'; // seit Jamil #6453 aktiv

