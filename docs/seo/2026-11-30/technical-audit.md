# Technik-Audit webgold.io (30.11.2026)

- **Status:** completed (lokal umgesetzt und geprüft; nicht veröffentlicht, kein Live-Nachweis)
- **Owner:** SEO-Agent Technik
- **Umfang:** alle 81 HTML-Seiten des Astro-Builds (DE + /en/), robots.txt, sitemap-index.xml/sitemap-0.xml, site.webmanifest, Favicons, `server/.htaccess` (nur gelesen)
- **Beleg-Build:** eigener Scratch-Build (`astro build --outDir <scratchpad>/seo-tech-dist`), `dist/` unberührt. Zeitpunkt: 30.11.2026, ca. 21:35 (vorher) und 21:42 (nachher).
- **Prüfwerkzeuge (privat, Scratchpad):** `analyse.mjs` (Robots/Canonical/Title/Meta/hreflang/JSON-LD/Bilder/interne Links je Seite), `pruefung.mjs` (harte Zusicherungen, Exit-Code), bestehendes `scripts/seo-audit.mjs` gegen eine Kopie des Scratch-Builds.

Fakten = im Build gemessen. Einschätzungen sind als solche markiert. Nichts hier belegt Crawling, Indexierung oder Ranking.

## 1. Ergebnis in Kürze

| Bereich | Befund | Status |
|---|---|---|
| Indexierbarkeit | 50 indexierbare Seiten = exakt die Sitemap. noindex nur auf impressum, datenschutz, agb, danke, en/thanks, 404, checkliste, neu, geschichte, grafik-test und 20 Weiterleitungsseiten | ok |
| Canonicals | absolut, https, mit Slash, Selbstreferenz auf allen indexierbaren Seiten | ok |
| 404 | hatte Canonical auf `/404/` | **behoben** (kein Canonical mehr) |
| Title | alle ≤ 60 Zeichen, genau 1 H1 je Seite | ok |
| Meta-Description | indexierbare Seiten 70–160 Zeichen; zu kurz nur auf noindex-Seiten (unkritisch) | ok |
| Interne Links | 0 tote Links, 0 Links ohne Slash | ok |
| robots.txt | `Allow: /` + Sitemap-Verweis; Vorschau sperrt alles | ok (Quelle gehört Agent „Markdown-Wissensfläche“) |
| Sitemap | enthält EN-Seiten; `lastmod` war überall die Build-Zeit | **behoben** (lastmod nur noch mit echtem Datum) |
| Weiterleitungen | 20 alte Adressen per `meta refresh 0` + noindex + Canonical aufs Ziel, keine HTTP-301 | Empfehlung (Abschnitt 5) |
| Site-Identität | WebSite-Name „webgold“ (+ alternateName), Favicon ICO 16–64 px, SVG, 192/512-PNG, Apple-Touch 180 px, Manifest | ok, erweitert |
| Twitter Cards | twitter:title/description fehlten | **behoben** |
| Caching/Kompression | `/_astro/` 1 Jahr immutable, HTML/XML/TXT `max-age=0, must-revalidate`, Brotli/Deflate | ok, nichts geändert |
| Sicherheits-Header | HSTS auskommentiert, keine CSP | nur gemeldet (Sicherheitsagent) |

## 2. Belege je Prüfpunkt

### 2.1 Indexierbarkeit und Robots-Meta
- Indexierbare Seiten tragen `index, follow, max-image-preview:large, max-snippet:-1`, noindex-Seiten `noindex, follow`, Vorschau-Build überall `noindex, nofollow`.
- Abgleich Sitemap ↔ noindex (`pruefung.mjs`): jede indexierbare Seite steht in der Sitemap, keine noindex-Seite steht darin.
- Hinweis: `checkliste`, `neu`, `geschichte`, `grafik-test` entfernt `scripts/postbuild.mjs` aus dem Live-Paket; im Scratch-Build sind sie noch vorhanden (erwartet).

