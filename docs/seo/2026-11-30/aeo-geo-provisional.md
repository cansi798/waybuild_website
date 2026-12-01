# AEO-Antwortreife und GEO-Entitätskonsistenz (provisional)

- **Status:** provisional – **kein Research Pack** (`research-pack.json`) mit echten Beobachtungen von KI-Suchmaschinen (ChatGPT, Perplexity, Google KI-Übersichten, Copilot). Es wurden **keine Engine-Antworten, Zitate oder Erwähnungen beobachtet oder erfunden**. Alles unten ist eine Prüfung der eigenen Inhalte (Antwort vorhanden? kurz? belegt? widerspruchsfrei?), keine Aussage darüber, ob eine Engine webgold zitiert.
- **Owner:** SEO-Agent Recherche/Inhalt
- **Datum:** 30.11.2026
- **Quellen:** `src/config/site.ts`, `src/config/pakete-abo.ts`, `src/config/fragen.ts`, `src/config/start-ablauf.ts`, `src/pages/agb.astro` (§ 10), `src/pages/impressum.astro`, `src/layouts/BaseLayout.astro` (JSON-LD, nur gelesen), `src/pages/llms.txt.ts` (nur gelesen), `dist/llms.txt` (Build 30.11.2026 19:21)
- **Weiter:** formale Prüfung erst nach `ai-search-research` (Research Pack) → `seo-aeo`/`seo-geo` Validator; Monitoring über `ai-visibility-monitor`.

## 1. AEO: Kernfragen → Antwortstelle

| Frage (Nutzersprache) | Kanonische Antwort | Status vorher | Nachher / Beleg |
|---|---|---|---|
| Was kostet eine Website bei webgold? / Was kostet das Website-Abo? | /fragen/ „Was kostet eine Website bei webgold?“, /preise/ (Lead + Karten), Branchen-Preisfrage | vollständig, aus Config | unverändert; Snippet /preise/ jetzt mit Laufzeit |
| Was ist enthalten? | /fragen/ „Was ist im Website-Abo enthalten?“, /preise/ Vergleich + „Nicht enthalten“ | vollständig | unverändert |
| Wie lange läuft der Vertrag? Kündigung? | /fragen/ „Wie lange läuft der Vertrag?“ (`LAUFZEIT_SATZ`), „Was passiert nach 24 Monaten?“ | vollständig (AGB § 9) | unverändert |
| **Für wen ist das Angebot?** | — | **fehlte** als direkte Antwort (nur verstreut: Hero-Hinweis, Branchen-Übersicht, Preis-Hinweis) | **neu** /fragen/ „Für wen ist das Angebot von webgold?“: kleine Unternehmen, Selbstständige, Mittelstand, alle Branchen, DE/AT/CH, nur § 14 BGB. Belege: `J_HERO.hinweis`, `BRANCHEN_SEITE.fehltText`, `PREIS_HINWEIS` |
| **Wie läuft es ab?** | Startseite/Preise „In fünf Schritten“ (Grafik), /ueber-uns/ acht Schritte | keine kurze Textantwort in den FAQ | **neu** /fragen/ „Wie läuft die Zusammenarbeit ab?“ – erzeugt aus `START_ABLAUF_KURZ` (fünf Schritte mit Zeitangaben) + „in der Regel 14 Tage nach Inhalten online“ (vorhandene FAQ) |
| **Gehört mir die Domain?** | — | **fehlte**; `site.ts` hatte noch den Vermerk „Eigentum bewusst weggelassen“ (vor AGB-Neufassung) | **neu** /fragen/ „Gehört mir die Domain?“ – wörtlich nah an **AGB § 10** (Domain auf Kundennamen, Freigabe + Auth-Code bei Vertragsende, Inhalte gehören dem Kunden, Code-Rechte bei Waybuild, Übernahme gegen Vergütung). Auch im Ratgeber „mieten oder kaufen“ ergänzt. |
| **Unterschied Abo vs. Kauf?** | Ratgeber „Website mieten oder kaufen?“ | nur im Ratgeber | **neu** /fragen/ „Was ist der Unterschied zwischen Website-Abo und Website-Kauf?“ (aus `OFFER`, Laufzeit, Einrichtung) + Verweis auf Ratgeber |
| Kann ich meine Domain mitnehmen? | /fragen/ + /preise/ | vollständig | unverändert |
| Wie schnell online? | /fragen/ | vollständig („in der Regel 14 Tage nach Inhalten“) | unverändert |
| Preise netto? B2B? | /fragen/ „Sind die Preise netto?“ | vollständig | **offene Frage** USt für AT/CH (siehe GEO 2.6) |

Die neuen Antworten fließen automatisch in die FAQPage-Daten von /fragen/ und in `llms.txt` („Häufige Fragen“ = `faqs` aus `site.ts`), weil beide aus derselben Quelle erzeugt werden.

**Abgelehnte Ideen (declined):** FAQ-Schema auf allen Seiten verteilen; „Antwort in X Wörtern“-Formeln; Fragen mit erfundenen Zahlen („Kunden sparen 40 %“); Aussagen zu KI-Platzierung („werden Sie von ChatGPT empfohlen“).

## 2. GEO: Entitätskonsistenz

**Soll-Entität:** Name „webgold“ (klein), Betreiber „Waybuild UG (haftungsbeschränkt)“, Kuno-Liesenberg-Kehre 32a, 22844 Norderstedt (Schleswig-Holstein, bei Hamburg), Amtsgericht Kiel HRB 29883 KI, GF Can Siebert, service@webgold.io, 0151 56156578, gegründet 2026, Angebot Website-Abo + Individuelle Software, DE/AT/CH, nur B2B. Quelle: `company` in `src/config/site.ts`.

