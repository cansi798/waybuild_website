// Designrichtung B als reine WEBSITE-Verkaufsseite (Jamil 02.12.2026: „Richte alles an Website aus. Web-App steht hier nicht mehr im
// Fokus. Das kann unter Leistungen stehen, aber die Hauptseite soll marketingtechnisch Websites mit Leichtigkeit verkaufen.“)
// Alle Texte dieser Vorschau an EINER Stelle, damit Jamil sie prüfen kann. Kennzeichnung je Text:
//   [Seite]  = wörtlich oder sinngleich von der bestehenden Website übernommen (Quelle dahinter)
//   [NEU]    = für diese Fassung neu formuliert – bitte prüfen (nur Aussagen, die schon auf der Seite stehen, keine neuen Zahlen)
// Preise kommen IMMER aus config/pakete-abo.ts (CLAUDE.md Regel 3), nie aus diesem Text.
import { aboPreisAb, euro, LAUFZEIT_HINWEIS } from '../../config/pakete-abo';

const ab = euro(aboPreisAb());

/** 1 Hero */
export const HERO = {
  hinweis: 'Für Gründer und etablierte Betriebe', // [Seite] J_HERO.hinweis (Jamil #7015)
  titel: 'Gefunden werden. ==Kunden gewinnen.==', // [NEU] angelehnt an die H1 „Gefunden werden. Einfacher arbeiten.“ (Jamil #6982)
  // [NEU] Fakten: Hosting, Sicherheit & Betreuung (Paket Profi-Website), keine Einrichtungsgebühren (FAQ_PAKETE), Preis ab (pakete-abo.ts)
  unter: `Wir bauen Ihre professionelle Website und kümmern uns danach um alles: Hosting, Sicherheit und Änderungen. Zum festen Monatspreis ab ${ab} netto, ohne Einrichtungskosten.`,
  knopf: 'Kostenlose Erstberatung', // [Seite] CLAUDE.md Regel 9
  // [NEU] Zeile unter den Knöpfen; Fakten aus Paket Profi-Website („Vorschau schon am nächsten Werktag“) und B2B-Hinweis
  preiszeile: `Websites ab ${ab} netto / Monat · Kostenlose Vorschau am nächsten Werktag`,
  vertrauen: ['Hosting in Deutschland', 'fester Monatspreis', 'persönliche Betreuung'], // [Seite] J_HERO.vertrauen (Jamil „3a“)
};

/** 2 Problem → Lösung */
export const PROBLEM = {
  titel: 'Wo Betriebe ohne gute Website ==Kunden verlieren==', // [NEU] angelehnt an „Wo Betriebe heute Kunden und Zeit verlieren“ (Jamil #6483)
  karten: [
    { icon: 'clock', // [Seite] /leistungen/website/ probleme[0]
      problem: 'Die Website wirkt veraltet', text: 'Besucher sehen auf den ersten Blick, dass lange nichts passiert ist, und fragen sich, ob es Ihr Unternehmen noch gibt.',
      // [Seite] J_MASS.vergleich (Jamil #7240) + Paket Profi-Website
      loesung: 'Ein Auftritt, der zu Ihrem Betrieb passt', loesungText: 'Handprogrammiert statt Baukasten-Optik: Ihre Website wirkt modern und seriös – unverwechselbar Ihr Betrieb.' },
    { icon: 'phone', // [Seite] /leistungen/website/ probleme[1]
      problem: 'Auf dem Handy hakt es', text: 'Viele schauen unterwegs. Lädt die Seite langsam oder ist sie schwer zu bedienen, sind sie schnell wieder weg.',
      loesung: 'Schnell auf jedem Gerät', loesungText: 'Schlanke Seiten mit kurzen Ladezeiten, perfekt auf Handy, Tablet und PC.' }, // [Seite] J_MASS.vergleich + Profi-Website
    { icon: 'search', // [Seite] J_MASS.vergleich „Unklar, ob Kunden Sie bei Google finden.“ / J_PROBLEM_NEU Karte 1
      problem: 'Kunden finden Sie nicht', text: 'Unklar, ob Kunden Sie bei Google finden. Und wenn doch, landen Anfragen als unvollständige E-Mails im Postfach.',
      loesung: 'Sauber aufgebaut, damit Kunden Sie finden', loesungText: 'Klarer Aufbau, damit Besucher schnell finden, was sie suchen. Auf Wunsch mit gezielter Google-Suchoptimierung und optimiert für KI-Antworten.' }, // [Seite] /leistungen/website/ umfang + Paket Plus
    { icon: 'tools', // [Seite] /leistungen/website/ probleme[2]
      problem: 'Die Technik bleibt an Ihnen hängen', text: 'Updates, Sicherungen und kleine Änderungen kosten Zeit, die im Alltag fehlt.',
      loesung: 'Wir kümmern uns darum', loesungText: 'Hosting in Deutschland, Updates und Sicherungen übernehmen wir. Änderungen schicken Sie uns kurz – wir setzen sie um.' }, // [Seite] /leistungen/website/ fragen + J_MASS.vergleich
  ],
  marke: { problem: 'Das Problem', mit: 'Lösung mit webgold' }, // [Seite] J_PROBLEM_WEG.weg (Jamil #7110)
};

