// Branchenseiten /branchen/ und /branchen/<slug>/ (Can, 30.11.2026: „Füg extra Seiten mit den meisten Potenzialen in den Branchen
// für Website-Abos.“). EINE Quelle für Übersicht, Detailseiten, Navigation und llms.txt.
// Die alten Branchenseiten /website-fuer/* bleiben Weiterleitungen (Jamil #5322) und werden NICHT wiederbelebt.
// Seiten: src/pages/branchen/index.astro, src/pages/branchen/[slug].astro; Aufbau und Stil wie die Leistungsseiten (Bausteine
// src/components/leistungen/Ls*.astro, Stil src/styles/leistung-seite.css), damit alles aus einem Guss ist (Runde 2, 30.11.2026).
//
// Auswahl (Potenzial für Website-Abos): viele Betriebe in DACH, lokale Suche entscheidet, Websites oft veraltet, wenig Zeit
// der Inhaber, wiederkehrende Anfragen oder Termine, dazu ein klarer Web-App-Gedanke (Software) je Branche.
//
// RECHT (UWG, HWG, Berufsrecht): keine Garantien, keine Superlative, keine erfundenen Kundenstimmen oder Zahlen, keine
// Ranking-Versprechen, Zeiten mit „in der Regel“. Heilberufe/Gesundheit: keine Heilversprechen, keine Aussagen über
// Behandlungserfolge. Kanzleien/Makler: keine Rechtsberatung durch uns, Pflichtangaben nur technisch eingebunden.
// Preise NIE eintippen: Platzhalter {PLUS} und {SEITEN} werden unten aus src/config/pakete-abo.ts ersetzt, die Preis-Frage
// entsteht in preisFrage() ebenfalls aus pakete-abo.ts. ==Wort== = goldener Marker (lib/hl.ts).
import type { IconName } from './site';
import { ABO_PAKETE, KOMPLETTPAKET, SEITEN_MAX, euro, komplettPreis, komplettEinrichtung, paketById, LAUFZEIT_HINWEIS } from './pakete-abo';

/** Motiv-Schlüssel der Motion-Grafik im Seitenkopf (wie LEISTUNG_FOTO in config/bilder.ts) */
export type BrancheMotiv =
  | 'website' | 'google-profil' | 'suchmaschinen-optimierung' | 'social-media' | 'inhalte' | 'auftritt' | 'bewertungen'
  | 'anfragen' | 'terminbuchung' | 'ablaeufe' | 'betreuung' | 'auswertung' | 'nachfassen';

export type BrancheFrage = { frage: string; antwort: string };

export type Branche = {
  slug: string;
  /** Anzeigename (Kachel, Brotkrumen, Kontaktformular „Branche“) */
  name: string;
  /** „Website für …“ (Preisfrage, Schema, Kennzeile, llms.txt) */
  fuer: string;
  /** Typische Betriebe, kurz */
  beispiele: string;
  /** Ein Satz für die Kachel der Übersicht */
  kurz: string;
  icon: IconName;
  motiv: BrancheMotiv;
  /** <title> ohne „| webgold“ (wird angehängt), höchstens ca. 50 Zeichen */
  seoTitle: string;
  /** Meta-Description, ca. 150 Zeichen */
  description: string;
  /** H1, ==Wort== = Marker; nur kurze Wörter (360 px) */
  h1: string;
  /** Emotionale Unterzeile direkt unter der H1: EIN Satz (Runde 3, erster Bildschirm am Handy) */
  unter: string;
  /** Drei Schmerzpunkte (Gefühlssprache) mit der Wende zur Lösung (höchstens 9 Wörter), je ein Icon (Problem-Karten wie auf den Leistungsseiten) */
  schmerz: { icon: IconName; titel: string; wende: string }[];
  /** Was die Website für den Betrieb tut: 4 Kacheln, je Icon + 2–4 Wörter (KISS, Runde 2) */
  tut: { titel: string; icon: IconName }[];
  /** Ein Web-App-Gedanke (individuelle Software) in einer Zeile */
  webApp: string;
  /** Branchenspezifische Fragen (die Preisfrage kommt automatisch dazu) */
  fragen: BrancheFrage[];
  /** Satz für den „nächsten Schritt“ am Seitenende */
  schritt: string;
};

