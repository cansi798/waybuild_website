# Keyword-Umsetzung 05.12.2026

- **Auftrag (Can, 05.12.2026):** „Keyword optimieren, dass wir komplett gefunden werden, so wie jemand mit und ohne KI sucht“, „für alle Branchen für Klein- und Mittelunternehmen“, „wenn Wettbewerber gesucht werden, dass wir auftauchen“.
- **Grundlage:** [research-keywords.md (30.11.2026)](../2026-11-30/research-keywords.md), Lücken G1, G2, G6 und Synonym-Lücken. Begriffsmessung der Kernseiten am 05.12.2026 (dist/): Startseite ohne „Website erstellen lassen“, „Homepage“, „mieten“; Website-Seite ohne „Homepage“, „Firmenwebsite“, „kleine Unternehmen“, „Was kostet“.
- **Suchvolumen:** weiterhin nicht verfügbar (kein Keyword-Planer). Search Console seit 05.12.2026 mit Sitemap; nach 28 Tagen Abfragen × Seite auswerten.

## Änderungen

| Fläche | Änderung | Datei |
|---|---|---|
| /leistungen/website/ | Description „Website oder Homepage erstellen lassen für kleine und mittlere Unternehmen …“; Lead mit „Homepage oder Firmenwebsite“; FAQ (auch FAQPage-JSON-LD) jetzt „Was kostet es, eine Website erstellen zu lassen?“ und „Kann ich meine Website mieten statt kaufen?“ | src/content/leistungen/website.md |
| Leistungsseiten | Platzhalter `{preis}` / `{laufzeit}` in Fragen, Werte aus pakete-abo.ts | src/components/leistungen/LeistungSeite.astro |
| Startseite | Preisabschnitt: „Website mieten statt kaufen: Wir erstellen Ihre Firmenwebsite ohne Einrichtungsgebühr …“ (G1) | src/config/start-6176.ts (J_PREISE.unter) |
| Branchen-Titel | Handwerk, Gastronomie, Makler, Kfz, Pflege: „Website für … erstellen lassen“ | src/config/branchen.ts |
| /branchen/ | Title „Website für kleine Unternehmen, nach Branche“, Description mit „Website erstellen lassen für kleine und mittlere Unternehmen“ | src/config/branchen.ts |
| Neue Branchen | /branchen/reinigung/, /branchen/architektur-ingenieure/, /branchen/einzelhandel/, /branchen/beratung-dienstleister/ (je eigene Probleme, Fragen, Web-App-Gedanke; Preisfrage automatisch) + EN-Liste | src/config/branchen.ts, src/config/i18n/en.ts |
| Neuer Ratgeber | /ratgeber/baukasten-agentur-oder-website-abo/ – Vergleich der drei Wege (G2, Vergleichssuchen) | src/content/ratgeber/baukasten-agentur-oder-website-abo.md |

## Wettbewerber-Suchen

- Fremde Marken nur beschreibend als Beispiele einer Kategorie (Ratgeber: „zum Beispiel Wix, Jimdo“), keine Preise oder Wertungen über einzelne Anbieter (UWG § 6, MarkenG § 23).
- Keine Wettbewerber-Namen in Titles, Descriptions oder versteckt im Text (Markenrecht, Spam-Richtlinien).
- Planbarer Weg für Marken-Suchen konkreter Wettbewerber: Google Ads mit Wettbewerber-Begriffen als Keywords (in DE zulässig), fremde Marke **nicht** im Anzeigentext.

## Prüfung (lokal)

- `npm run check`: 0 Fehler, 0 Warnungen · `npm run build` (SITE=https://webgold.io, BASE=/, PowerShell): ok · `npm run seo`: keine Probleme in 82 Seiten.
- Sitemap 55 URLs inkl. neue Seiten; Markdown-Spiegel (index.md, themen/branchen.md, sitemap.md) enthalten die neuen Seiten; FAQ-JSON-LD ohne offene Platzhalter.

## Offen

- Release: GitHub-Push (403, Anmeldung nötig) → FTPS-Deploy über Actions; danach IndexNow für die 5 neuen URLs + Search Console „Indexierung beantragen“.
- Rechtlich prüfen lassen wie die übrigen Texte (Anwalt, Punkt 5 der Erinnerungsliste).
- Rollback: Commit zurücknehmen (`git revert`), keine Weiterleitungen nötig, da nur neue URLs hinzukamen.

## Nachtrag (gleicher Tag, mehrere Agenten)

- **Rechtsprüfung** der neuen Texte (UWG/MarkenG/Berufsrecht/Faktenbindung an pakete-abo.ts und AGB): 9 Funde, alle behoben – u. a. Online-Terminbuchung bei Beratern nur als Zusatz (nicht im Paket), Online-Shop „bieten wir nicht an“ (NICHT_ANGEBOTEN), Google-Profilpflege nur im Paket Plus, Kammer-/Makler-Pflichtangaben ohne Rechtsberatung, Ratgeber-Vergleich sachlich (UWG § 6), Verlängerung um 12 Monate bei der Preisfrage.
- **Neuer Ratgeber** /ratgeber/website-wartung-kosten/ (G3), Marktpreise mit Quellen (Dr. Web 2026, Hostinger 2026), webgold-Aussagen nur aus betreuung.md, site.ts, pakete-abo.ts, AGB.
- **K6:** /website-fuer/* leiten jetzt auf die passende /branchen/<slug>/ (vorher /leistungen/). Datei: src/pages/website-fuer/[...pfad].astro.
- **G7:** /beispiele/ verlinkt Bauwelt → /branchen/handwerk/, Destar → /branchen/kfz-werkstaetten/ (REFERENZEN[].brancheSlug in src/config/startseite.ts).
- Prüfung: check 0/0, Build ok (PowerShell), SEO-Check keine Probleme in 83 Seiten.
