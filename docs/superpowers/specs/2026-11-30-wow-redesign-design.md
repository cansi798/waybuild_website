# WOW-Überarbeitung webgold (30.11.2026)

Auftrag (Can): „Mach daraus eine WOW-Seite, besonders im Hero der Landingpage und auf jeder Seite. Total emotional, AIDA und
Customer Journey. Motion, Animationen, Grafiken mit WOW-Effekt – man soll total beeindruckt sein, wenn man auf die Website geht.“
Außerdem: Fotos von Can und Jamil weg (erledigt per Schalter).

## Wer, wofür
- Besucher: Inhaber kleiner Betriebe und Gründer (Handwerk, Dienstleister, Praxen), oft am Handy, abends.
- Gefühl heute: „Meine Website ist peinlich / ich werde nicht gefunden / abends sitze ich noch an Angeboten und Zetteln.“
- Gefühl nach webgold: Stolz und Erleichterung. „Kunden finden mich. Anfragen kommen sortiert rein. Ich habe Feierabend.“
- Hauptaufgabe der Seite: kostenlose Vorschau bzw. Erstberatung anfragen (Formular, WhatsApp, Anruf).

## Leitidee: „Der goldene Moment“
Der Moment, in dem ein Kunde Sie findet und die Anfrage bei Ihnen landet – während Sie Feierabend haben.
Website (gefunden werden) + Software (einfacher arbeiten) sind EIN System. Das zeigen wir, statt es zu behaupten.