const ROH: Branche[] = [
  {
    slug: 'handwerk',
    name: 'Handwerk',
    fuer: 'Handwerksbetriebe',
    beispiele: 'SHK, Elektro, Maler, Dachdecker und weitere Gewerke',
    kurz: 'Notdienst sichtbar, Anfragen mit Fotos, klares Einzugsgebiet.',
    icon: 'tools',
    motiv: 'anfragen',
    seoTitle: 'Website für Handwerker erstellen lassen, im Abo', // SEO 05.12.2026, vorher 'Website für Handwerker im Abo'
    description: 'Homepage für Ihren Handwerksbetrieb im Abo: Notdienst sichtbar, Anfragen mit Fotos, klares Einzugsgebiet. Fester Monatspreis inklusive Pflege.',
    h1: 'Die Website für ==Handwerker==',
    unter: 'Kunden suchen Sie, wenn es tropft, flackert oder durchregnet.',
    schmerz: [
      { icon: 'clock', titel: 'Abends arbeiten Sie noch Rückrufe von Zetteln ab.', wende: 'Anfragen kommen mit Adresse und Fotos sortiert an.' },
      { icon: 'phone', titel: 'Wer nachts einen Rohrbruch hat, findet Ihre Nummer nicht.', wende: 'Notdienst und Nummer gut sichtbar, am Handy ein Tipp.' },
      { icon: 'layout', titel: 'Ihre Homepage zeigt den Betrieb von vor zehn Jahren.', wende: 'Ein aktueller Auftritt, den wir laufend für Sie pflegen.' },
    ],
    tut: [
      { icon: 'phone', titel: 'Notdienst-Hinweis' },
      { icon: 'mail', titel: 'Anfrage mit Fotos' },
      { icon: 'pin', titel: 'Ihr Einzugsgebiet' },
      { icon: 'users', titel: 'Arbeiten und Stellen' },
    ],
    webApp: 'Von der Anfrage bis zur Rechnung in einer App',
    fragen: [
      { frage: 'Können Kunden mir über die Website Fotos schicken?', antwort: 'Ja. Auf Wunsch richten wir das Anfrageformular so ein, dass Kunden Fotos anhängen können. Die Anfrage kommt mit den Bildern per E-Mail bei Ihnen an.' },
      { frage: 'Wie zeige ich meinen Notdienst richtig an?', antwort: 'Wir setzen Notdienst-Zeiten und Nummer dorthin, wo man sie zuerst sucht: oben auf der Seite und auf dem Handy als Anruf-Knopf. Die Zeiten legen Sie fest, Änderungen schicken Sie uns einfach per Nachricht.' },
      { frage: 'Habe ich als Handwerker überhaupt Zeit für eine neue Website?', antwort: 'Ihr Aufwand bleibt klein: ein Gespräch, ein paar Fotos, Ihre Freigabe. Texte und Technik übernehmen wir. Spätere Änderungen schicken Sie per Nachricht oder Sprachnachricht.' },
    ],
    schritt: 'Weniger Zettel. ==Mehr Feierabend==.',
  },
  {
    slug: 'praxen',
    name: 'Arzt- und Therapiepraxen',
    fuer: 'Arzt- und Therapiepraxen',
    beispiele: 'Physiotherapie, Zahnarzt, Hausarzt, Ergotherapie, Logopädie',
    kurz: 'Terminanfrage online, Leistungen sachlich erklärt, Karriereseite für offene Stellen.', // Abmahn-Check Teil B (vorher „Stellen besetzen“: Erfolgsversprechen)
    icon: 'calendar',
    motiv: 'terminbuchung',
    seoTitle: 'Website für Arztpraxis und Physiotherapie im Abo',
    description: 'Praxis-Website im Abo für Ärzte, Zahnärzte und Therapeuten: Terminanfrage online, Leistungen sachlich erklärt, Stellenanzeigen. Fester Monatspreis.',
    h1: 'Die Website für Ihre ==Praxis==',
    unter: 'Öffnungszeiten, Leistungen und Terminanfrage an einem Ort.',
    schmerz: [
      { icon: 'phone', titel: 'Das Telefon klingelt, während das Wartezimmer voll ist.', wende: 'Termine werden online angefragt, Ihr Team bestätigt.' },
      { icon: 'frage', titel: 'Patienten fragen immer wieder dasselbe.', wende: 'Öffnungszeiten, Anfahrt und Ablauf stehen verständlich auf der Website.' },
      { icon: 'users', titel: 'Die Stelle am Empfang ist seit Monaten offen.', wende: 'Eine eigene Karriereseite stellt Ihre Praxis als Arbeitgeber vor.' },
    ],
    tut: [
      { icon: 'calendar', titel: 'Online-Terminanfrage' },
      { icon: 'doc', titel: 'Leistungen verständlich' },
      { icon: 'users', titel: 'Stellenanzeigen' },
      { icon: 'eye', titel: 'Gut lesbar für alle' },
    ],
    webApp: 'Interne Abläufe digital statt auf Zetteln',
    fragen: [
      { frage: 'Was darf auf einer Praxis-Website stehen?', antwort: 'Sachliche Informationen über Leistungen, Team, Öffnungszeiten und Abläufe. Heilversprechen und Aussagen über Behandlungserfolge gehören nicht dazu (Heilmittelwerbegesetz, Berufsordnung). Wir formulieren sachlich, die fachliche und rechtliche Freigabe liegt bei Ihnen.' },
      { frage: 'Können Patienten online Termine anfragen?', antwort: 'Ja, über ein schlankes Formular, das nur das Nötigste abfragt, oder über Ihr vorhandenes Online-Buchungssystem, das wir in die Website einbinden.' },
      { frage: 'Wer kümmert sich um Impressum und Berufsangaben?', antwort: 'Ihre Kammer- und Berufsangaben binden wir technisch ein, den Inhalt verantworten Sie. Rechtsberatung übernehmen wir nicht.' },
    ],
    schritt: 'Ein ruhigerer Empfang ==beginnt online==.',
  },
  {
    slug: 'kanzleien-steuerberater',
    name: 'Steuerberater und Kanzleien',
    fuer: 'Steuerberater und Kanzleien',
    beispiele: 'Steuerberatung, Rechtsanwälte, Notariate, Wirtschaftsprüfung',
    kurz: 'Seriöser Auftritt, klare Schwerpunkte, Mandanten-Upload als Web-App.',
    icon: 'folder',
    motiv: 'ablaeufe',
    seoTitle: 'Website für Steuerberater und Kanzleien im Abo',
    description: 'Kanzlei-Website im Abo: Schwerpunkte klar, Mandantenanfragen mit Vorabinfos, auf Wunsch Upload-Portal als Web-App. Seriös gepflegt, fester Monatspreis.',
    h1: 'Die Website für Ihre ==Kanzlei==',
    unter: 'Seriös auftreten und die passenden Mandanten ansprechen.',
    schmerz: [
      { icon: 'folder', titel: 'Belege kommen per Post, Mail und WhatsApp durcheinander.', wende: 'Ein Upload-Portal als Web-App sammelt Unterlagen an einem Ort.' },
      { icon: 'target', titel: 'Viele Anfragen passen nicht zu Ihrem Schwerpunkt.', wende: 'Klare Schwerpunkte, Anfragen kommen mit den wichtigsten Angaben.' },
      { icon: 'users', titel: 'Fachkräfte finden den Weg nicht zu Ihnen.', wende: 'Eine Karriereseite zeigt, wen Sie suchen.' },
    ],
    tut: [
      { icon: 'target', titel: 'Schwerpunkte klar' },
      { icon: 'mail', titel: 'Anfrage mit Vorabinfos' },
      { icon: 'users', titel: 'Karriereseite' },
      { icon: 'shield', titel: 'Berufsangaben' },
    ],
    webApp: 'Mandanten-Upload statt Briefumschlag',
    fragen: [
      { frage: 'Beraten Sie uns rechtlich zu Impressum und Berufsrecht?', antwort: 'Nein, Rechts- und Steuerberatung übernehmen wir nicht. Ihre Kammer- und Berufsangaben binden wir technisch ein, den Inhalt verantworten Sie.' },
      { frage: 'Wie sicher ist ein Mandanten-Upload?', antwort: 'Die Übertragung läuft verschlüsselt, Zugänge sind persönlich. Welche Anforderungen Ihre Kanzlei an Speicherort und Aufbewahrung hat, klären wir vor dem Start gemeinsam und richten die Web-App danach ein.' },
      { frage: 'Wirkt eine Website im Abo seriös genug für eine Kanzlei?', antwort: 'Das Abo betrifft nur die Bezahlung. Ihre Website wird individuell für Ihre Kanzlei gestaltet und programmiert, ohne Baukasten, und danach von uns gepflegt.' },
    ],
    schritt: 'Seriös auftreten, ==ohne selbst Hand anzulegen==.',
  },
  {
    slug: 'gastronomie-hotels',
    name: 'Gastronomie und Hotels',
    fuer: 'Restaurants und Hotels',
    beispiele: 'Restaurant, Café, Imbiss, Pension, Hotel',
    kurz: 'Speisekarte aktuell, Reservierung online, Feiern und Gruppen.',
    icon: 'pin',
    motiv: 'google-profil',
    seoTitle: 'Website für Restaurant und Hotel erstellen lassen', // SEO 05.12.2026, vorher '… im Abo'
    description: 'Website für Restaurant, Café und Hotel im Abo: Speisekarte aktuell, Reservierung und Anfragen online, gut auf dem Handy. Fester Monatspreis inkl. Pflege.',
    h1: 'Die Website für ==Restaurant== und Hotel',
    unter: 'Gäste entscheiden am Handy, oft in wenigen Sekunden.',
    schmerz: [
      { icon: 'book', titel: 'Die Speisekarte online ist ein altes PDF.', wende: 'Die Karte lesbar online, Änderungen einfach als Foto.' },
      { icon: 'phone', titel: 'Reservierungen kommen mitten im Service per Telefon.', wende: 'Gäste fragen online an, Sie bestätigen, wenn Zeit ist.' },
      { icon: 'users', titel: 'Für Feiern und Gruppen fragt kaum jemand an.', wende: 'Eine eigene Seite sammelt Anfragen mit Datum und Personenzahl.' },
    ],
    tut: [
      { icon: 'book', titel: 'Speisekarte' },
      { icon: 'calendar', titel: 'Reservierung' },
      { icon: 'pin', titel: 'Zeiten und Anfahrt' },
      { icon: 'users', titel: 'Feiern und Zimmer' },
    ],
    webApp: 'Dienstplan und Vorbestellungen an einem Ort',
    fragen: [
      { frage: 'Wie halte ich die Speisekarte aktuell?', antwort: 'Schicken Sie uns die neue Karte als Foto oder Datei, wir übertragen sie. Saisonale Karten und Tagesangebote sind kein Problem.' },
      { frage: 'Brauche ich ein eigenes Reservierungssystem?', antwort: 'Nein. Für viele Betriebe reicht eine Reservierungsanfrage per Formular. Nutzen Sie schon ein Reservierungs- oder Buchungssystem, binden wir es ein.' },
      { frage: 'Ersetzt die Website Buchungsportale?', antwort: 'Nein, sie ergänzt sie. Gäste, die Sie direkt finden, können direkt bei Ihnen anfragen. Website und Google-Profil sollten dabei zusammenpassen: gleiche Zeiten, gleiche Nummer. Darauf achten wir.' },
    ],
    schritt: 'Ihre Gäste suchen am Handy. ==Seien Sie da==.',
  },
  {
    slug: 'friseure-kosmetik',
    name: 'Friseur, Kosmetik und Beauty',
    fuer: 'Friseure und Kosmetikstudios',
    beispiele: 'Friseursalon, Kosmetikstudio, Nagelstudio, Barbershop',
    kurz: 'Termine online, Preisliste klar, Bilder Ihrer Arbeit.',
    icon: 'spark',
    motiv: 'social-media',
    seoTitle: 'Website für Friseur und Kosmetikstudio im Abo',
    description: 'Website für Friseursalon, Kosmetik- und Nagelstudio im Abo: Terminanfrage online, klare Preisliste, Bilder Ihrer Arbeit. Fester Monatspreis inkl. Pflege.',
    h1: 'Die Website für Ihren ==Salon==',
    unter: 'Ihre Arbeit ist schön, zeigen Sie sie auch online so.',
    schmerz: [
      { icon: 'phone', titel: 'Sie greifen mit nassen Händen zum Telefon.', wende: 'Termine kommen online an, Sie antworten in der Pause.' },
      { icon: 'eye', titel: 'Instagram zeigt Ihre Arbeit, Google nicht.', wende: 'Ihre Bilder und Ihr Stil auf Ihrer eigenen Website.' },
      { icon: 'euro', titel: 'Jeder fragt am Telefon nach den Preisen.', wende: 'Eine klare Preisliste beantwortet die Frage vorab.' },
    ],
    tut: [
      { icon: 'calendar', titel: 'Online-Termin' },
      { icon: 'euro', titel: 'Preisliste' },
      { icon: 'eye', titel: 'Bilder Ihrer Arbeit' },
      { icon: 'users', titel: 'Team und Stellen' },
    ],
    webApp: 'Kundenkartei, die mitdenkt',
    fragen: [
      { frage: 'Kann ich mein Buchungstool behalten?', antwort: 'Ja. Nutzen Sie bereits ein Online-Buchungssystem, binden wir es in Ihre Website ein. Ohne System richten wir eine einfache Terminanfrage ein.' },
      { frage: 'Brauche ich neben Instagram eine Website?', antwort: 'Instagram gehört nicht Ihnen, Ihre Website schon. Dort finden Kunden über Google Preise, Zeiten und den Weg zum Termin, auch ohne Instagram-Konto.' },
      { frage: 'Wer macht die Fotos?', antwort: 'Am echtesten wirken Ihre eigenen Bilder, gute Handyfotos reichen oft. Wir sagen Ihnen, worauf es ankommt, und bauen sie passend ein.' },
    ],
    schritt: 'Ihre Arbeit verdient ==einen schönen Auftritt==.',
  },
  {
    slug: 'immobilienmakler',
    name: 'Immobilienmakler',
    fuer: 'Immobilienmakler',
    beispiele: 'Maklerbüros, Hausverwaltungen, Bauträger',
    kurz: 'Objekte ansprechend zeigen, Eigentümer gewinnen, Anfragen nachfassen.',
    icon: 'home',
    motiv: 'nachfassen',
    seoTitle: 'Website für Immobilienmakler erstellen lassen', // SEO 05.12.2026, vorher '… im Abo'
    description: 'Makler-Website im Abo: Objekte ansprechend zeigen, Anfragen zur Wertermittlung von Eigentümern, Interessenten sortiert. Fester Monatspreis inkl. Pflege.',
    h1: 'Die Website für Ihr ==Maklerbüro==',
    unter: 'Eigentümer prüfen Sie online, bevor sie anrufen.',
    schmerz: [
      { icon: 'home', titel: 'Eigentümer landen bei den großen Portalen statt bei Ihnen.', wende: 'Ihre Website zeigt Ihre Region, mit Anfrage zur Wertermittlung.' },
      { icon: 'search', titel: 'Interessenten fragen nach Objekten, die längst weg sind.', wende: 'Ihre Objektliste bleibt aktuell, auf Wunsch aus Ihrer Maklersoftware.' },
      { icon: 'clock', titel: 'Nachfassen bleibt im Tagesgeschäft liegen.', wende: 'Anfragen kommen sortiert an und lassen sich leichter nachverfolgen.' },
    ],
    tut: [
      { icon: 'layout', titel: 'Objekte ansprechend' },
      { icon: 'euro', titel: 'Anfrage zur Wertermittlung' },
      { icon: 'pin', titel: 'Ihre Region' },
      { icon: 'user', titel: 'Sie als Person' },
    ],
    webApp: 'Interessenten nachfassen, ohne Zettel',
    fragen: [
      { frage: 'Können meine Objekte automatisch auf die Website?', antwort: 'Viele Maklerprogramme bieten dafür eine Schnittstelle oder einen Export. Wir prüfen Ihre Software und binden die Objekte ein, wenn es technisch möglich ist.' },
      { frage: 'Ersetzt die Website die Immobilienportale?', antwort: 'Nein, sie ergänzt sie. Portale bringen Reichweite für einzelne Objekte. Ihre Website zeigt Eigentümern, warum sie Ihnen ihre Immobilie anvertrauen können.' },
      { frage: 'Wer kümmert sich um die Pflichtangaben im Impressum?', antwort: 'Ihre Pflicht- und Berufsangaben binden wir technisch ein, den Inhalt verantworten Sie. Rechtsberatung übernehmen wir nicht.' },
    ],
    schritt: 'Eigentümer prüfen Sie online. ==Überzeugen Sie dort==.',
  },
  {
    slug: 'kfz-werkstaetten',
    name: 'Kfz-Werkstätten',
    fuer: 'Kfz-Werkstätten',
    beispiele: 'Kfz-Werkstatt, Reifenservice, Karosserie und Lack, Autohaus',
    kurz: 'Terminanfrage für Inspektion und Reifen, Leistungen klar, Fotos vom Schaden.',
    icon: 'gauge',
    motiv: 'bewertungen',
    seoTitle: 'Website für Kfz-Werkstätten erstellen lassen', // SEO 05.12.2026, vorher 'Website für Kfz-Werkstatt im Abo'
    description: 'Website für Ihre Kfz-Werkstatt im Abo: Terminanfrage für Inspektion und Reifenwechsel, Leistungen klar, Fotos vom Schaden. Fester Monatspreis inkl. Pflege.',
    h1: 'Die Website für Ihre ==Werkstatt==',
    unter: 'Wenn die Warnleuchte angeht, wird am Handy gesucht.',
    schmerz: [
      { icon: 'phone', titel: 'Zur Reifensaison steht das Telefon nicht still.', wende: 'Reifentermine werden online angefragt, Sie planen in Ruhe.' },
      { icon: 'frage', titel: 'Kunden kennen nur einen Teil Ihrer Leistungen.', wende: 'Inspektion, Klima, Unfall, Lack: alles verständlich an einem Ort.' },
      { icon: 'layout', titel: 'Ihre Website wirkt älter als die Autos auf der Bühne.', wende: 'Ein moderner Auftritt, den wir für Sie aktuell halten.' },
    ],
    tut: [
      { icon: 'calendar', titel: 'Terminanfrage' },
      { icon: 'check', titel: 'Leistungen klar' },
      { icon: 'mail', titel: 'Fotos vom Schaden' },
      { icon: 'pin', titel: 'Zeiten und Anfahrt' },
    ],
    webApp: 'Reifenlager und Wiedervorlagen digital',
    fragen: [
      { frage: 'Können Kunden online einen Termin anfragen?', antwort: 'Ja, mit Leistung, Fahrzeug und Wunschzeit. Sie bestätigen, wenn es in Ihren Plan passt. Ein vorhandenes Buchungssystem binden wir auf Wunsch ein.' },
      { frage: 'Hilft die Website auch bei Google Maps?', antwort: 'Website und Google-Profil arbeiten zusammen: Das Profil zeigt Sie auf der Karte, die Website liefert die Details. Wir achten darauf, dass Zeiten, Leistungen und Nummer übereinstimmen. Eine bestimmte Platzierung kann niemand seriös zusagen.' },
      { frage: 'Ich habe kaum Zeit für Texte. Geht das trotzdem?', antwort: 'Ja. Wir sprechen einmal mit Ihnen, schreiben die Texte und zeigen Ihnen eine Vorschau. Sie geben frei oder sagen, was anders soll.' },
    ],
    schritt: 'Ihre Werkstatt ist gut. ==Zeigen Sie es==.',
  },
  {
    slug: 'fitness-studios',
    name: 'Fitness- und Gesundheitsstudios',
    fuer: 'Fitness- und Gesundheitsstudios',
    beispiele: 'Fitnessstudio, Yoga und Pilates, EMS, Personal Training',
    kurz: 'Kursplan online, Probetraining anfragen, Mitgliedschaften verständlich.',
    icon: 'zap',
    motiv: 'auftritt',
    seoTitle: 'Website für Fitnessstudio und Yogastudio im Abo',
    description: 'Website für Fitness-, Yoga- und Gesundheitsstudios im Abo: Kursplan online, Probetraining anfragen, Mitgliedschaften verständlich. Fester Monatspreis.',
    h1: 'Die Website für Ihr ==Studio==',
    unter: 'Der Entschluss fällt oft abends auf dem Sofa.',
    schmerz: [
      { icon: 'calendar', titel: 'Der Kursplan hängt nur im Studio.', wende: 'Der aktuelle Kursplan steht online, auch auf dem Handy.' },
      { icon: 'chat', titel: 'Interessenten fragen einmal und melden sich nie wieder.', wende: 'Das Probetraining lässt sich direkt anfragen, mit Wunschzeit.' },
      { icon: 'doc', titel: 'Sie erklären die Mitgliedschaften jedes Mal neu.', wende: 'Tarife und Leistungen stehen verständlich auf der Seite.' },
    ],
    tut: [
      { icon: 'calendar', titel: 'Kursplan' },
      { icon: 'target', titel: 'Probetraining anfragen' },
      { icon: 'euro', titel: 'Mitgliedschaften' },
      { icon: 'users', titel: 'Team und Räume' },
    ],
    webApp: 'Kursbuchung und Mitgliederbereich',
    fragen: [
      { frage: 'Können Mitglieder Kurse über die Website buchen?', antwort: 'Ja: entweder über Ihre vorhandene Studio-Software, die wir einbinden, oder über eine eigene Web-App. Was passt, klären wir in der Erstberatung.' },
      { frage: 'Was darf ich über gesundheitliche Wirkung schreiben?', antwort: 'Vorsicht bei Gesundheitsversprechen. Wir beschreiben sachlich, was Sie anbieten. Für fachliche Aussagen auf der Website sind Sie verantwortlich.' },
      { frage: 'Wie bleibt der Kursplan aktuell?', antwort: 'Schicken Sie uns Änderungen per Nachricht, wir pflegen sie ein. Mit einer Kurs-Web-App pflegen Sie den Plan selbst.' },
    ],
    schritt: 'Der erste Schritt Ihrer Mitglieder ==beginnt online==.',
  },
  {
    slug: 'pflegedienste',
    name: 'Pflege und soziale Dienste',
    fuer: 'Pflegedienste und soziale Dienste',
    beispiele: 'Ambulante Pflege, Tagespflege, Betreuungsdienste, Sozialstationen',
    kurz: 'Leistungen in einfacher Sprache, Anfragen von Angehörigen, Karriereseite.',
    icon: 'users',
    motiv: 'inhalte',
    seoTitle: 'Website für Pflegedienste erstellen lassen', // SEO 05.12.2026, vorher '… im Abo'
    description: 'Website für ambulante Pflege, Tagespflege und soziale Dienste im Abo: Leistungen in einfacher Sprache, Anfragen von Angehörigen, Karriereseite.',
    h1: 'Die Website für Ihren ==Pflegedienst==',
    unter: 'Angehörige und Pflegekräfte suchen jemanden, dem sie vertrauen können.',
    schmerz: [
      { icon: 'phone', titel: 'Angehörige rufen an, während Sie auf Tour sind.', wende: 'Eine Anfrage mit Rückrufwunsch wartet, bis Sie Zeit haben.' },
      { icon: 'users', titel: 'Wer wechseln möchte, findet nichts über Sie als Arbeitgeber.', wende: 'Eine Karriereseite zeigt Ihr Team, mit Kurzbewerbung per Handy.' },
      { icon: 'frage', titel: 'Ihre Leistungen verwirren viele Familien.', wende: 'Ihre Leistungen in einfacher Sprache, Schritt für Schritt.' },
    ],
    tut: [
      { icon: 'doc', titel: 'Einfache Sprache' },
      { icon: 'phone', titel: 'Rückrufwunsch' },
      { icon: 'users', titel: 'Karriereseite' },
      { icon: 'pin', titel: 'Ihr Einzugsgebiet' },
    ],
    webApp: 'Dienstplan und Übergaben im Blick',
    fragen: [
      { frage: 'Wie gewinne ich über die Website Pflegekräfte?', antwort: 'Eine eigene Karriereseite mit echten Einblicken und einer kurzen Bewerbung über das Handy senkt die Hürde. Ob sich jemand bewirbt, hängt natürlich auch von Ihrem Angebot als Arbeitgeber ab.' },
      { frage: 'Ist die Website für ältere Menschen gut lesbar?', antwort: 'Wir achten auf große Schrift, klare Kontraste und einfache Wege, damit auch ältere Menschen und Angehörige gut zurechtkommen.' },
      { frage: 'Fragt das Formular Gesundheitsdaten ab?', antwort: 'Nein, nur das Nötigste: Name, Kontakt und Rückrufwunsch. Alles Weitere besprechen Sie persönlich.' },
    ],
    schritt: 'Vertrauen beginnt mit ==dem ersten Eindruck==.',
  },
  {
    slug: 'industrie-mittelstand',
    name: 'Industrie und Mittelstand',
    fuer: 'Industrie und Mittelstand',
    beispiele: 'Maschinenbau, Produktion, Zulieferer, Großhandel, technische Dienstleister',
    kurz: 'Karriereseite, Produktkatalog, Händler- und Kundenportal als Web-App.',
    icon: 'cpu',
    motiv: 'auswertung',
    seoTitle: 'Website für Mittelstand und Industrie im Abo',
    description: 'Website für Maschinenbau, Produktion und B2B-Mittelstand im Abo: Karriereseite, Produktkatalog, Händler- und Kundenportal als Web-App.',
    h1: 'Die Website für ==Industrie== und Mittelstand',
    unter: 'Ihre Produkte sind aktuell, Ihre Website sollte es auch sein.',
    schmerz: [
      { icon: 'layout', titel: 'Die Website zeigt die Firma von vor zehn Jahren.', wende: 'Ein Auftritt, der zu Ihren Produkten und Ansprüchen passt.' },
      { icon: 'users', titel: 'Fachkräfte und Azubis finden Sie nicht.', wende: 'Eine Karriereseite mit Einblicken und Bewerbung in wenigen Schritten.' },
      { icon: 'doc', titel: 'Händler fragen jedes Datenblatt per E-Mail an.', wende: 'Ein Kundenportal stellt Datenblätter, Dokumente und Bestellstatus bereit.' },
    ],
    tut: [
      { icon: 'users', titel: 'Karriereseite' },
      { icon: 'layers', titel: 'Produktkatalog' },
      { icon: 'mail', titel: 'Anfragen mit Details' },
      { icon: 'shield', titel: 'Vertrauen im B2B' },
    ],
    webApp: 'Händler- und Kundenportal als Web-App',
    fragen: [
      { frage: 'Passt ein Website-Abo auch für größere Unternehmen?', antwort: 'Ja, wenn Sie einen festen Ansprechpartner und planbare Kosten möchten. Die Website-Pakete umfassen bis zu {SEITEN} Seiten. Brauchen Sie mehr, klären wir das in der Erstberatung.' },
      { frage: 'Können Sie unser ERP oder CRM anbinden?', antwort: 'Wenn Ihr System eine Schnittstelle bietet, in der Regel ja. Wir prüfen das vor dem Start und sagen Ihnen offen, was geht.' },
      { frage: 'Wie läuft die Abstimmung mit mehreren Ansprechpartnern?', antwort: 'Sie haben bei uns einen festen Ansprechpartner. Auf Ihrer Seite können mehrere Personen Änderungen schicken, Freigaben stimmen wir mit Ihnen ab.' },
    ],
    schritt: 'Ihr Unternehmen ist weiter als ==seine Website==.',
  },
  // ── Neue Branchen 05.12.2026 (Can: „für alle Branchen für Klein- und Mittelunternehmen optimieren“; Lücke G6 in
  //    docs/seo/2026-11-30/research-keywords.md). Gleiche Regeln wie oben: keine Garantien, keine Zahlen, keine Ranking-Versprechen.
  {
    slug: 'reinigung',
    name: 'Reinigung und Gebäudeservice',
    fuer: 'Reinigungsfirmen und Gebäudedienste',
    beispiele: 'Gebäudereinigung, Unterhaltsreinigung, Glasreinigung, Hausmeisterservice, Gartenpflege',
    kurz: 'Leistungen klar, Angebotsanfrage mit Fläche, Einsatzgebiet sichtbar.',
    icon: 'refresh',
    motiv: 'anfragen',
    seoTitle: 'Website für Reinigungsfirmen erstellen lassen',
    description: 'Website für Gebäudereinigung und Hausmeisterservice im Abo: Leistungen klar, Angebotsanfragen mit Fläche und Intervall, Einsatzgebiet sichtbar.',
    h1: 'Die Website für Ihre ==Reinigung==',
    unter: 'Gewerbekunden wollen schnell wissen, ob Sie in ihrer Nähe reinigen.',
    schmerz: [
      { icon: 'phone', titel: 'Für jedes Angebot fragen Sie Fläche und Intervall am Telefon ab.', wende: 'Die Anfrage bringt Fläche, Intervall und Objektart mit.' },
      { icon: 'users', titel: 'Gute Reinigungskräfte zu finden, kostet viel Zeit.', wende: 'Eine Karriereseite zeigt, warum man bei Ihnen arbeitet.' },
      { icon: 'pin', titel: 'Kunden wissen nicht, wo Sie überall im Einsatz sind.', wende: 'Ihr Einsatzgebiet steht klar auf der Website.' },
    ],
    tut: [
      { icon: 'doc', titel: 'Leistungen im Überblick' },
      { icon: 'mail', titel: 'Angebotsanfrage' },
      { icon: 'pin', titel: 'Ihr Einsatzgebiet' },
      { icon: 'users', titel: 'Karriereseite' },
    ],
    webApp: 'Einsatzplanung und Objektprotokolle als Web-App',
    fragen: [
      { frage: 'Können Kunden direkt ein Angebot anfragen?', antwort: 'Ja. Das Anfrageformular fragt Objektart, Fläche und gewünschtes Intervall ab. So haben Sie die wichtigsten Angaben, bevor Sie zurückrufen.' },
      { frage: 'Lohnt sich eine Website, wenn wir vor allem Gewerbekunden haben?', antwort: 'Ja. Auch Hausverwaltungen und Unternehmen schauen sich Dienstleister vorab online an: Leistungen, Einsatzgebiet, Ansprechpartner. Ihre Website beantwortet diese Fragen, bevor jemand anruft.' },
      { frage: 'Wie kommen neue Stellenanzeigen auf die Website?', antwort: 'Sie schicken uns die Stelle per Nachricht, wir stellen sie online. Ist sie besetzt, nehmen wir sie wieder heraus.' },
    ],
    schritt: 'Weniger Telefon. ==Klare Anfragen==.',
  },
  {
    slug: 'architektur-ingenieure',
    name: 'Architektur und Ingenieurbüros',
    fuer: 'Architektur- und Ingenieurbüros',
    beispiele: 'Architekturbüros, Ingenieurbüros, Planungsbüros, Innenarchitektur, Vermessung',
    kurz: 'Projekte groß zeigen, Leistungen erklären, Anfragen mit Eckdaten.',
    icon: 'layers',
    motiv: 'inhalte',
    seoTitle: 'Website für Architekten und Ingenieurbüros',
    description: 'Website für Architektur- und Ingenieurbüros im Abo: Projekte groß und schnell gezeigt, Leistungen klar erklärt, Anfragen mit Eckdaten. Fester Monatspreis.',
    h1: 'Die Website für Ihr ==Büro==',
    unter: 'Bauherren entscheiden mit den Augen, bevor sie anrufen.',
    schmerz: [
      { icon: 'eye', titel: 'Ihre besten Projekte stecken in alten PDFs.', wende: 'Projekte groß und scharf, auf jedem Gerät.' },
      { icon: 'frage', titel: 'Bauherren wissen nicht, was Sie genau übernehmen.', wende: 'Ihre Leistungen verständlich erklärt, ohne Fachsprache.' },
      { icon: 'clock', titel: 'Anfragen kommen ohne Grundstück, Budget oder Zeitrahmen.', wende: 'Die Anfrage fragt die wichtigsten Eckdaten gleich ab.' },
    ],
    tut: [
      { icon: 'layout', titel: 'Projektgalerie' },
      { icon: 'doc', titel: 'Leistungen erklärt' },
      { icon: 'mail', titel: 'Anfrage mit Eckdaten' },
      { icon: 'users', titel: 'Team und Karriere' },
    ],
    webApp: 'Projektraum für Pläne und Abstimmungen mit Bauherren',
    fragen: [
      { frage: 'Wird die Seite mit vielen großen Projektbildern nicht langsam?', antwort: 'Wir bereiten Ihre Bilder für jedes Gerät passend auf. So bleiben die Projekte scharf und die Seite lädt trotzdem zügig.' },
      { frage: 'Müssen Kammer und Berufsbezeichnung auf die Website?', antwort: 'Wer Mitglied einer Architekten- oder Ingenieurkammer ist, muss Kammer, Berufsbezeichnung und Berufsregeln im Impressum nennen. Wir binden die Angaben technisch ein, den Inhalt verantworten Sie. Rechtsberatung übernehmen wir nicht.' },
      { frage: 'Wie kommen neue Projekte auf die Website?', antwort: 'Sie schicken uns Fotos und ein paar Sätze zum Projekt, wir stellen es online.' },
    ],
    schritt: 'Ihre Projekte verdienen ==eine Bühne==.',
  },
  {
    slug: 'einzelhandel',
    name: 'Einzelhandel und Läden',
    fuer: 'Einzelhändler und Ladengeschäfte',
    beispiele: 'Fachgeschäft, Boutique, Bäckerei, Blumenladen, Optiker, Fahrradladen',
    kurz: 'Öffnungszeiten aktuell, Sortiment zeigen, Kunden in den Laden holen.',
    icon: 'cart',
    motiv: 'google-profil',
    seoTitle: 'Website für Einzelhandel und Ladengeschäfte',
    description: 'Website für Ihr Ladengeschäft im Abo: Öffnungszeiten aktuell, Sortiment und Aktionen zeigen, Anfahrt klar. Fester Monatspreis inklusive Pflege.',
    h1: 'Die Website für Ihren ==Laden==',
    unter: 'Viele Kunden schauen erst online, bevor sie zu Ihnen kommen.',
    schmerz: [
      { icon: 'clock', titel: 'Kunden stehen vor verschlossener Tür, weil Zeiten falsch sind.', wende: 'Öffnungszeiten und Sonderzeiten immer aktuell.' },
      { icon: 'eye', titel: 'Ihr Sortiment kennt nur, wer schon im Laden war.', wende: 'Ausgewählte Produkte und Marken auf Ihrer Website.' },
      { icon: 'phone', titel: 'Dieselben Fragen kommen jeden Tag per Telefon.', wende: 'Verfügbarkeit online anfragen, Sie antworten in Ruhe.' },
    ],
    tut: [
      { icon: 'clock', titel: 'Öffnungszeiten' },
      { icon: 'cart', titel: 'Sortiment und Marken' },
      { icon: 'pin', titel: 'Anfahrt und Parken' },
      { icon: 'ticket', titel: 'Aktionen' },
    ],
    webApp: 'Reservieren und abholen als Web-App',
    fragen: [
      { frage: 'Brauche ich einen Online-Shop?', antwort: 'Nicht unbedingt. Viele Läden zeigen ausgewählte Produkte und lassen Kunden anfragen. Einen Online-Shop bieten wir nicht an.' }, // Rechtsprüfung 05.12.2026: wie NICHT_ANGEBOTEN in pakete-abo.ts
      { frage: 'Wie halte ich Öffnungszeiten und Aktionen aktuell?', antwort: 'Sie schicken uns Änderungen per Nachricht, wir pflegen sie auf der Website. Ihr Google-Profil richten wir zum Start ein; im Paket {PLUS} halten wir auch dort die Zeiten aktuell.' }, // Rechtsprüfung 05.12.2026: Profilpflege nur im Paket Plus
      { frage: 'Lohnt sich eine Website für einen kleinen Laden?', antwort: 'Ja, wenn Kunden Sie vorab online prüfen: Öffnungszeiten, Sortiment, Anfahrt. Ihre Website beantwortet diese Fragen und zeigt, was Sie besonders macht, etwa die Beratung vor Ort.' },
    ],
    schritt: 'Online gefunden. ==Im Laden gekauft==.',
  },
  {
    slug: 'beratung-dienstleister',
    name: 'Beratung und Dienstleistung',
    fuer: 'Berater, Coaches und Dienstleister',
    beispiele: 'Unternehmensberatung, Coaching, Versicherungsmakler, Finanzberatung, Agenturen, Trainer',
    kurz: 'Expertise zeigen, Vertrauen aufbauen, Erstgespräche online anfragen.',
    icon: 'compass',
    motiv: 'terminbuchung',
    seoTitle: 'Website für Berater, Coaches und Dienstleister',
    description: 'Website für Berater, Coaches und Dienstleister im Abo: Expertise klar zeigen, Vertrauen aufbauen, Erstgespräch einfach online anfragen. Fester Monatspreis.',
    h1: 'Die Website für ==Berater==',
    unter: 'Ihre Kunden kaufen Vertrauen, lange bevor sie Sie treffen.',
    schmerz: [
      { icon: 'user', titel: 'Ihr LinkedIn-Profil wirkt stärker als Ihre Website.', wende: 'Eine Website, die Ihre Expertise auf den Punkt bringt.' },
      { icon: 'calendar', titel: 'Termine für Erstgespräche gehen per Mail hin und her.', wende: 'Erstgespräche kommen als klare Online-Anfrage an.' },
      { icon: 'frage', titel: 'Interessenten verstehen Ihr Angebot nicht auf Anhieb.', wende: 'Klare Angebote und Abläufe, verständlich erklärt.' },
    ],
    tut: [
      { icon: 'user', titel: 'Sie als Person' },
      { icon: 'target', titel: 'Angebote klar' },
      { icon: 'calendar', titel: 'Erstgespräch anfragen' },
      { icon: 'book', titel: 'Fachbeiträge' },
    ],
    webApp: 'Kundenportal für Unterlagen und Termine',
    fragen: [
      { frage: 'Können Interessenten ein Erstgespräch direkt über die Website buchen?', antwort: 'Ja, als Zusatz. Im Website-Paket enthalten ist eine Anfrage für das Erstgespräch. Eine Online-Terminbuchung ist nicht enthalten: Wir binden Ihr vorhandenes Buchungssystem ein oder machen Ihnen ein eigenes Angebot.' }, // Rechtsprüfung 05.12.2026: Terminbuchung nur auf Anfrage (leistungen/terminbuchung.md)
      { frage: 'Ich bin selbstständig. Passt ein Website-Abo dann überhaupt?', antwort: 'Ja. Das Website-Abo passt auch für Selbstständige und kleine Teams. Sie bekommen dieselbe Betreuung, mit so vielen Seiten, wie Sie wirklich brauchen (bis zu {SEITEN}).' },
      { frage: 'Ich bin Versicherungs- oder Finanzmakler. Was ist mit Pflichtangaben?', antwort: 'Für Ihren Beruf gelten besondere Pflichtangaben, etwa die Erstinformation. Wir binden die Angaben technisch ein, den Inhalt verantworten Sie. Rechtsberatung übernehmen wir nicht.' }, // Rechtsprüfung 05.12.2026 (vorher Blog-Frage)
    ],
    schritt: 'Ihre Expertise. ==Auf den Punkt==.',
  },
];

