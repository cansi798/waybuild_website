# Keyword- und Query-Recherche webgold.io (DE/AT/CH + EN)

- **Status:** completed (qualitativ) – quantitative Nachfrage **nicht verfügbar** (siehe Blocker)
- **Owner:** SEO-Agent Recherche/Inhalt
- **Stand / Erhebung:** 30.11.2026
- **Lane-Dokumente (zusammengefasst):** keyword-research · keyword-map · content-gap · keyword-decisions → Abschnitte unten
- **Nächste Ziele:** [content-page-audit.md](content-page-audit.md) (Umsetzung Title/Description/H1), [aeo-geo-provisional.md](aeo-geo-provisional.md) (Antworten, Entitäten)

## 1. Entscheidung und Rahmen

**Zu entscheidende Frage:** Welche Seite von webgold.io soll für welche Such-/Fragefamilie die eine kanonische Antwort sein, wo kannibalisieren sich Seiten, und welche Lücken lohnen eine neue Seite?

**Produktwahrheit (Quelle: `src/config/pakete-abo.ts`, `src/config/site.ts`, AGB):** Website-Abo für Unternehmen (nur B2B, § 14 BGB), Profi-Website 54,99 €/Monat netto, Website + Google & KI 119,99 €/Monat netto, Website-Pakete ohne Einrichtung; Individuelle Software (Web-App) ab 299 €/Monat netto + Einrichtung ab 1.000 € netto; 24 Monate Mindestlaufzeit, danach +12 Monate, Kündigung 3 Monate vor Ablauf; bis zu 15 Seiten; Hosting in Deutschland; erste Vorschau kostenlos; Domain auf den Namen des Kunden (AGB § 10). Betreiber: Waybuild UG (haftungsbeschränkt), Norderstedt (Schleswig-Holstein). Zielmarkt DE/AT/CH, alle Branchen.

**Nicht-Ziele / Ausschlüsse:** Privatkunden (B2C), „Website selbst erstellen / kostenlos / Baukasten“-Absicht (DIY), Jobs/Ausbildung, Shop-Systeme (kein Shop-Angebot belegt).

## 2. Methode, Quellen, Grenzen

| Quelle | Art | Datum | Grenzen |
|---|---|---|---|
| Websuche (Claude-WebSearch, Modus „standard“) | Ergebnislisten mit Titeln/URLs + Zusammenfassung | 30.11.2026 | **Nicht** Google.de/.at/.ch; der Dienst ist US-basiert, keine Lokalisierung, kein Gerät, keine Positionen, **kein Maps-Pack, keine Anzeigen, keine KI-Übersichten sichtbar**. Nur Hinweis auf Ergebnistypen, keine Rangdaten. |
| Seitenquellen des Repos + `dist/` (Build vom 30.11.2026, 19:21) | Eigene Seiten (Title, Description, H1) | 30.11.2026 | `dist/` ist der letzte lokale Build, nicht die Live-Seite. |
| Suchvolumen, CPC, Trends | — | — | **Nicht verfügbar** (kein Google-Ads-Keyword-Planer, keine Search Console, kein Bing Webmaster, kein Vendor-Tool). Kein Wert erfunden. |

**Folge:** Alle Prioritäten unten sind *qualitativ* (Geschäftsfit, Absicht, Wettbewerbstyp, vorhandene Seite). „Kopfbegriff“ bedeutet hier „vom Inhaber genannt / offensichtliche Kategoriebezeichnung“, nicht „gemessen höchstes Volumen“.

### Websuche-Register (30.11.2026)

