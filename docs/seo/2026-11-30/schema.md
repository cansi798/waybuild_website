# Strukturierte Daten (JSON-LD) webgold.io (30.11.2026)

- **Status:** completed (lokal umgesetzt, im Scratch-Build geprüft; kein Rich-Results-Test online, nicht veröffentlicht)
- **Owner:** SEO-Agent Technik
- **Umfang:** alle JSON-LD-Blöcke des Builds (81 Seiten, 233 Blöcke nach der Änderung)
- **Regel:** nur Fakten, die sichtbar auf der Seite oder in der Firmen-/Preis-Konfiguration stehen. Keine Bewertungen, keine erfundenen Profile, Personen oder Qualifikationen.

## 1. Bestand vor der Änderung (gemessen)
- Global (BaseLayout): `Organization + ProfessionalService` (wegen vollständiger Adresse), `priceRange: "€€"`, `openingHoursSpecification` und `contactPoint.hoursAvailable` Mo–Fr 9–17 Uhr, `WebSite` mit `inLanguage` je Seite (`de-DE` oder `en-GB`).
- Seiten: Service + Offers (Startseite, /preise/, /en/, /en/pricing/, /en/services/), Service + FAQPage (12 Leistungsseiten, 10 Branchenseiten), FAQPage (/fragen/, 27 Fragen), BreadcrumbList (alle DE-Unterseiten), ItemList/CollectionPage, ContactPage/AboutPage, Article (6 Ratgeber), BlogPosting (2 Blog).
- Keine Review/AggregateRating (gut, keine echten Bewertungen vorhanden).
- Preise kamen bereits aus `src/config/pakete-abo.ts` (über `PAKETE`/`paketeEn`), nicht hart kodiert.

## 2. Befunde
| # | Befund | Beleg | Bewertung |
|---|---|---|---|
| S1 | `ProfessionalService` (Unterklasse von LocalBusiness) obwohl kein Ladengeschäft/Kundenempfang; Adresse ist die Geschäftsanschrift (Impressum, Handelsregister) | `company` in `src/config/site.ts`; Leistungsgebiet DACH, Arbeit aus der Ferne | Fehlklassifikation, behoben |
| S2 | Öffnungszeiten 9–17 Uhr im Markup, sichtbar steht „Nachrichten rund um die Uhr – Antwort in der Regel am nächsten Werktag“ (`ERREICHBAR`/`ANTWORT_ZEIT`) | site.ts Z. 59–64 | Widerspruch Markup ↔ Seite, behoben |
| S3 | `priceRange: "€€"` ohne sichtbare Entsprechung | BaseLayout | entfernt |
| S4 | `areaServed` nur bei Adresse gesetzt | BaseLayout | jetzt immer DE/AT/CH (mit ISO-Kürzel als identifier) |
| S5 | `#website`-Knoten mit wechselndem `inLanguage` je Seite | Build | vereinheitlicht `["de-DE","en-GB"]` |
| S6 | Artikel-`author` = „Waybuild UG“ ohne Verknüpfung; `dateModified` = `datePublished` fest | ratgeber/[id], blog/[id] | nach Inhaberentscheidung „Team webgold“, Datum aus Frontmatter |
| S7 | `knowsAbout` enthielt „Nextcloud“ | BaseLayout | entfernt (Inhaberentscheidung) |
| S8 | FAQPage-Inhalte | `faqcheck.mjs`: alle Fragen **und** Antwortanfänge sichtbar im Seitentext (22 Seiten) | ok, nichts geändert |
| S9 | Monatspreise ohne `unitText` | schema.ts, schema-en.ts, branchen/[slug] | `unitText` „Monat“/„month“ ergänzt |

## 3. Änderungen (Feld → Quelle)
**Organization `#organization`** (BaseLayout, alle Seiten)
- `@type: Organization` (statt Organization + ProfessionalService).
- `name` webgold, `legalName` Waybuild UG (haftungsbeschränkt), `url`, `logo` als ImageObject `/icon-512.png` 512×512, `image` OG-Bild, `slogan`, `foundingDate` 2026 – alles aus `company`.
- `address` PostalAddress (Kuno-Liesenberg-Kehre 32a, 22844 Norderstedt, DE) – öffentlich im Impressum; als Geschäftsanschrift, nicht als Besuchsort.
- `areaServed` Deutschland/Österreich/Schweiz (`identifier` DE/AT/CH).
- `contactPoint`: customer service, E-Mail, Telefon (+49…), `availableLanguage` German + English (englische Seiten mit eigenem Formular), `areaServed` DE/AT/CH; **ohne** Uhrzeiten.
- `sameAs`: weiterhin nur, wenn `company.sameAs` echte Profile enthält (derzeit leer → nicht ausgegeben).
- Entfernt: `priceRange`, `openingHoursSpecification`, `hoursAvailable`, „Nextcloud“ in `knowsAbout`.