/** 3 Was Sie bekommen */
export const LEISTUNG = {
  titel: 'Alles, was Ihre Website braucht. ==In einem Paket.==', // [NEU]
  unter: 'Wir gestalten, bauen und betreuen Ihre Website – Sie kümmern sich um Ihre Kunden.', // [NEU]; Kennzeile darüber = fester Satz AGENTUR_ABO (Jamil #7120)
  // Kacheln: alle Aussagen aus Paket Profi-Website/Plus (pakete-abo.ts, Jamil #6400), /leistungen/website/ und FAQ_PAKETE; Wortlaut teils [NEU] gekürzt
  kacheln: [
    { icon: 'code', titel: 'Individuelles Design', text: 'Handprogrammierter Code, kein Baukasten. Modern, seriös und passend zu Ihrem Betrieb.' },
    { icon: 'phone', titel: 'Handy, Tablet & PC', text: 'Perfekt auf jedem Gerät – dort, wo Ihre Kunden Sie suchen.' },
    { icon: 'gauge', titel: 'Blitzschnelle Ladezeiten', text: 'Schlanke Seiten, die auch unterwegs schnell laden.' },
    { icon: 'search', titel: 'Gefunden bei Google & KI', text: 'Sauber aufgebaut für Google. Im Paket Plus mit gezielter Suchoptimierung und optimiert für ChatGPT & Co.' },
    { icon: 'shield', titel: 'Hosting, Sicherheit, Updates', text: 'Hosting in Deutschland, Updates und Sicherungen sind im Monatspreis enthalten.' },
    { icon: 'chat', titel: 'Änderungen per Nachricht', text: 'Sprachnachricht, Text oder Screenshot genügt. Ohne Ticketsystem, ohne CMS.' },
    { icon: 'layout', titel: 'Bis zu 15 Seiten', text: 'Wir legen gemeinsam fest, welche Seiten Ihre Kunden wirklich brauchen.' },
    { icon: 'globe', titel: 'Ihre Domain bleibt', text: 'Wir übernehmen Ihre bestehende Domain, in der Regel ohne Ausfall.' },
  ],
  link: { text: 'Mehr zur Website', pfad: '/leistungen/website/' }, // [Seite]
};