| ID | Anfrage | Beobachtete Ergebnistypen (Auswahl) |
|---|---|---|
| S1 | Website Abo für kleine Unternehmen monatlich | Baukasten-/Hosting-Anbieter (Hostinger DE/AT/CH, Strato), Vergleichsartikel (netzwelt.de, omr.com), Ratgeber (semrush, experte.de), Digistore-Abo-Angebote |
| S2 | Website erstellen lassen Kosten kleine Unternehmen | Ratgeber von Anbietern (Shopify, GetResponse, Hostinger, Strato, Wix), fuer-gruender.de, herold.at Preisvergleich, websiteplanet, heise (Advertorial) |
| S3 | Website mieten statt kaufen Anbieter | strato.de „Webseite mieten“, 5.de Vergleich, e-recht24, drweb.de „Website erstellen lassen Vergleich 2026“ |
| S4 | Homepage erstellen lassen Handwerker monatlich | strato.de Branchenseite Handwerker, gruenderkueche, alloq.digital, streit-software, handwerksblatt.de, ibau, bau.de |
| S5 | Was kostet eine Website im Monat | wix, shopify, experte.de, trusted.de, godaddy, getresponse, hostinger, sellwerk.de |
| S6 | individuelle Software entwickeln lassen Kosten KMU | alloq.digital, wz-it.com, innowise, thectoclub, it-daily, makandra (Whitepaper) |
| S7 | Website erstellen lassen Hamburg | hamburg.de Branchenbuch (mehrfach), business-on.de, kennstdueinen.de, clutch, semrush agencies, lokale Agentur (kopfundstift.de) |
| S8 | Homepage erstellen lassen München Preis | sellwerk.de **Stadtseite München**, business-on.de München, bundesweite Ratgeber (wix, experte, strato inkl. Stadtseite Berlin) |
| S9 | Website erstellen lassen Wien | regionalsuche.at, meinbezirk.at, herold.at Gelbe Seiten, Wix-Partner, alloq.digital **Stadtseite Wien** (Firmensitz Tirol), drweb.de Vergleich Wien, usp.gv.at |
| S10 | Website erstellen lassen Graz KMU | alloq.digital **Stadtseite Graz**, herold.at (Ratgeber + Gelbe Seiten, Paket „ab 77 €/Monat“), Wix-Partner, provenexpert |
| S11 | Website erstellen lassen Zürich KMU | lokale Agenturen (beyondweb.ch, ostend.digital, webjungle), localsearch.ch MyWEBSITE, kmu.admin.ch, drweb.de Vergleich Schweiz |
| S12 | Webseite Abo Schweiz KMU monatlich CHF | gemischt: Swisscom/Bexio (falsche Absicht), ein Website-Abo „ab 25 CHF“, localsearch MyWEBSITE |
| S13 | Website Abo Österreich Homepage mieten | herold.at Websites (Abo), xictron „Website-Abo“ (129 € × 24 Monate + Setup), strato, 5.de, usp.gv.at |
| S14 | Website für Physiotherapie Praxis erstellen lassen Abo | wix-Blog, seahawkmedia, herold.at, strato (Arzt-Homepage), alloq.digital Praxis-Webseiten (Care-Plan 49 €/Monat), iww.de |
| S15 | website subscription for small business monthly fee no upfront cost (EN) | UK/US/NZ „pay monthly website“-Anbieter (redefineweb, testvalleydigital, cloudswitched, kiwiwebdesign, bravebear) |
| S16 | Google spam policies doorway pages city pages | developers.google.com Spam-Richtlinien, Google-Blog 2015 „An update on doorway pages“, searchengineland |

Quellen-URLs (Auswahl, abgerufen 30.11.2026): <https://www.strato.de/homepage-baukasten/webseite-mieten/>, <https://www.5.de/mieten/website>, <https://www.drweb.de/website-erstellen-lassen-vergleich/>, <https://www.experte.de/homepage-erstellen/kosten>, <https://sellwerk.de/website-erstellen-lassen-muenchen>, <https://alloq.digital/de/leistungen/webentwicklung/wien/>, <https://alloq.digital/de/leistungen/webentwicklung/graz/>, <https://www.herold.at/marketing/websites/>, <https://www.xictron.com/de/website-abo/>, <https://www.hamburg.de/branchenbuch/hamburg/10240146/n0/>, <https://www.business-on.de/matching/webdesign-agenturen/hamburg>, <https://www.beyondweb.ch/en/wordpress-website-erstellen-lassen/>, <https://www.kmu.admin.ch/de/eine-effektive-website-erstellen>, <https://alloq.digital/de/leistungen/praxis-webseiten/>, <https://developers.google.com/search/docs/essentials/spam-policies>, <https://developers.google.com/search/blog/2015/03/an-update-on-doorway-pages>, <https://redefineweb.com/services/pay-monthly-websites-design-smb/>.

**Beobachtung vs. Folgerung:** Beobachtet ist nur, *welche Seitentypen* der Suchdienst lieferte. Folgerungen („Absicht gemischt“, „Verzeichnisse dominieren“) sind Einschätzungen und müssen mit echten Google-SERPs (Inkognito, Standort DE/AT/CH, Handy) und Search-Console-Daten bestätigt werden.

## 3. Query-Familien (Korpus) – beide Tracks

