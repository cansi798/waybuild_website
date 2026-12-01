# Bilder, Agenten-Tauglichkeit der Formulare, lokale Sichtbarkeit (30.11.2026)

- **Status:** provisional (Bilder/Formulare statisch im Scratch-Build geprüft, ohne Browser, ohne LCP-Messung; Local nur Empfehlung, Profilzugang fehlt)
- **Owner:** SEO-Agent Technik
- **Änderungen in dieser Datei:** keine Code-Änderungen an Bildern oder Formularen (Formulare gehören einem anderen Agenten).

---

## A. Bilder (seo-images)

### A1. Inventar (Scratch-Build, alle HTML-Seiten)
- 20 eindeutige `<img>`-Tags, 10 Motive: Kundenbeispiele (bauwelt, destar, funkelfilm, ilmmeup, kerim), Bauwelt-Software-Ansichten (auftrag, kalkulator, kundenportal), Team-Fotos (can-siebert, jamil-iqbal).
- Alle über `astro:assets` (`Bild.astro`/`Foto.astro`) als `<picture>` mit AVIF + WebP, JPG/PNG nur als Rückfall, `srcset` 400–1200 w und `sizes`.
- Erzeugte Dateien: AVIF 35 Stück / 433 KB, WebP 35 / 651 KB, Rückfall JPG 42 / 3,6 MB, PNG 18 / 2,7 MB (Rückfall lädt nur ohne AVIF/WebP-Unterstützung).

### A2. Barrierefreiheit / alt
- 0 Bilder ohne `alt`, 0 leere `alt` (keine reinen Zierbilder als `<img>`; Dekoration läuft über CSS/SVG).
- alt-Texte beschreiben Zweck im Kontext (z. B. „Projekt-Rechner auf bauwelt-handwerk.de, Schritt 3 von 3 …“, „Startseite der Website von Funkelfilm (Vorschau)“). Keine Keyword-Häufung. Sehr lange alt-Texte bei Software-Ansichten sind inhaltlich gerechtfertigt (Testdaten offen benannt).

### A3. Auslieferung
- Alle `<img>` mit `width`/`height` (kein CLS durch Bilder).
- Alle 20 mit `loading="lazy"`. Messung der Position: auf der Startseite steht das erste Bild nach 4 Abschnitten, auf Leistungsseiten nach 4 Abschnitten – dort ist das LCP-Element sehr wahrscheinlich die H1/Text, lazy ist richtig.
- **Offen:** `/beispiele/` – erstes Bild nach nur 2 Abschnitten (Seitenkopf + Einleitung). Am breiten Bildschirm kann es im ersten Viewport liegen und LCP-Kandidat sein. Empfehlung an den Eigentümer von `BeispielBuehne`: per Lighthouse (mobil + Desktop) prüfen; falls LCP-Bild, `loading="eager"` (setzt in `Bild.astro` automatisch `fetchpriority="high"`).
- Cache: `/_astro/*` 1 Jahr immutable (siehe technical-audit.md).

### A4. Vorschaubild / Discovery
- OG-Bild `/og-webgold-20261122-weiss.png` = 1200×630 px (gemessen im PNG-Kopf), `og:image:width/height/alt` und jetzt auch `twitter:title/description/image/alt` gesetzt.
- Alte OG-Dateien (`og-image.png`, `og-webgold-20261120*.png`) liegen weiter in `public/` – unschädlich, können nach Ablauf der Social-Caches entfernt werden.
- Keine Bild-Sitemap nötig (wenige Bilder, alle im HTML erreichbar).

---

## B. Agenten-Tauglichkeit der Formulare (seo-agentic) – nur Meldung

**Aufgabe (gedacht):** „Kostenlose Erstberatung/Website-Vorschau anfragen“ auf `/kontakt/`, `/en/contact/` und Startseite (`#hero-schnell`, `#start-schnell`, `#start-gespraech`). Geprüft: statisches DOM des Scratch-Builds mit HTML-Parser (`forms2.mjs`), Quelltext der Fehlerlogik. **Nicht** geprüft: echte Ausführung, Absenden, Accessibility-Tree im Browser.

### B1. Was gut ist
- Jedes sichtbare Feld hat einen zugänglichen Namen (`<label for>` oder umschließendes Label), sinnvolle `name`-Attribute (`name`, `email`, `telefon`, `firma`, `branche`, `ort`, `website_url`, `datenschutz` …) und passende `autocomplete`-Werte (`name`, `email`, `tel`, `url`, `organization`, `address-level2`).
- Fehler: `src/lib/formular-ui.ts` setzt `aria-invalid` + `aria-describedby` und fokussiert das erste fehlerhafte Feld; Formulare haben eine `aria-live`-Region.
- Honeypot `website` ist `tabindex="-1"` und versteckt – richtig, ohne Label.
- Einwilligung `datenschutz` ist echtes `required`-Kontrollkästchen; Absenden bleibt eine bewusste Handlung (für Agenten: Bestätigung durch den Menschen nötig).