## Farben (Marke bleibt)
- Anthrazit `#111827` – Bühne (Hero und Seitenköpfe werden dunkel = der WOW-Kontrast zum hellen Rest)
- Gold `#EFBF04` – Licht, Marker, Knöpfe (Schrift darauf immer #111827)
- Hellgold `#FFDE21` – nur feine Verläufe und Glanz
- Creme `#FFFEFB` – Schrift auf der Bühne, Flächen im Inhalt
- Schiefer `#475569` – Nebentext hell; auf dunkel `#CBD5E1`
- Goldhauch `#FBF3D5` – zarte Flächen

## Schrift
Plus Jakarta Sans bleibt (eine Familie). Die Headline ist das Bild: sehr groß, eng gesetzt (−0,035em), Gewicht 800,
goldener Marker zieht sich unter die Schlüsselwörter. Schriftgrößen nur über die vorhandenen Variablen (`--fs-display`, `--fs-h2` …).

## Startseite (AIDA)
1. **Attention – Hero als dunkle Bühne** (das eine Ding, an das man sich erinnert):
   Headline (Jamils Wortlaut bleibt), Subline, Knöpfe, Schnellstart-Feld. Darunter steigt eine **Bühne** auf: ein Browserfenster
   „Ihre neue Website“ (reines CSS/SVG, neutraler Musterbetrieb, keine echten Kunden), leicht in 3D geneigt, richtet sich beim
   Scrollen auf (scroll-getrieben, nur wo unterstützt). Aus dem Fenster schweben nacheinander Benachrichtigungen heraus, die die
   Verbindung Website → Software erzählen: z. B. „Neue Anfrage über Ihre Website“ → „Termin bestätigt“ → „Angebot als Entwurf
   bereit“. Goldenes Licht/Glühen hinter dem Fenster. Eine orchestrierte Ladesequenz, danach Ruhe.
   Kennzeichnung „Beispielhafte Darstellung“ (UWG). Schalter in `start-6176.ts`, alter Hero bleibt per Schalter abrufbar.
2. **Interest – Problem → Lösung**: Gefühlssprache („Es ist 21 Uhr und Sie schreiben noch Angebote.“), kurz.
3. **Desire – Website + Web-App, echtes Ergebnis, Erst sehen, Preise**: weniger Text, starke Grafik, ein Moment pro Abschnitt.
4. **Action – Abschluss**: dunkle Bühne wie der Hero (Klammer Anfang ↔ Ende), Formular + WhatsApp + Anruf.
- **Goldener Faden**: eine feine goldene Linie, die sich beim Scrollen durch die Startseite zieht (Customer Journey als Bild),
  scroll-getrieben, nur Desktop, sonst unsichtbar.

## Unterseiten
- Seitenkopf (`PageHeader.astro`) wird eine kleine dunkle Bühne wie der neue Hero (Jamils Regel #6521: „Unterseiten im Stil der
  Hauptseite“): Gold-Licht, Marker-Zug, sanftes Einblenden.
- Jede Seite endet mit einem **nächsten Schritt** (Customer Journey): gemeinsame Komponente, dunkel, ein emotionaler Satz +
  Knopf „Kostenlose Vorschau anfragen“ + WhatsApp. Seitenbezogener Satz per Prop.

## Regeln (für alle)
- Recht: keine Garantien, keine Superlative („beste“, „Nr. 1“), Zeiten mit „in der Regel“, keine erfundenen Kundenstimmen,
  Zahlen und Preise nur aus `src/config/pakete-abo.ts`, Darstellungen als Beispiel kennzeichnen. B2B: Preise netto.
- Motion: nur transform/opacity/filter/clip-path/background-position, `prefers-reduced-motion` = ruhiger Endzustand,
  ohne JS volle Funktion, kein Layout-Shift. Keine Bibliotheken nötig (Astro, reines CSS, kleines Inline-JS erlaubt).
- Mobil zuerst: 360 px ohne waagrechtes Scrollen, Tastaturfokus sichtbar, Kontrast mind. 4,5 : 1.
- Konvention: Abschnitte/Varianten per Schalter ausblenden statt löschen, alter Wortlaut als Kommentar („vorher: …“).
- Wenig Text (KISS). Jedes Wort hat eine Aufgabe.

## NEU (Can, 30.11.2026, ersetzt „dunkle Bühne“): „Websites, die veredelt werden“
„Farblich heller, passend zum webgold-Logo, edel – eben wie Gold.“ Keine dunklen Bühnen mehr (Hero, Seitenköpfe, Abschlüsse).
Die dunklen Varianten bleiben per Schalter erhalten.

Farben (hell und edel):
- Elfenbein `#FFFEFB` – Grund
- Champagner `#FBF6E6`, Champagner tief `#F4E9C8` – Flächen, Bühnen, weiche Verläufe
- Logo-Gold `#D4AF37` (Gold im Logo) und Markengold `#EFBF04` – Linien, Marker, Knöpfe
- Glanz `#FFE9A0` – Lichtkanten, Schimmer
- Gold für Schrift auf hell `#8A6A00` (Kontrast ≥ 4,5 : 1), sonst Schrift Anthrazit `#111827`
- Metallgold-Verlauf (für Marker, Haarlinien, Rahmen, Siegel, Knopfkanten):
  `linear-gradient(135deg, #B8901C 0%, #EFBF04 32%, #FFE9A0 50%, #D4AF37 68%, #9E7A12 100%)`

Gestaltung „veredelt“:
- Hell, ruhig, viel Luft. Gold wie Blattgold: feine Haarlinien, Folien-Glanz, der langsam über Kanten wandert, goldene Siegel/Punkte.
- Schatten warm und weich (z. B. `0 30px 60px -30px rgb(140 109 18 / 28%)`), nie grau.
- Bühnen (Hero, Seitenkopf, Abschluss) = Champagner-Verlauf mit goldenem Licht oben rechts, feinem Linienraster in Gold (sehr zart).
- Knöpfe: Markengold mit Metall-Lichtkante; Schrift darauf Anthrazit.
- Motion: „Veredelung“ – Dinge werden beim Erscheinen mit einer Goldkante/einem Glanz „vergoldet“ (Glanz wischt einmal darüber).

## Vertrauen: Nachtblau (Can, 30.11.2026: „Übergänge vom Hero mehr WOW, noch etwas andere passende Farbelemente – Vertrauen, Professionalität, Qualität“)
Zweite Markenfarbe neben Gold. Bedeutung: **Gold = Website, Qualität, Veredelung · Nachtblau = Software, Verlässlichkeit, Professionalität.**
Sparsam, keine dunklen Flächen. Tokens in `src/styles/marke-farben.css` (global über BaseLayout):
- Nachtblau `#1B2B4B` (`--nachtblau`) – Text, Icons, Linien · Nachtblau weich `#3A4D73` (`--nachtblau-weich`) – Nebenakzente
- Rauchblau `#EEF2F8` / `#E3EAF4` (`--rauchblau`, `--rauchblau-tief`) – Flächen · Blau-Haarlinie `rgb(27 43 75 / 14%)` (`--blau-linie`)
- Akzentlinie Software `--akzent-blau-gold` (Nachtblau → Gold)

Einsatz: Kennzeilen bleiben Gold `#8A6A00`, H2 Anthrazit, Marker Metallgold. Icons in Plaketten Nachtblau (Plakette Champagner mit
Goldrand), Zahlen/Schrittnummern und Häkchen in „Enthalten“-Listen Nachtblau mit kleinem Goldakzent, Vertrauens-Signale Nachtblau.
Software/Web-App-Bereiche (Web-App-Karte, „+ Web-App“-Baustein, /leistungen/software/, Software-Paketkarten DE/EN): Rauchblau-Verlauf
statt Champagner, Akzentlinie Nachtblau → Gold. Kontrast Nachtblau auf Elfenbein/Rauchblau ≈ 12–13 : 1.

Übergänge – eine Formensprache überall:
- **Goldene Schwelle** (Hero → erster Abschnitt, Startseite DE + /en/, `J6Schwelle.astro` + `styles/schwelle.css`): Der Hero endet mit
  einer geschwungenen Elfenbein-Kante, darauf zeichnet sich beim Scrollen eine Metallgold-Haarlinie mit Nachtblau-Begleitlinie aus der
  Mitte (stroke-dashoffset), in der Mitte ein Siegel (Gold-Rosette, Nachtblau-Kern) mit einmaligem Glanz; darunter die Vertrauensleiste
  (Hosting in Deutschland · Datenschutz von Anfang an mitgedacht · Fester Ansprechpartner · Rund um die Uhr erreichbar / Antwort in der
  Regel am nächsten Werktag). Die Bühne hebt sich beim Herausscrollen leicht, die Glaskarten gleiten versetzt Richtung Schwelle und
  dematerialisieren (hero-buehne.css). Scroll-getrieben, sonst einmal per IntersectionObserver; reduzierte Bewegung/ohne JS = Endzustand.
- **Alle weiteren Grenzen** (Startseite Block „C“, Unterseiten seite-rhythmus.css, EN en.css, Seitenkopf-Unterkante, Abschluss, „Nächster
  Schritt“): dieselbe geschwungene Linie + Siegel, ruhiger (`--grenze-bild`), öffnet sich beim Hereinscrollen aus der Mitte.
- Benachrichtigungskarten der Bühne als helles, goldgetöntes Glas (backdrop-filter, Rückfall deckend Elfenbein), erscheinen „materialisiert“.