| # | Fläche | Befund | Schwere | Owner / Aktion |
|---|---|---|---|---|
| 2.1 | Impressum, Footer, llms.txt, JSON-LD Organization | Name/Betreiber/Adresse alle aus `company` → **konsistent**. Footer jeder Seite: „webgold ist ein Angebot der Waybuild UG (haftungsbeschränkt)“. | ok | — |
| 2.2 | JSON-LD `contactPoint.hoursAvailable` (BaseLayout) | **Mo–Fr 09:00–17:00** – widerspricht der gültigen Linie „Rund um die Uhr erreichbar – Antwort in der Regel am nächsten Werktag, keine Uhrzeiten“ (`HOURS`, Kommentar in `site.ts`). | important | **inzwischen behoben** durch Technik/Schema-Agent (BaseLayout ohne `hoursAvailable`, geprüft 30.11.2026, siehe schema.md) |
| 2.3 | JSON-LD `contactPoint.availableLanguage: 'German'` | Es gibt englische Seiten und englischen Kontakt → unvollständig | minor | **inzwischen behoben** durch Technik/Schema-Agent (`['German', 'English']`) |
| 2.4 | Service-Beschreibung Startseite (`V_SERVICE` → JSON-LD Service) | sagte „keine Einrichtungskosten“ für alle drei Pakete inkl. Software (Einrichtung ab 1.000 €) – **Widerspruch zu Preisseite/AGB** | important | **behoben** in `src/pages/index.astro` (Text); Technik-Agent bitte Ausgabe prüfen |
| 2.5 | `dist/llms.txt` (alter Build) | Startseiten-Zeile „Individuelle Software ab 299 € netto / Monat“ ohne Einrichtung; Quelle (`J_HERO.preiszeile`) nennt inzwischen „zzgl. Einrichtung ab 1.000 €“ + 24 Monate | ok nach Rebuild | Markdown-Agent: nach Build prüfen |
| 2.6 | FAQ „Was kostet …?“ / „Sind die Preise netto?“ sowie JSON-LD Offer-Beschreibungen in `src/lib/schema.ts` („netto zzgl. 19 % MwSt.“) | „inkl. 19 % deutscher USt.“ bzw. „zzgl. 19 %“ – für Kunden in AT/CH (B2B, Leistungsort beim Empfänger) vermutlich nicht zutreffend; zudem keine USt-IdNr. vorhanden (`vatId: ''`) | important (offen) | **Inhaber + Steuerberater**; nicht durch SEO zu entscheiden |
| 2.7 | DE-Seite /ueber-uns/ | Ort und Betreiber nicht im Hauptinhalt (nur Footer; Gründungstext ist Entwurf, nur Vorschau). EN-About nennt den Ort. | minor | Inhaber: einen belegten Satz „webgold ist eine Marke der Waybuild UG (haftungsbeschränkt) aus Norderstedt, gegründet 2026“ freigeben |
| 2.8 | `company.sameAs` leer | keine verknüpften Profile (Google-Unternehmensprofil, LinkedIn) → schwächere Entitätsverknüpfung | important (GEO) | Inhaber: Profile anlegen/eintragen |
| 2.9 | `site.ts` Kommentar „Keine Eigentumsaussagen zu Website/Code/Domain (Mietmodell offen)“ | veraltet seit AGB § 10 (30.11.2026) | minor | Inhaber/Abmahnprüfung B: Kommentar aktualisieren |
| 2.10 | Impressum „‚webgold‘ ist eine Marke der …“ | „Marke“ kann als eingetragene Marke verstanden werden; Eintragung nicht belegt | minor (Abmahn) | Abmahnprüfung B prüfen („Name“/„Angebot“ statt „Marke“, falls nicht eingetragen) |
| 2.11 | llms.txt „Neue Website-Startseite: bereits am nächsten Werktag; Software-Prototyp 3 Werktage später“ | starke Zeitzusagen aus `J_ERST`; mit „in der Regel“-Linie abgleichen | minor (Abmahn) | Abmahnprüfung B |

## 3. Inhaltsvorschläge für llms.txt (nur Vorschlag – Datei gehört der Lane „Markdown-Wissensfläche“)

1. Kopfsatz um Region und Bundesland ergänzen: „webgold (Waybuild UG (haftungsbeschränkt), Norderstedt, Schleswig-Holstein) … für Unternehmen in Deutschland, Österreich und der Schweiz“.
2. Abschnitt „Antworten in einem Satz“ mit Links:
   - Website erstellen lassen → /leistungen/website/
   - Website-Abo / Website mieten → /
   - Preise → /preise/ (Profi-Website 54,99 €, Website + Google & KI 119,99 €, netto/Monat, 0 € Einrichtung, 24 Monate)
   - Individuelle Software entwickeln lassen → /leistungen/software/ (ab 299 €/Monat netto + Einrichtung ab 1.000 €)
   - Domain gehört dem Kunden, Inhalte gehören dem Kunden, Code bleibt bei Waybuild (AGB § 10) → /fragen/
   - Branchen → /branchen/[slug]/
3. „Erreichbar“-Zeile beibehalten (`HOURS`), keine Uhrzeiten.
4. Die vier neuen FAQ erscheinen automatisch (aus `faqs`).

## 4. Grenzen

Keine Engine-Abfragen, keine Zitations-/Erwähnungsdaten, kein Research Pack, keine Hash-gepinnten Captures. Ergebnis darf nicht als „KI-sichtbar“ oder „zitierfähig bestätigt“ kommuniziert werden.