### B2. Hürden für Agenten (und Hilfstechnik)
1. **Pflichtfeld-Signale widersprüchlich:** „Name Ihres Unternehmens*“ und „Was bieten Sie an?*“ tragen ein Sternchen, aber kein `required`/`aria-required` (Pflicht wird nur per JavaScript geprüft, Formulare sind `novalidate`). „Telefonnummer für Rückfragen* (optional)“ hat Sternchen **und** „optional“. Empfehlung: bedingte Pflicht per `aria-required="true"` spiegeln, Sternchen/„optional“ eindeutig machen.
2. **Ohne JavaScript kein Versand:** Die meisten Formulare haben kein `action`/`method`; `#hero-schnell` sendet per GET an `/#start-schnell`. Ein Agent oder Nutzer ohne JS verliert die Eingaben. Empfehlung: `action="/anfrage.php" method="post"` als Rückfall (das PHP-Skript gibt es).
3. **Feld `kontakt` („Telefonnummer oder E-Mail*“)** hat `autocomplete="email"`, akzeptiert aber auch Telefon. Agenten füllen dort E-Mail; okay, aber Typ/Beschreibung nicht eindeutig.
4. **Formular `#start-schnell`/Kontakt:** Checkbox „Ich habe noch keine Website“ ändert die Pflicht von `website_url` – Zustand nur per JS sichtbar. Ein `aria-describedby`-Hinweis am URL-Feld würde helfen.
5. Mehrere Formulare auf der Startseite ohne `name`/eindeutige Überschrift im `<form>` außer `aria-labelledby` – vorhanden für die drei Startseiten-Formulare, **fehlt** bei `#contact-form` und `#en-contact-form` (kein zugänglicher Formularname).

Eigentümer: Formular-Agent. Verifikation nach Änderung: Playwright-Durchlauf mit Tastatur, Accessibility-Snapshot, Absenden gegen Testendpunkt.

---

## C. Lokale Sichtbarkeit / Google-Unternehmensprofil (seo-local) – Empfehlung

### C1. Fakten
- Geschäftsmodell: Websites/Software im Abo, B2B, Arbeit aus der Ferne für DACH; kein Ladengeschäft, kein Kundenempfang an der Adresse (Kontakt per Formular, WhatsApp, Telefon, E-Mail).
- Öffentliche Anschrift: Kuno-Liesenberg-Kehre 32a, 22844 Norderstedt (Impressum, Handelsregister HRB 29883 KI). Telefon +49 151 56156578.
- `company.sameAs` leer → derzeit kein bekanntes Unternehmensprofil.
- Eigene Leistung `/leistungen/google-profil/` (für Kunden) existiert – ein eigenes Profil wäre auch Glaubwürdigkeit für dieses Angebot.

### C2. Bewertung
- Google-Unternehmensprofile setzen persönlichen Kundenkontakt voraus: entweder Kunden kommen zur Adresse, oder das Unternehmen fährt zu Kunden (Servicegebiet). Reine Online-Dienstleister ohne Kundenkontakt vor Ort sind laut Google-Richtlinien nicht vorgesehen (Stand meines Wissens; vor Anlage die aktuellen Richtlinien prüfen).
- **Empfehlung:** Ein Profil als **Servicegebiet-Unternehmen ohne sichtbare Adresse** nur anlegen, wenn webgold Kunden tatsächlich vor Ort besucht (z. B. Erstgespräch/Fototermin beim Kunden in Norderstedt/Hamburg). Servicegebiet dann ehrlich auf die real angefahrenen Regionen beschränken (nicht „ganz DACH“). Adresse verbergen (Wohn-/Geschäftsanschrift ist kein Besuchsort).
- Wenn es keine Vor-Ort-Termine gibt: **kein** Profil anlegen (Risiko der Sperrung). Stattdessen Entität über Website-JSON-LD (Organization), Impressum und echte Profile (z. B. LinkedIn-Unternehmensseite) stärken und diese in `company.sameAs` eintragen.
- Kein LocalBusiness-Markup auf der Website (umgesetzt: nur Organization), keine Geo-Koordinaten, keine Standortseiten für Städte (Doorway-Risiko).
- Bing Places: dieselbe Logik.

### C3. Status
- **blockiert für Umsetzung:** kein Zugang zu Google Business Profile/Bing Places (Provider-Operation). Entscheidung „Vor-Ort-Termine ja/nein“ liegt bei Can.
- Nächster Schritt: Can beantwortet die Vor-Ort-Frage; bei Ja Profil mit Kategorie passend zur Haupttätigkeit (z. B. „Webdesigner“ – aktuelle Kategorienliste prüfen), Website-Link `https://webgold.io/`, Telefon wie oben; danach Profil-URL in `company.sameAs`.

---

## D. Prüfung und Grenzen
- Belege: `analyse.mjs` (Bilder je Seite), Bildinventar per Regex über den Build, `forms2.mjs` (ultrahtml-Parser) für Formulare, PNG-Kopf für OG-/Icon-Maße.
- Keine Browser-Messung (LCP/CLS/INP), keine Felddaten, kein echter Agentenlauf, kein Profilzugang.
- Rollback: nicht nötig (keine Code-Änderung in diesem Teil).