Legende Track: **L** = Kopf-/Kategorie-Führung (Leadership), **N** = nähere Gewinne (Near-term). Nachfrage: überall „nicht verfügbar“.

### 3a. Kopf-/Kategorie-Führung (L)

| ID | Familie (Varianten) | Absicht | Beobachteter Wettbewerb | Kanonische Seite | Entscheidung |
|---|---|---|---|---|---|
| L1 | **Website erstellen lassen** (Webseite erstellen lassen, Website erstellen lassen Kosten, Firmenwebsite erstellen lassen) | kommerziell + informativ gemischt | Baukästen mit „erstellen lassen“-Service (Strato), Ratgeber-Portale (experte, fuer-gruender, drweb-Vergleich), Agenturen | **/leistungen/website/** | *improve (umgesetzt)*: Title/H1 „Website erstellen lassen, fertig betreut“, Description mit Kopfbegriff. Weiter: Abschnitt „Was kostet es / so läuft es ab“ auf derselben Seite statt neuem Ratgeber (Kannibalisierungsschutz). Route: lang (hohe Autorität der Wettbewerber). |
| L2 | **Homepage erstellen lassen** (Homepage erstellen lassen Preis, Homepage für Firma) | wie L1 | Strato „homepage-erstellen-lassen“, alloq, experte | **/leistungen/website/** (gleicher Owner wie L1) | *improve (umgesetzt)*: Lead der Seite nennt „Homepage“. Branchen-Descriptions nutzen „Homepage“ bereits (Handwerk). |
| L3 | **Website-Abo / Website im Abo / Webseiten-Abo / Homepage-Abo** | kommerziell | Abo-Anbieter (herold.at, xictron, Digistore-Angebote), Baukasten-Tarife | **/** (Startseite) | *maintain + improve (umgesetzt)*: Title „Website-Abo und Web-App zum festen Monatspreis“ (Inhaberentscheid), Description jetzt mit „Website erstellen lassen im Abo“ + Mindestlaufzeit. |
| L4 | **Website mieten / Homepage mieten** | kommerziell (Anbieterwahl) | strato „Webseite mieten“, 5.de-Vergleich | **/** (Synonym zu Abo) | *gap*: Das Wort „mieten“ kommt auf Startseite, Website- und Preisseite **nicht** vor (Build 30.11.2026, 0 Treffer). Vorschlag: ein natürlicher Satz im Startseiten-Preisabschnitt („Website mieten statt kaufen: …“) – Text gehört dem Inhaber/Design (KISS-Startseite), daher nur vorgeschlagen. |
| L5 | **Website für kleine Unternehmen** (Homepage Kleinunternehmen, Website KMU, Website Mittelstand) | überwiegend informativ/DIY | Ratgeber „selbst erstellen“ (semrush, experte, hostinger, bluehost) | **/** (Zielgruppenzeile im Hero) + /branchen/ | *defer (Absicht)* für den DIY-Teil; Vorschlag Ratgeber G2 (s. Lücken) für den Entscheidungsteil. |
| L6 | **Individuelle Software entwickeln lassen** (Software nach Maß, Web-App entwickeln lassen, Individualsoftware KMU) | kommerziell | Entwicklungsdienstleister mit Kostenratgebern (alloq, wz-it, innowise) | **/leistungen/software/** | *improve (umgesetzt)*: Title „Individuelle Software entwickeln lassen (Web-App)“. Kosten-Informationsabsicht → Ratgeber (N8). |
| L7 | „Webdesign Agentur“, „Webdesigner“ | lokal-kommerziell | lokale Agenturen + Verzeichnisse | — | *defer*: webgold positioniert sich ausdrücklich nicht als klassische Agentur (/warum-wir/); nur über Google Ads mit eigener Botschaft testen. |

### 3b. Nähere Gewinne (N)

| ID | Familie | Kanonische Seite | Status / Entscheidung |
|---|---|---|---|
| N1 | Website für Handwerker / Homepage Handwerker / Handwerker Website Abo | /branchen/handwerk/ | gut abgedeckt (Title „Website für Handwerker im Abo“, Preisfrage je Branche). Wettbewerb: Strato-Branchenseite, Fachportale. *maintain*; Vorschlag: Beispiel Bauwelt Handwerk dort verlinken. |
| N2 | Website Arztpraxis / Physiotherapie / Zahnarzt / Praxis-Website | /branchen/praxen/ | abgedeckt (Title nennt Arztpraxis + Physiotherapie). *maintain*; Heilmittelwerbegesetz-Hinweise nur durch Kunden/Anwalt. |
| N3 | Website Steuerberater / Kanzlei | /branchen/kanzleien-steuerberater/ | abgedeckt |
| N4 | Website Restaurant / Hotel / Café | /branchen/gastronomie-hotels/ | abgedeckt |
| N5 | Website Friseur / Kosmetikstudio / Nagelstudio | /branchen/friseure-kosmetik/ | abgedeckt |
| N6 | Website Immobilienmakler | /branchen/immobilienmakler/ | abgedeckt |
| N7 | Website Kfz-Werkstatt / Autowerkstatt | /branchen/kfz-werkstaetten/ | abgedeckt; Beispiel Destar Lackdoktor passt |
| N8 | Website Fitnessstudio / Yogastudio | /branchen/fitness-studios/ | abgedeckt |
| N9 | Website Pflegedienst | /branchen/pflegedienste/ | abgedeckt |
| N10 | Website Mittelstand / Industrie / Maschinenbau | /branchen/industrie-mittelstand/ | abgedeckt |
| N11 | **Was kostet eine Website (im Monat / 2026 / für Handwerker)** | /ratgeber/was-kostet-eine-website/ | abgedeckt mit Kurzantwort + Tabelle; Webgold-Preise über Template-Box. **Refresh-Trigger 01.01.2027** (Jahreszahl im Title). |
| N12 | Website mieten oder kaufen | /ratgeber/website-mieten-oder-kaufen/ | *improve (umgesetzt)*: Eigentum (Domain/Inhalte/Code, AGB § 10) direkt beantwortet; „alles inklusive“ präzisiert. |
| N13 | Website-Abo Kosten / Preise / Website Abo Preis | /preise/ | *improve (umgesetzt)*: Description mit Laufzeit. |
| N14 | Website Betreuung / Website-Wartung / Website pflegen lassen | /leistungen/betreuung/ | *improve (umgesetzt)*: Title „Website-Betreuung und Wartung im Monatspreis“. |
| N15 | Google Unternehmensprofil einrichten lassen | /leistungen/google-profil/ | *improve (umgesetzt)*: Title beginnt mit „Google-Profil:“. |
| N16 | SEO kleine Unternehmen / bei Google gefunden werden | /leistungen/suchmaschinen-optimierung/ | *improve (umgesetzt)*: Title beginnt mit „SEO:“. Keine Ranking-Zusagen. |
| N17 | bei ChatGPT/KI gefunden werden, KI-Suche kleine Unternehmen | /blog/ki-suche-kleine-unternehmen/ (Info) + /leistungen/suchmaschinen-optimierung/ (Leistung) | maintain; keine Platzierungsgarantie |
| N18 | Online-Terminbuchung Website | /leistungen/terminbuchung/ | maintain |
| N19 | Logo + Geschäftspapiere erstellen lassen | /leistungen/auftritt/ | *improve (umgesetzt)*: Title „Logo & Geschäftspapiere im einheitlichen Stil“ |
| N20 | Google-Bewertungen / Kundenbewertungen sammeln | /leistungen/bewertungen/ | *improve (umgesetzt)* |
| N21 | WordPress oder individuelle Website | /ratgeber/wordpress-oder-individuelle-website/ | maintain |
| N22 | Was kostet individuelle Software | /ratgeber/was-kostet-individuelle-software/ | maintain |
| N23 | Nextcloud statt Microsoft 365 / IT-Wartungsvertrag | jeweiliger Ratgeber | maintain (Randthema, Angebot „auf Anfrage“) |
| N24 | Website Beispiele (Handwerk, Dolmetscher, Videograf) | /beispiele/ | *improve (umgesetzt)*: Title „Website-Beispiele aus unserer Arbeit“, Description ehrlich mit Vorschau-Hinweis |
| N25 | Marke: „webgold“, „webgold Website“, „Waybuild“ | / und /ueber-uns/ | maintain; sameAs (Google-Profil, LinkedIn) fehlt → Inhaberaufgabe |
| N26 | Fragen: „Gehört mir die Domain beim Website-Abo?“, „Website Abo Laufzeit“, „Website Abo kündigen“ | /fragen/ (+ /preise/ Fragen) | *improve (umgesetzt)*: neue FAQ „Gehört mir die Domain?“, „Für wen …?“, „Abo vs. Kauf“, „Ablauf“; Title /fragen/ jetzt „Fragen zum Website-Abo: Kosten, Laufzeit, Ablauf“ |

### 3c. Englisch (EN)

| ID | Familie | Kanonische Seite | Entscheidung |
|---|---|---|---|
| E1 | website subscription for businesses in Germany / Austria / Switzerland; website as a service Germany | /en/ | maintain. EN-Zielgruppe = englischsprachige Unternehmen im DACH-Raum. |
| E2 | „pay monthly website“, „website subscription small business“ (generisch) | — | *defer (Marktfit)*: S15 zeigt UK/US/NZ-Anbieter mit GBP/USD-Preisen und lokalem Bezug; Angebot (EUR, Hosting DE, DACH) passt nicht zur Mehrheitsabsicht. |
| E3 | website subscription pricing / cost | /en/pricing/ | maintain (Title enthält Preis aus Config) |
| E4 | custom web app development Germany / bespoke software SME | /en/services/ | maintain |
| E5 | website for [industry] (trades, practices, restaurants) English | /en/industries/ | maintain; keine EN-Einzelbranchenseiten (dünn, geringe Nachfrage erwartet – unbelegt) |

## 4. Query → Seite (eine kanonische Seite je Familie)

| Familie | Kanonische HTML-Seite | Antwortstelle | Markdown-Spiegel |
|---|---|---|---|
| L1/L2 Website/Homepage erstellen lassen | /leistungen/website/ | H1 + Lead + Fragen | geplant (Markdown-Agent) |
| L3/L4 Website-Abo / mieten | / | Hero-Preiszeile, Abschnitt Preise | geplant |
| N13 Preise | /preise/ | Paketkarten + 5 Fragen | geplant |
| N11 Was kostet eine Website | /ratgeber/was-kostet-eine-website/ | „Das Wichtigste in Kürze“ | geplant |
| N12 mieten oder kaufen | /ratgeber/website-mieten-oder-kaufen/ | Tabelle + „Worauf achten“ | geplant |
| N26 Vertrags-/Domainfragen | /fragen/ | Themen „Pakete und Preise“, „Technik“, „Vertrag“ | geplant |
| L6 Software | /leistungen/software/ | Kopf + Preisbereich | geplant |
| N1–N10 Branchen | /branchen/[slug]/ | Kopf + Branchenfragen + Preisfrage | geplant |
| E1–E5 | /en/* | jeweilige Seite | geplant |

(„geplant“ = Markdown-Mirror liegt bei der Lane „Markdown-Wissensfläche“; hier keine Aussage über Auslieferung.)

## 5. Kannibalisierung (Bewertung ohne Search-Console-Daten = Inhaltsüberschneidung, nicht gemessene Konkurrenz)

| # | Überschneidung | Bewertung | Entscheidung |
|---|---|---|---|
| K1 | „Website-Abo“: Startseite vs. /preise/ vs. /leistungen/website/ vs. Blog „Warum wir Websites im Abo anbieten“ vs. /branchen/ („Website-Abo für Ihre Branche“) | unterschiedliche Absichten (Marke/Kategorie, Preis, Leistung „erstellen lassen“, Hintergrund, Branchenwahl) | **keine Zusammenlegung**; Rollen geschärft: Start = Abo, Preise = Kosten, Website = „erstellen lassen“. Interne Ankertexte entsprechend wählen. |
| K2 | „Was kostet eine Website“: Ratgeber vs. /preise/ vs. FAQ „Was kostet eine Website bei webgold?“ vs. Branchen-Preisfrage | generisch-informativ vs. markenbezogen | Ratgeber = generisch, /preise/ = webgold-Preis; keine Aktion |
| K3 | „Website mieten“: Ratgeber „mieten oder kaufen“ vs. Startseite | Ratgeber ist derzeit die einzige Seite mit „mieten“ | Ratgeber behält „mieten oder kaufen“; kommerzielles „Website mieten“ → Startseite (Lücke L4) |
| K4 | „Individuelle Software“: /leistungen/software/ vs. Ratgeber Software-Kosten vs. /leistungen/ablaeufe/ | Leistung vs. Info vs. Prozessberatung | keine Aktion |
| K5 | Titel vorher „Ihre Website, fertig betreut“ vs. „Ihre Website laufend betreut“ (fast gleich) | echte Titel-Verwechslungsgefahr | **behoben** (neue, unterscheidbare Titel) |
| K6 | /website-fuer/* (alte Branchenadressen) → leiten auf /leistungen/ statt auf die neuen /branchen/[slug]/ | Linksignal landet auf falschem Owner | **Vorschlag** (Inhaberentscheid #5322 dokumentiert): Ziele auf handwerker→/branchen/handwerk/, arztpraxen→/branchen/praxen/, gastronomie→/branchen/gastronomie-hotels/, kanzleien→/branchen/kanzleien-steuerberater/, immobilienmakler→/branchen/immobilienmakler/, friseure-kosmetik→/branchen/friseure-kosmetik/, Übersicht→/branchen/ |
| K7 | /wissen/ vs. /ratgeber/ vs. /blog/ | Hubs | keine Aktion |

## 6. Lücken (nur Vorschläge, nichts angelegt)

| # | Lücke | Vorschlag | Priorität |
|---|---|---|---|
| G1 | Suchbegriffe „mieten“, „erstellen lassen“, „Homepage“ fehlten im sichtbaren Text der Kernseiten | Website-Seite umgesetzt; Startseite: ein Satz „Website mieten statt kaufen“ im Preisabschnitt (Inhaber) | jetzt |
| G2 | Ratgeber „Website für kleine Unternehmen: selbst bauen, Baukasten, Agentur oder Abo?“ (bedient DIY-Absicht ehrlich, leitet zu Abo) | neuer Ratgeber | next |
| G3 | Ratgeber „Website-Wartung: Kosten und was dazugehört“ | neuer Ratgeber, verlinkt /leistungen/betreuung/ | next |
| G4 | „Website erstellen lassen: Ablauf und Kosten“ | **kein** neuer Ratgeber; Abschnitt auf /leistungen/website/ (Owner bleibt eine Seite) | next |
| G5 | Länderseiten Österreich/Schweiz | siehe „DACH & Städte“ – erst nach Klärung offener Steuer-/Rechnungsfragen | later |
| G6 | Weitere Branchen (z. B. Architektur, Reinigung, Einzelhandel, Hausverwaltung, Fahrschulen) | nur mit echten Branchenfragen/Beispielen anlegen, keine Vorlagen-Kopien | later |
| G7 | Beispiele je Branche verlinken (Bauwelt → Handwerk, Destar → Kfz) | interne Links auf Branchenseiten | next |
| G8 | sameAs/Google-Unternehmensprofil, LinkedIn | Inhaber: Profile anlegen, in `company.sameAs` eintragen | jetzt (Inhaber) |

## 7. DACH & Städte (Zusatzauftrag Inhaber: „in jeder Stadt sichtbar, möglichst Top 3“)

### 7.1 Geo-Dimension der Query-Familien

Muster: **[Leistung] + [Ort]** („Website erstellen lassen Hamburg“, „Homepage erstellen lassen München“, „Webdesign Wien“, „Website erstellen lassen Zürich“) und **[Leistung] + [Land]** („Website Abo Österreich“, „Webseite Abo Schweiz“).

### 7.2 Datierte Stichproben (30.11.2026, nicht lokalisiert – siehe Grenzen)

| Land | Stadt / Anfrage | Was erschien | Ortsbezug |
|---|---|---|---|
| DE | Hamburg (S7) | Stadt-Branchenbuch hamburg.de (viele Einträge), Verzeichnisse (business-on, kennstdueinen, clutch, semrush), lokale Agentur | **stark**: Verzeichnisse + Agenturen mit Hamburger Adresse |
| DE | München (S8) | bundesweiter Anbieter mit **Stadtseite** (sellwerk.de/website-erstellen-lassen-muenchen), Verzeichnis business-on, bundesweite Ratgeber, Strato-Stadtseite Berlin | gemischt: bundesweite Anbieter mit Stadtseiten + Verzeichnisse |
| AT | Wien (S9) | Regionalportale (regionalsuche.at, meinbezirk.at), herold.at Gelbe Seiten, Agentur aus Tirol mit **Stadtseite Wien** (alloq.digital), Vergleichsartikel, Behördenportal usp.gv.at | stark + bundesweite Anbieter mit Stadtseiten |
| AT | Graz (S10) | alloq.digital **Stadtseite Graz**, herold.at (Ratgeber, Gelbe Seiten, Abo-Paket ab 77 €/Monat), lokale Agenturen | gemischt |
| CH | Zürich (S11) | lokale Agenturen (beyondweb, ostend.digital, webjungle), localsearch.ch, kmu.admin.ch | **stark** lokal (Schweizer Anbieter, Schweizer Hosting als Argument) |
| CH | Abo Schweiz (S12) | ein Website-Abo „ab 25 CHF/Monat“, viel falsche Absicht (Swisscom/Bexio) | Landesbezug, Preise in CHF |

**Nicht beobachtbar:** Maps-/Local-Pack, Anzeigen, Positionen. Für „[Leistung] [Stadt]“ zeigt Google erfahrungsgemäß häufig ein Local-Pack, dessen Reihenfolge stark von Nähe und Google-Unternehmensprofil mit Adresse abhängt – **das ist eine Erwartung, keine Beobachtung dieser Erhebung**. webgold hat genau einen Standort (Norderstedt).

### 7.3 Bewertung nach seo-programmatic: Massen-Stadtseiten?

- **Datenlage je Stadt:** Echte, belegte Ortsbezüge gibt es nur für **Norderstedt** (Bauwelt Handwerk, Destar Lackdoktor) und **Hamburg** (Kerim Tanrikulu, Funkelfilm) – vier davon als Vorschau gekennzeichnet. Für München, Wien, Graz, Zürich usw. gibt es **keine** lokalen Kunden, kein Büro, keine lokalen Fakten.
- **Risiko:** Seiten, die nur den Ortsnamen tauschen, sind nach Googles Spam-Richtlinien „Doorway-Missbrauch“ (Seiten für ähnliche Suchanfragen, die weniger nützlich sind als das eigentliche Ziel; Google-Blog 2015 nennt ausdrücklich Seiten für einzelne Städte/Regionen, die Nutzer auf eine Seite trichtern). Folgen: Abwertung bis manuelle Maßnahme für die ganze Domain. Zusätzlich UWG-Risiko, wenn eine Stadtseite eine Präsenz vor Ort suggeriert („Ihre Webagentur in Wien“), die es nicht gibt (Irreführung über geschäftliche Verhältnisse, § 5 UWG).
- **Ehrliche Erwartung:** „Top 3 in jeder Stadt“ ist für Ortssuchen mit Local-Pack ohne Standort vor Ort **nicht realistisch und nicht zusagbar**. Organisch können starke bundesweite Seiten für Anfragen *ohne* Ortszusatz wachsen; für Ortsanfragen ist **Google Ads mit Standort-Targeting** der planbare Weg.

**Publikations-Gate für eine Stadtseite (Vorschlag):** mindestens zwei echte, freigegebene Projekte aus dieser Stadt/Region, ortsbezogene Inhalte, die ein Mensch dort wirklich braucht (z. B. lokale Kunden, Einzugsgebiet, Ansprechpartner), keine Textvorlage mit Ortstausch, eigener Title/Description/H1, interne Verlinkung nur von wirklich passenden Stellen. Ohne Gate: kein Index.

**Empfehlung (nicht angelegt):**
1. **jetzt:** keine Massen-Stadtseiten.
2. **next:** höchstens **eine** Regionalseite „Website erstellen lassen in Hamburg und Norderstedt“ mit den vier echten Projekten (einziger Ort mit echtem Bezug). Google-Unternehmensprofil nur nach den Google-Richtlinien (laut Technik-Lane, images-agentic-local.md: nur bei echten Vor-Ort-Terminen bzw. als Servicegebiet ohne Adresse) – eine Maps-Chance ist damit nicht zugesagt.
3. **next/later – Länderseiten** `/website-abo-oesterreich/` und `/website-abo-schweiz/` (geplant) **nur mit echten Unterschieden**. Kandidaten-Inhalte, alle **offene Fragen an Inhaber/Steuerberater**, nichts davon darf ungeprüft veröffentlicht werden:
   - **Umsatzsteuer:** B2B-Leistungen an Unternehmen in AT/CH werden grundsätzlich am Sitz des Empfängers besteuert; für AT (EU) üblich Reverse-Charge mit gültigen USt-IdNrn. **webgold hat laut `site.ts` keine USt-IdNr. (`vatId: ''`)** → vor Länderseiten klären. Die FAQ nennt derzeit „inkl. 19 % deutscher USt.“ – für AT/CH-Kunden möglicherweise unzutreffend → Inhaber/Steuerberater.
   - **Schweiz:** Rechnung in EUR oder CHF? Schweizer MWST-Pflicht ausländischer Anbieter (Umsatzschwelle) – offen.
   - **Domains .at / .ch:** Registrierung über webgold möglich? – offen.
   - **Impressum/Rechtstexte AT (ECG/MedienG) und CH:** webgold bindet nur technisch ein (keine Rechtsberatung, RDG) – Länderseite darf nur das sagen.
   - **Datenschutz CH (revDSG), Hosting in Deutschland** – nur nach Prüfung erwähnen.
   Deutschland braucht keine eigene Länderseite (Startseite = DE).
4. **Stattdessen stark machen:** bundesweite Leistungsseiten (L1–L6), Branchenseiten (N1–N10), FAQ „Für wen …?“ (nennt DE/AT/CH, umgesetzt), Ratgeber.

## 8. Google Ads (nur Plan, keine Budgets)

**Kampagnenstruktur**

| Ebene | Vorschlag |
|---|---|
| Kampagnen | je Land eine Suchkampagne: **DE**, **AT**, **CH** (Sprache Deutsch; getrennte Gebote/Texte, weil Steuer-/Währungsfragen und Wettbewerb unterschiedlich sind). Optional DE-Regionalkampagne „Hamburg + Umkreis“ mit Verweis auf echte Projekte. |
| Standort-Targeting | Option „Präsenz: Personen, die sich in den Zielgebieten befinden“ (nicht „Interesse“), Städte als Gebote-Anpassung statt eigener Seiten. |
| Anzeigengruppen je Leistung | „Website erstellen lassen / Homepage erstellen lassen“ → /leistungen/website/ · „Website Abo / Website mieten“ → / · „Website Kosten / Preise Abo“ → /preise/ · „Individuelle Software / Web-App entwickeln lassen“ → /leistungen/software/ · „Website-Betreuung / Wartung“ → /leistungen/betreuung/ · „Google-Profil einrichten lassen“ → /leistungen/google-profil/ |
| Anzeigengruppen je Branche | „Website Handwerker“, „Website Physiotherapie/Arztpraxis“, „Website Steuerberater“, „Website Restaurant“, „Website Friseur“, „Website Makler“, „Website Kfz-Werkstatt“, „Website Fitnessstudio“, „Website Pflegedienst“, „Website Mittelstand“ → jeweils /branchen/[slug]/ |
| Städte-Keywords | „website erstellen lassen hamburg“ usw. können auf die bundesweite Zielseite laufen; **Anzeigentext darf keinen Standort vor Ort behaupten** (UWG). |
| Ausschluss-Keywords | kostenlos, gratis, selbst erstellen, Baukasten, Wix, Jimdo, Vorlage, Template, Kurs, Ausbildung, Job, Praktikum, privat, Hochzeit, Blog erstellen |
| Anzeigentexte | Preise netto + „nur für Unternehmen“ + Mindestlaufzeit in der Nähe des Preises (Transparenz wie auf der Seite); keine „beste/Nr. 1/garantiert“, keine Ranking-Zusagen. |
| EN | später, nur DACH-Targeting mit englischer Sprache → /en/ |

**Conversion-Messung – Rechtsvoraussetzung:** Google-Ads-Conversion-Tracking (Google-Tag, gclid-Speicherung, erweiterte Conversions) setzt Cookies/Gerätezugriff → **Einwilligung nach § 25 TDDDG + Einwilligungsbanner + Datenschutzerklärung-Update**. Die Seite hat derzeit **kein** Banner und wirbt mit „0 Tracking-Cookies“ (`FAKTEN` in `site.ts`) – diese Aussage würde mit Tracking **falsch** und müsste geändert werden. Alternative zum Prüfen (Rechtsfrage): Anfragen über UTM-Parameter im Formular/E-Mail ohne Cookie zählen und manuell gegen Kampagnen abgleichen.

## 9. Blocker und Messplan

- **Blocker:** kein Suchvolumen (Keyword-Planer), keine Google Search Console / Bing Webmaster Tools, keine lokalisierten SERP-Captures (DE/AT/CH, Handy), keine Maps-Pack-Sicht.
- **Nächste Erhebung:** Search Console anbinden (Property webgold.io), nach 28 Tagen Abfragen × Seite × Land exportieren; Keyword-Planer (über ein Ads-Konto, auch ohne Ausgaben) für L1–L6 + Branchen, getrennt DE/AT/CH; echte SERP-Screenshots inkognito je Land.
- **Refresh-Trigger:** neue Preise/Pakete, neue Branchenseiten, Jahreswechsel (Ratgeber „2026“), Livegang der Länderseiten, oder 90 Tage nach Search-Console-Start.