### 2.2 Canonicals und 404
- Vorher: `404.html` → `<link rel="canonical" href="https://webgold.io/404/">`. Die 404-Seite wird über `ErrorDocument 404 /404.html` unter jeder fehlenden Adresse ausgeliefert; ein Canonical auf eine nicht existierende `/404/`-Adresse ist sinnlos.
- Nachher: 404 ohne Canonical. `scripts/seo-audit.mjs` wurde angepasst (404 darf kein Canonical haben, alle übrigen weiterhin Pflicht).

### 2.3 Sitemap
- Vorher: alle 50 URLs `lastmod = 2026-11-30T20:34:58Z` (Build-Zeit). Das ist kein Änderungsdatum.
- Nachher (`astro.config.mjs`, `serialize`): `lastmod` nur für Ratgeber/Blog aus dem Frontmatter (`aktualisiert`, sonst `datum`/`date`) – identisch mit sichtbarem „Stand“ und JSON-LD `dateModified`. Übrige Seiten ohne `lastmod`.
- Ergebnis: 8 Artikel-URLs mit lastmod (3× 2026-09-28, 3× 2026-10-11, 2× 2026-11-09), 42 ohne.
- Grenze: `@astrojs/sitemap` setzt das `lastmod` des Sitemap-Index jetzt selbst auf das jüngste Artikeldatum (2026-11-09). Harmlos, aber nicht „Änderung der Datei“. Kein Handlungsbedarf.
- hreflang per `xhtml:link` in der Sitemap bewusst **nicht** ergänzt: DE- und EN-Slugs unterscheiden sich (preise ↔ pricing), die eingebaute i18n-Option der Integration passt dafür nicht, und Google empfiehlt eine Methode. Die HTML-Annotationen sind vollständig und reziprok (siehe hreflang.md).
- Die Sitemap-Kommentare/Markdown-Hinweise (Markdown-Wissensfläche) bleiben Sache des zuständigen Agenten; `serialize` verändert nur `lastmod`.

### 2.4 Kopfbereich (BaseLayout.astro)
Neu bzw. geändert:
- `twitter:title`, `twitter:description` (gleiche Werte wie Title/Description).
- `<link rel="alternate" type="text/markdown" href="https://webgold.io/<pfad>/index.md">` (Start: `/index.md`) nur auf indexierbaren Seiten (nicht noindex, nicht 404, nicht Vorschau; Weiterleitungsseiten nutzen BaseLayout nicht). **Voraussetzung:** der Agent „Markdown-Wissensfläche“ erzeugt genau diese Dateien; sonst zeigen die Links ins Leere (in `pruefung.mjs` nur das Pfadschema geprüft, nicht die Existenz der .md-Dateien).
- Artikel (Ratgeber/Blog): `og:type=article`, `article:published_time`, `article:modified_time`, `<meta name="author" content="Team webgold">`.
- JSON-LD-Ausgabe maskiert `<` als `<` (Härtung, kein sichtbarer Unterschied).
- hreflang/og:locale:alternate nicht mehr auf noindex-Seiten (siehe hreflang.md).

### 2.5 Site-Identität und Favicon
- `favicon.ico` (16/32/48/64 px), `favicon.svg` (quadratisch, Titel „webgold“), `icon-192.png` 192×192, `icon-512.png` 512×512, `apple-touch-icon.png` 180×180, maskable 512×512, Manifest mit Name „webgold: Websites im Abo“.
- WebSite-JSON-LD: `name: "webgold"`, `alternateName: "webgold.io"`, `inLanguage: ["de-DE","en-GB"]` auf allen Seiten gleich (vorher je Seite unterschiedlich → widersprüchlicher `#website`-Knoten).
- Live-Prüfung (Favicon-Antwort, Content-Type) steht aus.

### 2.6 Performance (Labor-Hinweise, keine Felddaten)
- Schrift lokal (`@fontsource-variable/plus-jakarta-sans`, woff2 27 KB + 22 KB latin-ext), Preload der Latin-Datei; kein Google-Fonts-Aufruf.
- CSS bewusst komplett inline (`inlineStylesheets: 'always'`, gemessen 22.11.2026). Folge: Startseite 375 KB HTML, /preise/ 206 KB (unkomprimiert). Mit Brotli/gzip deutlich kleiner, aber jede Seite lädt das CSS neu. Einschätzung: vertretbar, bei Gelegenheit seitenweise CSS-Menge prüfen.
- Bilder über `astro:assets` als `<picture>` mit AVIF (35 Dateien, 433 KB gesamt) und WebP (35, 651 KB), JPG/PNG nur als Rückfall. Details in images-agentic-local.md.