/** 4 Änderungen per Nachricht (vorher „Fangen Sie mit Ihrer Website an“, ohne den Web-App-Punkt) */
export const NACHRICHT = {
  titel: 'Kein CMS lernen. ==Eine Nachricht== genügt.', // [NEU] angelehnt an J_LOESUNG „Eine Nachricht genügt.“ + J_PROBLEM „Niemand möchte ein CMS lernen“
  unter: 'Ihre Website bleibt aktuell, ohne dass Sie sich mit Technik beschäftigen müssen.', // [NEU]
  punkte: [
    { titel: 'Agentur-Qualität, ohne den Agenturpreis', text: 'Professionell gestaltet und sauber gebaut – im festen Monatsabo statt mit den hohen Einmalkosten, die klassische Agenturen oft aufrufen.' }, // [Seite] J6Starten (Jamil #7260)
    { titel: 'Änderungen? Eine Nachricht genügt', text: 'Schicken Sie uns Ihren Wunsch per Sprachnachricht, Text oder Screenshot. Wir setzen ihn um – ohne Ticketsystem, ohne Aufwand.' }, // [Seite] J6Starten (Jamil #7261)
    { titel: 'Keine Technik bedienen', text: 'Sagen, schreiben oder zeigen statt CMS lernen.' }, // [Seite] J_ANDERS.vorteile (Jamil #6208)
  ],
  anim: { oben: 'Ihr Wunsch', mitte: 'umgesetzt ✓', unten: 'Ihre Website bleibt aktuell' }, // [NEU] unten (vorher „Ihre Lösung wächst“)
  aria: 'Animation: Sie schicken einen Wunsch per Sprachnachricht, Text oder Screenshot. Er wird umgesetzt, und Ihre Website bleibt aktuell.',
};

/** 5 So läuft es ab */
export const ABLAUF = {
  titel: 'Kein ==Aufwand== vorab. Kein ==Risiko==. Erst sehen, dann entscheiden.', // [Seite] J_ERST.titel (Jamil #6494)
  unter: 'Sie brauchen kein Konzept und gehen kein Risiko ein. Wir lernen Ihren Betrieb kennen und zeigen Ihnen kostenlos einen ersten Entwurf Ihrer neuen Startseite.', // [NEU] Website-Fassung von J_ERST.unter
  stationen: [
    { nr: '01', titel: 'Kostenlose Erstberatung', // [NEU] Titel; Text [Seite] /leistungen/website/ schritte[0] + J_ERST Karte 1 Absatz 2
      texte: ['Im kostenlosen Erstgespräch klären wir, wer Ihre Kunden sind und was sie auf Ihrer Website suchen.',
        'Lieber erst unverbindlich schauen? Schicken Sie uns Ihre Website-Adresse und Kontaktdaten – das reicht für den Start.'] },
    { nr: '02', titel: 'Kostenlose Vorschau schon am nächsten Werktag', // [Seite] J_ERST Karte 2 (Jamil #7231)
      texte: ['Keine trockene Theorie, sondern eine echte Startseite zum Durchklicken. Kostenlos und unverbindlich.'], // [NEU] gekürzt, ohne Software-Prototyp
      // [Seite] Kennzahlen: „Vorschau schon am nächsten Werktag“ (Profi-Website) und „In der Regel 14 Tage, nachdem Ihre Inhalte bei uns sind“ (/leistungen/website/)
      zahlen: [{ wert: '1 Werktag', text: 'bis zur Vorschau Ihrer neuen Startseite' }, { wert: '14 Tage', text: 'in der Regel bis online, nachdem Ihre Inhalte bei uns sind' }] },
    { nr: '03', titel: 'Feinschliff und Start', // [NEU] Titel; Text [Seite] J_ERST Karte 3 + /leistungen/website/ schritte[1]
      texte: ['Gefällt Ihnen die Vorschau, starten wir gemeinsam durch. Anpassungen schicken Sie einfach per Sprachnachricht, Screenshot oder Text. Sie sehen den Entwurf und geben ihn frei.'] },
    { nr: '04', titel: 'Betreut und weiterentwickelt', // [NEU] Titel; Text [Seite] /leistungen/website/ schritte[2] + J_ERST Karte 4
      texte: ['Nach dem Start bleibt Ihre Website nicht stehen. Wir pflegen sie und entwickeln sie mit Ihnen weiter. Eine Sprachnachricht, ein Text oder ein Screenshot genügt.'] },
  ],
  knoepfe: ['Kostenlose Erstberatung', 'Website-Vorschau anfordern'], // [Seite] J_ERST Karte 1 (Jamil #6500, „1a“)
};