/** Platzhalter aus pakete-abo.ts ersetzen (keine eingetippten Paketnamen oder Zahlen). */
const fuelle = (s: string) => s.replace(/\{PLUS\}/g, paketById('plus').name).replace(/\{SEITEN\}/g, String(SEITEN_MAX));

export const BRANCHEN: Branche[] = ROH.map((b) => ({
  ...b,
  fragen: b.fragen.map((f) => ({ frage: fuelle(f.frage), antwort: fuelle(f.antwort) })),
}));

export const brancheBySlug = (slug: string) => BRANCHEN.find((b) => b.slug === slug);

/** Preisfrage je Branche (AEO: „Was kostet eine Website für …?“), Zahlen nur aus pakete-abo.ts. */
export const preisFrage = (b: Branche): BrancheFrage => ({
  frage: `Was kostet eine Website für ${b.fuer}?`,
  antwort: `Die Website-Pakete kosten ${ABO_PAKETE.map((p) => `${euro(p.preis)} (${p.name})`).join(' oder ')} im Monat, netto zzgl. MwSt., ohne Einrichtungskosten, mit Hosting und Betreuung. Eine individuelle Web-App (${KOMPLETTPAKET.name}) kostet ${komplettPreis()} im Monat netto, ${komplettEinrichtung()}. ${LAUFZEIT_HINWEIS}`,
});

