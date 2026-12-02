// Designrichtung C: Texte, die auf der Startseite nur inline in den Komponenten stehen (keine Config-Quelle vorhanden).
// WÖRTLICH übernommen aus src/components/start6176/J6Leistungen.astro (Jamil #7250/#7251), J6Kombi.astro (Jamil #7255/#7256/#7258)
// und J6Starten.astro (Jamil #7260/#7261). Ändert Jamil dort etwas, hier gleich mitziehen. Alle übrigen Texte kommen direkt aus
// src/config/start-6176.ts, Preise aus src/config/pakete-abo.ts.

export const DC_LEISTUNGEN = {
  titel: 'Website und Web-App – beides aus einer Hand',
  lead: 'Die Website bringt Anfragen. Die Web-App verarbeitet sie. So wird aus dem ersten Klick ein reibungsloser Ablauf – perfekt aufeinander abgestimmt.',
  intTitel: 'Anbindung an Ihre bestehenden Systeme',
  karten: [
    {
      id: 'website',
      marke: 'Website',
      einzeiler: 'Ihr professioneller Auftritt im Netz.',
      wasEsIst: 'Ihr erster Eindruck und Ihre digitale Visitenkarte – damit Kunden Sie finden und aus Besuchern Anfragen werden.',
      vorteile: [
        'Gefunden werden – bei Google und auf dem Handy',
        'Anfragen kommen geordnet bei Ihnen an, statt im Postfach unterzugehen',
        'Hosting, Updates und Sicherungen übernehmen wir',
        'Wird betreut und laufend weiterentwickelt',
      ],
      integrationen: [] as string[],
      link: { text: 'Mehr zur Website', pfad: '/leistungen/website/' },
    },
    {
      id: 'webapp',
      marke: 'Web-App',
      einzeiler: 'Individuelle Software, die im Browser läuft.',
      wasEsIst: 'Eine Web-App ist Ihre eigene Software im Browser – ohne Installation, auf PC, Tablet und Handy. Genau die Funktionen, die Ihr Betrieb braucht: von der Kundenverwaltung bis zur Terminbuchung.',
      vorteile: [
        'Genau Ihre Abläufe – keine überladenen Standard-Programme',
        'Alles an einem Ort, statt verstreut in vielen Tools',
        'Ihr Team arbeitet sofort los, ganz ohne Installation',
        'Anbindung an Ihre bestehenden Systeme',
        'Auf Wunsch mit KI-Anbindung – z. B. um Anfragen vorzusortieren',
      ],
      integrationen: ['DATEV', 'Lexware', 'sevDesk', 'u.v.m.'],
      link: { text: 'Mehr zur Web-App', pfad: '/leistungen/software/' },
    },
  ],
} as const;

export const DC_KOMBI = {
  titel: 'Website und Web-App – perfekt aufeinander abgestimmt',
  lead: 'Zusammen werden sie zu einem System: Die Website gewinnt die Anfrage, die Web-App macht etwas daraus. Kein Bruch, kein verlorener Kontakt.',
  anim: 'Animation: Auf der Website schickt jemand eine Anfrage ab. Sie fließt direkt in die Web-App und erscheint dort als neue, sofort nutzbare Karte. Website und Web-App sind aufeinander abgestimmt.',
  punkte: [
    { titel: 'Warum neu, wenn die alte läuft?', text: 'Eine ältere Website ist oft nur eine digitale Visitenkarte: Sie zeigt Ihre Nummer, aber Anfragen landen als unvollständige E-Mails im Postfach. Eine neue Website wird zum Eingang in Ihr System – jede Anfrage kommt sofort nutzbar bei Ihnen an.' },
    { titel: 'Wie greift beides ineinander?', text: 'Die Website gewinnt den Kontakt, die Web-App verarbeitet ihn: zuweisen, Aufgaben daraus machen, Termine und Status – alles an einem Ort, ohne dass etwas zwischen Postfach und Zettel verloren geht.' },
    { titel: 'Schritt für Schritt wachsen', text: 'Sie müssen nicht alles auf einmal. Starten Sie mit der Website – und erweitern Sie später Stück für Stück zur Web-App, genau dann, wenn Ihr Betrieb es braucht.' },
  ],
} as const;

export const DC_STARTEN = {
  titel: 'Fangen Sie mit Ihrer Website an',
  lead: 'Agentur-Qualität im Monatsabo – und wenn Sie mehr brauchen, wächst alles mit Ihnen mit.',
  anim: 'Animation: Sie schicken einen Wunsch per Sprachnachricht, Text oder Screenshot. Er wird umgesetzt, und Ihre Lösung wächst Schritt für Schritt.',
  punkte: [
    { titel: 'Agentur-Qualität, ohne den Agenturpreis', text: 'Professionell gestaltet und sauber gebaut – im festen Monatsabo statt mit den hohen Einmalkosten, die klassische Agenturen oft aufrufen.' },
    { titel: 'Wächst mit Ihrem Unternehmen', text: 'Starten Sie mit der Website. Später erweitern Sie Stück für Stück zur Web-App – genau dann, wenn Ihr Betrieb es braucht.' },
    { titel: 'Änderungen? Eine Nachricht genügt', text: 'Schicken Sie uns Ihren Wunsch per Sprachnachricht, Text oder Screenshot. Wir setzen ihn um – ohne Ticketsystem, ohne Aufwand.' },
  ],
  link: { text: 'Mehr zur Website', pfad: '/leistungen/website/' },
} as const;