**WebSite `#website`**: `name` webgold, `alternateName` webgold.io, `inLanguage` ["de-DE","en-GB"], `publisher` → #organization.

**Service/Offer** (unverändert in Struktur): `UnitPriceSpecification` mit `price` aus Config (54.99 / 119.99 / ab 299 mit `minPrice`), `priceCurrency` EUR, `valueAddedTaxIncluded` false, `unitCode` MON, neu `unitText` Monat/month, `referenceQuantity` 1 MON, `eligibleCustomerType` Business. Einrichtung Software „ab 1.000 €“ steht in der Offer-Beschreibung (aus `KOMPLETTPAKET.einrichtung`). `billingDuration` bewusst nicht gesetzt: die 24 Monate sind Mindestlaufzeit mit Verlängerung, keine feste Abrechnungsdauer.

**Article/BlogPosting** (ratgeber/[id].astro, blog/[id].astro)
- `author`: `{ "@type": "Organization", "@id": "https://webgold.io/#team", "name": "Team webgold", "url": "https://webgold.io/ueber-uns/", "parentOrganization": {"@id": "#organization"} }` (Helfer `artikelAutor()` in `src/lib/schema.ts`).
- `publisher`: `{ "@id": "https://webgold.io/#organization" }`.
- `datePublished` = Frontmatter `datum`/`date`; `dateModified` = neues optionales Frontmatter-Feld `aktualisiert`, sonst Veröffentlichungsdatum. Sichtbar im Artikelkopf: „Von Team webgold · Stand <Datum>“ (gleiches Datum).
- `src/content.config.ts`: optionales Feld `aktualisiert` in Ratgeber und Blog (nur setzen, wenn wirklich überarbeitet).

**BreadcrumbList**: unverändert (alle deutschen Unterseiten; EN-Seiten haben keine sichtbaren Brotkrumen und daher auch kein Markup – richtig so).

## 4. Bewusst nicht gemacht
- Keine Review/AggregateRating, keine Person-Autoren (erst nach Freigabe durch Can), keine erfundenen `sameAs`.
- Kein LocalBusiness/Geo-Koordinaten (siehe images-agentic-local.md, Abschnitt Local).
- Kein FAQPage auf Seiten ohne sichtbare FAQ. Hinweis (Stand meines Wissens, vor Entscheidungen in der aktuellen Google-Dokumentation prüfen): Google zeigt FAQ-Rich-Results seit August 2023 nur noch für ausgewählte Behörden-/Gesundheitsseiten; das Markup bleibt als korrekte Beschreibung sichtbarer Inhalte zulässig, verspricht aber kein Snippet.

## 5. Prüfung
- `pruefung.mjs` (Scratch-Build): alle JSON-LD-Blöcke parsebar; keine `ProfessionalService|LocalBusiness|openingHours|priceRange`; keine Review/AggregateRating; WebSite-Knoten auf allen Seiten identisch; Monatspreise /preise/ und /en/pricing/ = [54.99, 119.99, 299] mit `valueAddedTaxIncluded:false`, `unitCode:MON`, `unitText`; Artikel: author „Team webgold“ mit `parentOrganization`, publisher #organization, `dateModified` = Sitemap-`lastmod`.
- `faqcheck.mjs`: alle 22 FAQPage-Blöcke durch sichtbaren Text gedeckt.
- `npm run check`: 0 Fehler.

## 6. Grenzen und nächster Schritt
- Kein Lauf im Google Rich Results Test / Schema.org Validator (kein Browser/Online-Zugriff in dieser Lane). Nach Upload: Startseite, /preise/, eine Branchen-, eine Ratgeberseite und /en/pricing/ im Rich Results Test prüfen.
- Sobald echte Profile existieren (Google-Unternehmensprofil, LinkedIn): in `company.sameAs` eintragen – erscheint automatisch.
- Inhalt melden: FAQ auf /fragen/ nennt noch „Nextcloud“ (Config `faqs` in site.ts, Recherche/Inhalt).
- Rollback: Diff von BaseLayout.astro, src/lib/schema.ts, src/config/i18n/schema-en.ts, src/pages/branchen/[slug].astro, src/pages/ratgeber/[id].astro, src/pages/blog/[id].astro, src/content.config.ts zurücknehmen.
