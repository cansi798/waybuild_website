# XML-Sitemap-Abgleich webgold.io (30.11.2026)

- Status: completed (lokal, Scratch-Build); Live-Abruf nicht Teil dieses Schritts
- Owner: SEO-Agent Markdown (Lane Sitemap); Generator `@astrojs/sitemap` in `astro.config.mjs` gehört dem Technik-Agenten
- Evidenz: `sitemap-index.xml` + `sitemap-0.xml` aus dem Scratch-Build, Routeninventar [markdown-inventory.md](markdown-inventory.md)
- Nächster Schritt: Empfehlung `lastmod` an Technik-Agent; Live-Prüfung des Kommentars nach Upload

## Ergebnis

- `sitemap-index.xml` → 1 Teil-Sitemap `sitemap-0.xml` mit **50 URLs** = exakt die 50 indexierbaren, selbstkanonischen Seiten (44 de, 6 en). EN ist enthalten (`/en/`, `/en/about/`, `/en/contact/`, `/en/industries/`, `/en/pricing/`, `/en/services/`).
- Draußen und richtig so: alle noindex-Seiten (Impressum, Datenschutz, AGB, Danke DE/EN, 404), alle Weiterleitungsseiten (12 alte Leistungsseiten, 7 `/website-fuer/…`, `/referenzen/`, `/warum-waybuild/`), interne Seiten (`/checkliste/`, `/neu/`, `/geschichte/`, `/grafik-test/` – zusätzlich vom Postbuild aus dem Live-Paket gelöscht). Keine Weiterleitung, kein noindex, kein Nicht-Canonical in der Sitemap.
- Kein fehlender Eintrag: jede indexierbare Seite steht drin; der Markdown-Export bricht ab, falls sich das künftig auseinanderentwickelt (Sitemap-URL ohne `.md`), und meldet indexierbare Seiten, die in der Sitemap fehlen.
- Hreflang-Erweiterungen (`xhtml:link`) sind nicht in der Sitemap; die Sprachzuordnung steht im HTML-Head (Technik-Agent) – ausreichend.

## Ausschlussliste mit Grund (privat)

| Pfad | Grund |
| --- | --- |
| `/impressum/`, `/datenschutz/`, `/agb/` | Rechtstexte, auf der Seite noindex (Seiten-Entscheidung) |
| `/danke/`, `/en/thanks/` | Bestätigung nach Formularversand, noindex |
| `/404.html` | Fehlerseite |
| `/leistungen/{abo-wartung, betreuung-pflege, business-website, cloud-it, individuelle-software, landingpage, nextcloud, online-shop, social-media, software-webentwicklung, website-relaunch, wettbewerbsanalyse}/` | Weiterleitungsseiten gelöschter Leistungsseiten (noindex, canonical aufs Ziel) |
| `/website-fuer/` und 6 Unterseiten | Weiterleitungsseiten alter Branchen-Adressen (noindex, canonical `/leistungen/`) |
| `/referenzen/`, `/warum-waybuild/` | Weiterleitungsseiten alter Adressen |
| `/checkliste/`, `/neu/`, `/geschichte/`, `/grafik-test/` | intern/Vorschau, noindex, im Live-Paket gelöscht |

## Änderung durch diese Lane

- Ein Hinweis-Kommentar `<!-- … sitemap.md … llms.txt … -->` direkt nach dem öffnenden Wurzelelement beider Dateien (Postbuild, `scripts/markdown-export.mjs`). Prüfung: wohlgeformt, XML-Deklaration bleibt vorn, ohne Kommentar byte-gleich zum Original, genau ein Kommentar auch nach zweitem Lauf. Keine `.md`-URLs in der XML-Sitemap.

## Empfehlungen

1. `lastmod`: im Scratch-Build noch Build-Zeit für alle 50 URLs (kein echtes Änderungsdatum). Inzwischen vom Technik-Agenten in `astro.config.mjs` umgestellt (nur Ratgeber/Blog mit Frontmatter-Datum, übrige ohne `lastmod`, siehe [technical-audit.md](technical-audit.md)); der Hinweis-Kommentar des Exports ist davon unabhängig. Nach dem echten Build kurz gegenprüfen.
2. Alte `/website-fuer/…`-Adressen auf die passenden Branchenseiten umziehen (siehe [architecture.md](architecture.md), Empfehlung 6).