### 2.7 Server-Header (`server/.htaccess`, nur gelesen, nicht geändert)
- Caching korrekt: `<If "%{REQUEST_URI} =~ m#^/_astro/#">` → `public, max-age=31536000, immutable`; Apache wertet `<If>` nach `<FilesMatch>` aus, daher überschreibt es die 30-Tage-Regel. HTML/XML/TXT/webmanifest: `max-age=0, must-revalidate`.
- Kompression: Brotli, sonst Deflate, inkl. `text/javascript`, Manifest, SVG.
- MIME: `.webmanifest`, `.woff2`, `.avif` gesetzt. Für `.md` (Markdown-Wissensfläche) gehört der Typ in deren Block.
- Ich habe **keinen** eigenen Block ergänzt: es gab keinen Caching-Mangel.

## 3. Sicherheits-Header (nur Meldung an den Sicherheitsagenten)
- `Strict-Transport-Security` ist auskommentiert („erst aktivieren, wenn HTTPS dauerhaft sicher läuft“). HTTPS-Weiterleitung ist aktiv; Entscheidung über HSTS (ohne `preload`, zunächst kurze max-age) liegt beim Sicherheitsagenten.
- Keine `Content-Security-Policy`. Achtung bei Einführung: JSON-LD und Inline-Skripte (`is:inline`, Reveal-Skript) und inline CSS brauchen Hashes/Nonces oder `'unsafe-inline'`.
- `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` vorhanden.

## 4. Für andere Agenten (nur gemeldet, nicht geändert)
- **Recherche/Inhalt:** Startseiten-Service-Beschreibung (`V_SERVICE`, sichtbar im JSON-LD der Startseite): „dazu das Individuelle Software mit Website und Auftragsverwaltung“ – Grammatik („die Individuelle Software“ / „das Paket Individuelle Software“).
- **Recherche/Inhalt:** FAQ in `config/site.ts` („Bietet webgold auch Software, Cloud und IT an?“) nennt noch „Nextcloud“; sie wird als FAQPage-JSON-LD auf /fragen/ ausgegeben. Nach der Inhaberentscheidung (Nextcloud nicht mehr bewerben) dort anpassen; ebenso Ratgeber „nextcloud-statt-microsoft-365“ prüfen.
- **Config/launch.ts:** Checklisten-Text sagt noch „meldet webgold als lokales Unternehmen (ProfessionalService)“ – stimmt nach dieser Änderung nicht mehr (interne Seite, nicht live).
- **Recherche/Inhalt:** Ratgeber-/Blogtexte, die heute überarbeitet wurden (z. B. `warum-websites-im-abo.md`, `wordpress-oder-individuelle-website.md`), können im Frontmatter `aktualisiert: 2026-11-30` bekommen – nur wenn die Überarbeitung inhaltlich ist. Dann ziehen „Stand“, `dateModified`, `article:modified_time` und Sitemap-`lastmod` automatisch nach.

## 5. Empfehlung: echte 301 statt meta refresh (nicht umgesetzt)
Befund: 20 alte Adressen liefern HTTP 200 mit `meta refresh 0`, noindex und Canonical aufs Ziel. Google wertet sofortige Meta-Refreshes in der Regel wie Weiterleitungen, eine Server-301 ist aber eindeutiger und gibt Signale direkt weiter.

Zusätzlicher Befund (Zielwahl, Quelle `ALT_WEITERLEITUNGEN` in `src/config/leistungen-neu.ts` bzw. `src/pages/website-fuer/`): Inzwischen gibt es thematisch passendere Ziele:
- `/leistungen/individuelle-software/`, `/leistungen/software-webentwicklung/` → heute `/leistungen/`, passender wäre `/leistungen/software/`.
- `/website-fuer/arztpraxen/` → `/branchen/praxen/`, `…/friseure-kosmetik/` → `/branchen/friseure-kosmetik/`, `…/gastronomie/` → `/branchen/gastronomie-hotels/`, `…/handwerker/` → `/branchen/handwerk/`, `…/immobilienmakler/` → `/branchen/immobilienmakler/`, `…/kanzleien/` → `/branchen/kanzleien-steuerberater/` (heute alle → `/leistungen/`).

