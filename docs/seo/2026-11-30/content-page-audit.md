# Content- und Seiten-Audit: Title, Description, H1, Einleitung, Antwortsatz

- **Status:** completed (Quelländerungen gemacht; gerenderte Prüfung steht aus – kein Build in dieser Lane)
- **Owner:** SEO-Agent Recherche/Inhalt
- **Datum:** 30.11.2026
- **Basis „vorher“:** `dist/` (lokaler Build 30.11.2026, 19:21), indexierbare Seiten (ohne noindex). „Nachher“ = Quelle nach Edit, Länge rechnerisch inkl. „ | webgold“.
- **Regeln:** Title ≤ 60, Description 70–160 (wie `scripts/seo-audit.mjs`); KISS, keine Superlative, Preise netto aus Config, keine Ranking-Zusagen.
- **Query-Zuordnung:** siehe [research-keywords.md](research-keywords.md), Abschnitt 4.
- **Prüfung:** `npm run check` → 0 Fehler (30.11.2026). `seo-audit.mjs` nach dem nächsten Build laufen lassen (Owner: Koordinator/Technik).

## 1. Geänderte Seiten (vorher → nachher)

### / (Startseite) – Owner für „Website-Abo“, unterstützt „Website erstellen lassen“
- Title: unverändert „Website-Abo und Web-App zum festen Monatspreis | webgold“ (56) – Inhaberentscheid (Jamil #6055 Fr. 13, passt zur H1-Logik).
- Description **vorher (133):** „Ihre Website im Abo, auf Wunsch mit Web-App: feste Pakete ab 54,99 € im Monat netto, ohne Einrichtungskosten. Hosting in Deutschland.“
- Description **nachher (≈135):** „Website erstellen lassen im Abo: ab 54,99 € im Monat netto, ohne Einrichtungskosten, 24 Monate Mindestlaufzeit. Auf Wunsch mit Web-App.“ (Betrag und Laufzeit aus `pakete-abo.ts`)
- Begründung: Kopfbegriff in Suchsprache; Mindestlaufzeit direkt beim Preis (Transparenz, deckt Abmahn-Linie). „Hosting in Deutschland“ entfällt im Snippet (steht auf der Seite).
- H1 „Gefunden werden. Einfacher arbeiten.“ unverändert (wörtliche Inhaberfreigabe, Jamil #6982). Antwortsatz: Hero-Preiszeile (Preis, Software-Einrichtung, Laufzeit, Vorschau) – vorhanden.
- Zusätzlich: Service-Beschreibung für strukturierte Daten (`V_SERVICE` in `src/pages/index.astro`) sagte „keine Einrichtungskosten“ für alle drei Pakete – **falsch für Individuelle Software** (Einrichtung ab 1.000 €). Korrigiert: „… (ab 299 € im Monat netto zzgl. einmaliger Einrichtung ab 1.000 € netto), Website-Pakete ohne Einrichtungskosten …“.

### /leistungen/website/ – Owner für „Website erstellen lassen“ / „Homepage erstellen lassen“
- Title/H1 **vorher:** „Ihre Website, fertig betreut“ (38) → **nachher:** „Website erstellen lassen, fertig betreut“ (50 inkl. Suffix). Unterzeile „Agentur-Qualität im Monatsabo“ (fester Wortlaut) bleibt.
- Description **vorher (148):** „Ihre Website mit webgold: bis zu 15 Seiten, …“ → **nachher (≈150):** „Website erstellen lassen mit webgold: bis zu 15 Seiten, für Handy, Tablet und PC. Hosting in Deutschland, Updates und Sicherungen im Monatspreis.“
- Lead (`kurz`) **vorher:** „Eine Website mit bis zu 15 Seiten, für Handy, Tablet und PC, von uns betreut.“ → **nachher:** „Wir erstellen Ihre Homepage mit bis zu 15 Seiten für Handy, Tablet und PC und betreuen sie danach.“ (Synonym „Homepage“, aktiver Antwortsatz; ≤ 100 Zeichen laut Schema)
- Begründung: Vorher kam „erstellen lassen“/„Homepage“ auf keiner Kernseite vor (0 Treffer im Build). Auch Titel-Verwechslung mit „Ihre Website laufend betreut“ (K5) aufgelöst.

### /leistungen/betreuung/
- Title/H1: „Ihre Website laufend betreut“ (38) → „Website-Betreuung und Wartung im Monatspreis“ (54). Description unverändert (151). Query: Website-Betreuung/-Wartung.

### /leistungen/suchmaschinen-optimierung/
- Title/H1: „Mit Ihrer Website bei Google gefunden werden“ (54) → „SEO: mit Ihrer Website bei Google gefunden werden“ (59). Keine Ranking-Zusage.

### /leistungen/google-profil/
- Title/H1: „Bei Google vor Ort gefunden werden“ (44) → „Google-Profil: bei Google vor Ort gefunden werden“ (59).

### /leistungen/auftritt/
- Title/H1: „Ein einheitlicher Auftritt bis zum Brief“ (50) → „Logo & Geschäftspapiere im einheitlichen Stil“ (55). Query: Logo/Geschäftspapiere erstellen lassen.

### /leistungen/bewertungen/
- Title/H1: „Echte Bewertungen sichtbar machen“ (43) → „Kundenbewertungen: echte Stimmen sichtbar machen“ (58). „Echte“ bleibt (Abgrenzung zu gekauften Bewertungen).

### /leistungen/auswertung/
- Title/H1: „Sehen, was Ihre Website bringt“ (40) → „Monatsbericht: sehen, was Ihre Website bringt“ (55).

### /leistungen/software/ – Owner „Individuelle Software entwickeln lassen“
- Title: „Individuelle Software (Web-App) für Ihren Betrieb“ (59) → „Individuelle Software entwickeln lassen (Web-App)“ (59). H1 „Individuelle Software (Web-App)“ unverändert. Description unverändert (149).

### /preise/
- Title unverändert „Preise: Website-Abo ab 54,99 € im Monat | webgold“ (49).
- Description **vorher (143):** „Profi-Website 54,99 €, Website + Google & KI 119,99 € im Monat netto, ohne Einrichtungskosten. Individuelle Software ab 299 € plus Einrichtung.“
- **nachher (≈156):** „Profi-Website 54,99 €, Website + Google & KI 119,99 € im Monat netto, ohne Einrichtung, 24 Monate Laufzeit. Individuelle Software ab 299 € plus Einrichtung.“ (aus Config)
- H1 „Feste Preise. Ruhig planen.“ + Lead „Websites ab 54,99 € im Monat netto, ohne Einrichtungsgebühr.“ = Antwortsatz vorhanden.

### /fragen/
- Title **vorher:** „Häufige Fragen | webgold“ (24, generisch) → **nachher:** „Fragen zum Website-Abo: Kosten, Laufzeit, Ablauf | webgold“ (58). H1/Brotkrumen bleiben „Häufige Fragen“ (`FRAGEN_TITEL`).
- Description **vorher (115)** → **nachher (147):** „Antworten zum Website-Abo bei webgold: was es kostet, was enthalten ist, wie lange der Vertrag läuft, wie der Ablauf ist und wem die Domain gehört.“
- Inhalt: vier neue Fragen (siehe [aeo-geo-provisional.md](aeo-geo-provisional.md)).

### /beispiele/
- Title: „Beispiele aus unserer Arbeit“ (38) → „Website-Beispiele aus unserer Arbeit“ (46).
- Description **vorher (134):** „Echte Projekte von webgold: Websites für Unternehmen aus Norderstedt und Hamburg, mit Ausgangslage, Umsetzung und gemessenem Ergebnis.“ → **nachher (155):** „Projekte von webgold für Betriebe aus Norderstedt und Hamburg: Ausgangslage, Umsetzung und Messwerte. Was noch nicht online ist, ist als Vorschau markiert.“
- Begründung: Vier der fünf Projekte sind „Vorschau“ (`startseite.ts`), die Seite kennzeichnet das selbst; das Snippet soll nichts Stärkeres versprechen. „Messwerte“ = Lighthouse-Werte mit Datum.

### /ratgeber/website-mieten-oder-kaufen/
- Title/Description unverändert. Inhalt: Tabelle „fester Monatspreis, alles inklusive“ → „fester Monatspreis, Hosting, Wartung und Änderungen im fairen Rahmen inklusive“ (Extras wie Logo kosten extra – „alles“ war zu weit). Punkt „Eigentum“ beantwortet jetzt für webgold: Domain auf den Kundennamen, Inhalte gehören dem Kunden, Code bleibt bei Waybuild, Übernahme gegen Vergütung (AGB § 10).
- **Offen (an Abmahnprüfung B / Inhaber):** Tabellenzeile „fester Betrag, voll absetzbar“ ist eine Steueraussage → besser streichen oder „als Betriebsausgabe, Details mit Ihrem Steuerberater“.

## 2. Geprüft, ohne Änderung (Begründung)

| Seite | Title (Länge) | Befund |
|---|---|---|
| /leistungen/ | Leistungen: von Website bis Betreuung (47) | Hub, passt |
| /branchen/ + 10 Branchenseiten | „Website für [Branche] im Abo“ (39–58) | query-nah, eindeutig, Preisfrage je Branche vorhanden; Descriptions nennen „Fester Monatspreis“ ohne Laufzeit → Abmahnprüfung B entscheidet |
| /ratgeber/was-kostet-eine-website/ | Was kostet eine Website 2026? (39) | gute Kurzantwort; **Refresh 01.01.2027** (Jahr im Title) |
| /ratgeber/* (übrige 4) | 44–54 | passen |
| /blog/ + 2 Beiträge | 43–58 | passen |
| /ueber-uns/ | Über uns: wer hinter webgold steht (34) | passt; Ort/Betreiber nur im Footer sichtbar (siehe GEO-Dokument) |
| /warum-wir/ | Warum webgold? Keine klassische Webagentur (42) | passt |
| /kontakt/ | Kontakt & kostenlose Erstberatung (43) | passt |
| /so-kann-es-laufen/, /wissen/ | 41/43 | passen |
| /leistungen/anfragen, ablaeufe, inhalte, nachfassen, terminbuchung | 31–49 | geringe Suchnachfrage erwartet (unbelegt); Dateien teils parallel von Abmahnprüfung B bearbeitet → nicht angefasst |
| /en/* (index, services, pricing, industries, about, contact) | 35–59 | passen; EN-Pricing-Description ohne Mindestlaufzeit (Länge würde 160 überschreiten) → optional Inhaber |

## 3. Hinweise an andere Lanes

- **Technik/Schema:** `src/content.config.ts` erlaubt `title` bis 52 Zeichen, mit „ | webgold“ (10) wären es 62 > 60 → `max(50)` empfohlen; Kommentare dort nennen noch „| Waybuild“.
- **Inhaber:** alte Adressen `/website-fuer/*` leiten auf /leistungen/ statt auf die passenden /branchen/-Seiten (Vorschlag in research-keywords.md, K6).

## 4. Verifikation (offen)

Nach dem nächsten Build: `node scripts/seo-audit.mjs` (Title/Description-Längen, 1 × H1), gerenderte Sichtprüfung der neuen Leistungs-H1 (Umbruch am Handy, 360 px), Kachel-Texte auf /leistungen/ (nutzen `menuTitel`, nicht `title`).