/** 6 Beispiele: Daten aus config/startseite.ts REFERENZEN (wie /beispiele/), nur Auswahl hier */
export const BEISPIELE = {
  titel: 'Beispiele aus ==unserer Arbeit==', // [Seite] REFERENZEN.titel (Marker neu)
  namen: ['Bauwelt Handwerk', 'Kerim Tanrikulu', 'Funkelfilm'],
  alle: 'Alle Beispiele ansehen', // [Seite] J_REFERENZEN.alle
};

/** 7 Preise: Karten über PreisKarten.astro, Daten aus pakete-abo.ts; nur die zwei Website-Pakete */
export const PREISE = {
  // [NEU] Satz 2: Website-Fassung von J_PREISE.unter (ohne „flexibel kombinierbar“)
  unter: 'Beide Pakete sind monatlich planbar – und Sie entscheiden erst, nachdem Sie unsere kostenlose Vorschau gesehen haben.',
  laufzeit: LAUFZEIT_HINWEIS, // [Seite] pakete-abo.ts
  details: { text: 'Alle Details und Extras wie Logo oder Visitenkarten', pfad: '/preise/' }, // [NEU] Linktext
};

/** 8 Fragen (vorher „Keine Angst vor dem Umstieg“, ohne Software-Fragen). Antworten aus /leistungen/website/ (fragen) und FAQ_PAKETE. */
export const FRAGEN = {
  titel: 'Ihre Fragen, ==klar beantwortet==', // [NEU]
  unter: 'Was Betriebe uns vor dem Start am häufigsten fragen.', // [NEU]
  schluss: 'Fragen gehören dazu. Antworten auch.', // [Seite] J6Umstieg
};

/** 9 Team */
export const TEAM_B = {
  // Titel/Einleitung/Rollen/Aufgabe Jamil [Seite] config/startseite.ts TEAM; Aufgabe Can [NEU] ohne „Web-App“
  canAufgabe: 'Kümmert sich im Hintergrund um die Technik: Website, Hosting und Sicherheit.',
  kontaktTitel: 'Direkt erreichbar', // [NEU]
};

/** 10 Abschluss mit Formularen (Formular-Logik unverändert) */
export const ABSCHLUSS = {
  titel: 'Bereit für Ihre ==neue Website==?', // [NEU] Website-Fassung von J_START.titel
  gespraech: {
    art: 'Der persönliche Weg', // [NEU] ohne „(Website & Software)“
    badge: 'Empfohlen', // [NEU] vorher „Empfohlen für individuelle Abläufe“
    // [NEU] Website-Fassung von J_START.gespraech.text (ohne Software-Prototyp)
    text: 'Wir lernen Ihren Betrieb in einem lockeren Gespräch kennen, klären, was Ihre Website leisten soll, und bauen Ihnen eine kostenlose Vorschau Ihrer neuen Startseite.',
    themen: ['Neue Website', 'Bestehende Website erneuern', 'Mehr Anfragen über Google'], // [NEU] Auswahl „Worum geht es?“ (vorher Website/Software/Beides)
    knopf: 'Kostenlose Erstberatung', // [Seite] CLAUDE.md Regel 9 (vorher „Kostenloses Gespräch anfragen“)
  },
  schnell: { art: 'Der Schnellstart' }, // [NEU] ohne „(Nur Website)“
  software: { text: 'Mehr als eine Website? Individuelle Software unter Leistungen', pfad: '/leistungen/software/' }, // Jamil 02.12.2026 (Auftrag)
};