Vorschlag (für den Eigentümer von `.htaccess`/Weiterleitungs-Config, nach Freigabe; vor dem bestehenden `Ordner-URLs`-Block einfügen, damit nur ein Sprung entsteht):

```apache
# ---- SEO-Technik: alte Adressen per 301 (Quelle: ALT_WEITERLEITUNGEN) ----
<IfModule mod_rewrite.c>
  RewriteRule ^leistungen/(abo-wartung|betreuung-pflege)/?$ https://webgold.io/leistungen/betreuung/ [R=301,L]
  RewriteRule ^leistungen/(business-website|online-shop|landingpage|website-relaunch)/?$ https://webgold.io/leistungen/website/ [R=301,L]
  RewriteRule ^leistungen/(individuelle-software|software-webentwicklung)/?$ https://webgold.io/leistungen/software/ [R=301,L]
  RewriteRule ^leistungen/(nextcloud|cloud-it|wettbewerbsanalyse|social-media)/?$ https://webgold.io/leistungen/ [R=301,L]
  RewriteRule ^referenzen/?$ https://webgold.io/beispiele/ [R=301,L]
  RewriteRule ^warum-waybuild/?$ https://webgold.io/warum-wir/ [R=301,L]
  RewriteRule ^website-fuer/arztpraxen/?$ https://webgold.io/branchen/praxen/ [R=301,L]
  RewriteRule ^website-fuer/handwerker/?$ https://webgold.io/branchen/handwerk/ [R=301,L]
  RewriteRule ^website-fuer/gastronomie/?$ https://webgold.io/branchen/gastronomie-hotels/ [R=301,L]
  RewriteRule ^website-fuer/kanzleien/?$ https://webgold.io/branchen/kanzleien-steuerberater/ [R=301,L]
  RewriteRule ^website-fuer/(friseure-kosmetik|immobilienmakler)/?$ https://webgold.io/branchen/$1/ [R=301,L]
  RewriteRule ^website-fuer/?$ https://webgold.io/branchen/ [R=301,L]
</IfModule>
```
Risiko: Syntaxfehler in `.htaccess` = HTTP 500 für die ganze Domain. Daher nur mit Test (Staging oder sofortige `curl -I`-Prüfung aller 20 Adressen + Startseite) und Rückweg (Block entfernen). Die meta-refresh-Seiten können als Rückfall bleiben.

## 6. Geänderte Dateien (diese Lane)
- `src/layouts/BaseLayout.astro` – Organization/WebSite-JSON-LD, 404 ohne Canonical, hreflang nicht auf noindex, Twitter-Tags, Markdown-Alternate, Artikel-Meta, JSON-LD-Maskierung, knowsAbout ohne Nextcloud.
- `astro.config.mjs` – Sitemap-lastmod nur aus echten Artikeldaten.
- `scripts/seo-audit.mjs` – 404-Regel für Canonical.
- Weitere (Schema/Artikel): siehe schema.md.

## 7. Prüfung
- `npm run check`: 0 Fehler, 0 Warnungen (14 Hinweise, keiner in geänderten Dateien).
- Scratch-Build ok (81 Seiten). `pruefung.mjs`: „ALLE PRÜFUNGEN BESTANDEN“ (81 Seiten, alle JSON-LD-Blöcke parsebar).
- `scripts/seo-audit.mjs` gegen Scratch-Build: „Keine Probleme in 81 Seiten“.

## 8. Grenzen und nächster Schritt
- Kein Live-Abruf, keine Header-Messung am echten Server, keine Felddaten (CrUX/Search Console). Nach dem nächsten autorisierten Upload: `curl -I` für Startseite, eine `/_astro/`-Datei, `/sitemap-0.xml`, `/favicon.ico`, eine `index.md`; Search Console: Sitemap neu einreichen, URL-Prüfung für / und /en/.
- Rollback: Git-Diff der genannten Dateien zurücknehmen; keine Daten- oder Servermigration nötig.