/** Alle Fragen einer Branchenseite: branchenspezifisch + Preisfrage */
export const brancheFragen = (b: Branche): BrancheFrage[] => [...b.fragen, preisFrage(b)];

/** Texte der Übersicht /branchen/ */
export const BRANCHEN_SEITE = {
  // SEO 05.12.2026 (KMU-Suchbegriffe); vorher 'Website-Abo für Ihre Branche' / 'Websites im Abo für Handwerk, Praxen, … Fester Monatspreis, DACH.'
  seoTitle: 'Website für kleine Unternehmen, nach Branche',
  description: 'Website erstellen lassen für kleine und mittlere Unternehmen: Handwerk, Praxen, Kanzleien, Gastronomie, Handel, Beratung und mehr. Fester Monatspreis.',
  eyebrow: 'Branchen',
  h1: 'Websites für ==Ihre Branche==',
  unter: 'Jede Branche hat ihre eigenen Fragen, Wege und Kunden.',
  lead: 'Wählen Sie Ihre Branche und sehen Sie, was Ihre Website für Sie tun kann.',
  fehlt: 'Ihre Branche ist nicht dabei?',
  fehltText: 'Wir arbeiten für kleine und mittlere Unternehmen aller Branchen in Deutschland, Österreich und der Schweiz.',
  schritt: 'Egal, welche Branche: ==Ihre Vorschau== ist kostenlos.',
} as const;
