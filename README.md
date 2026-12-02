# waybuild_website

Website der **Waybuild UG (haftungsbeschränkt)** – „Wir bauen keine Websites. Wir bauen digitale Unternehmensplattformen.“ Angebot: **Website as a Service** (B2B, KMU) in zwei Varianten – Website 79 € und Intelligente Website 139 € netto im Monat. Software, Cloud & IT und Beratung als Ausbaustufen auf Anfrage.
Gebaut mit [Astro](https://astro.build) als rein statische Seite, deployed per GitHub Actions auf GitHub Pages.

**Vorschau (nur Ansicht, nicht für Google):** https://cansi798.github.io/waybuild_website/
**Live (später):** eigener Server unter https://webgold.io (Hauptdomain, Jamil 02.12.2026)
**CI-Handbuch:** nur lokal unter `intern/Waybuild-CI-Handbuch.pdf` (Ordner `intern/` wird nicht gepusht)

## Inhalte pflegen

Fast alles steht zentral in [`src/config/site.ts`](src/config/site.ts):

| Was | Wo |
|---|---|
| Firmendaten (Adresse, HRB, USt-ID, E-Mail, Telefon) | `company` – alle `TODO`-Werte ersetzen |
| Angebot (Name, Laufzeit) und **Preise der zwei Varianten** (79 € / 139 € netto) | `WAAS`, `PAKETE` |
| Bestandteile, Geschäftsmodell, Ablauf, Beratungsthemen | `INKLUSIVE`, `MODELL`, `steps`, `BERATUNG_THEMEN` |
| FAQ (auch als FAQPage-JSON-LD und in `/llms.txt` für KI-Suchen) | `faqs` |

Weitere zentrale Dateien:

| Was | Wo |
|---|---|
| Startseite: Hero, Zielgruppen, Vision „intelligente Website“, Plattform-Bausteine | [`src/config/home.ts`](src/config/home.ts) |
| Säulen, Anbieter-Vergleich; alte Paketpreise nur noch als interne Kalkulationsbasis (nicht auf der Website) | [`src/config/angebot.ts`](src/config/angebot.ts) |
| Service-Versprechen (SLAs in Alltagssprache) + Geschäftsmodell | [`src/config/versprechen.ts`](src/config/versprechen.ts) |
| Leistungs-Detailseiten (Texte, Ablauf, FAQ) | [`src/config/leistungen.ts`](src/config/leistungen.ts) |
| Navigation | [`src/config/nav.ts`](src/config/nav.ts) (Leistungen automatisch nach Säulen gruppiert) |
| Herleitung der Preise (intern) | [`docs/wettbewerbsanalyse-2026-10.md`](docs/wettbewerbsanalyse-2026-10.md) |

## Bilder

Bilder einfach in **`src/assets/bilder/`** ablegen – sie werden beim Build automatisch zu AVIF/WebP in passenden
Größen optimiert. Welche Datei wohin gehört: [`src/assets/bilder/LIESMICH.md`](src/assets/bilder/LIESMICH.md).
KI-Prompts im Waybuild-Stil: [`src/assets/bilder/KI-PROMPTS.md`](src/assets/bilder/KI-PROMPTS.md).

## Hinweise & Launch-Checkliste

Solange Daten fehlen, zeigt die Website gelbe **„Fehlt: …“**-Hinweise genau an der Stelle, wo etwas nachgetragen werden muss
(Impressum, Kontakt, Über uns, AGB, Referenzen …). Unten rechts zeigt ein Badge, wie viele Punkte noch offen sind.

- Übersicht aller offenen Punkte: **`/checkliste/`** in der Vorschau (automatisch aus `src/config/launch.ts` + Firmendaten; im Live-Build wird sie entfernt)
- Firmendaten eintragen → Hinweise verschwinden automatisch
- Vor dem offiziellen Start: `SHOW_HINTS = false` in `src/config/site.ts` → alle Hinweise und Platzhalter-Bereiche weg

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build:preview   # Build wie die GitHub-Pages-Vorschau
npm run check    # Typprüfung
npm run build    # statischer Build nach dist/
```

> Das Projekt liegt in einem VirtualBox-Shared-Folder. Deshalb `bin-links=false` in `.npmrc`
> und die Skripte rufen Astro direkt über `node node_modules/astro/bin/astro.mjs` auf.

## Deployment

### Vorschau – GitHub Pages
Jeder Push auf `main` aktualisiert automatisch die **Vorschau**. Sie ist bewusst für Suchmaschinen gesperrt
(`noindex`, `robots.txt: Disallow`) und zeigt oben ein „Vorschau“-Banner – so gibt es später keinen Duplicate Content.

### Live gehen (eigener Server)
Die Live-Version wird bei **jedem Push automatisch mitgebaut**:
GitHub → Actions → letzter Lauf → *Artifacts* → **`waybuild-server-upload`** herunterladen und entpacken.

Oder lokal:
```bash
cp .env.example .env     # Web3Forms-Key eintragen
npm run build            # erzeugt dist/ für https://webgold.io (inkl. .htaccess)
```

Dann den **Inhalt** von `dist/` (inkl. der versteckten Datei `.htaccess`) per SFTP/FTP in das Web-Verzeichnis
des Servers laden (z. B. `htdocs/` oder `/var/www/waybuild`).

| Server | Konfiguration |
|---|---|
| Apache (IONOS, Strato, all-inkl …) | `.htaccess` (Quelle: [`public/.htaccess`](public/.htaccess)) liegt automatisch im Live-Build: HTTPS, HSTS, CSP, Sicherheits-Header, 301 für alte Adressen, 404, Caching |
| nginx (VPS) | Vorlage: [`server/nginx.conf.example`](server/nginx.conf.example) |

Vor dem Live-Gang: Hoster in `src/config/site.ts → company.hoster` eintragen (Datenschutz), `SHOW_HINTS = false`.
Hauptdomain ist **webgold.io** (Jamil 02.12.2026): Standard-`SITE` in `astro.config.mjs` und im Workflow-Job `server-build`. Andere Domain? → `SITE` beim Build setzen. `public/.htaccess` ist host-neutral; die vorbereitete Weiterleitung waybuild.de → webgold.io dort nur einkommentieren, wenn waybuild.de auf denselben Webspace zeigt.

### Kontaktformular

Ohne Konfiguration öffnet das Formular das E-Mail-Programm (`mailto:`).
Für echten Versand einen Dienst wie Web3Forms oder Formspree nutzen und den Access-Key als
Repository-Variable `WEB3FORMS_KEY` (GitHub) bzw. in `.env` (lokal) setzen – danach Datenschutzerklärung um den Dienst ergänzen.

## Qualität (Lighthouse, mobil)

| Seite | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Start | 100 | 100 | 100 | 100 |
| Leistungen | 97 | 100 | 100 | 100 |
| Preise | 100 | 100 | 100 | 100 |
| Kontakt | 100 | 100 | 100 | 100 |

## Schrift und Farbe (verbindlich)

- **Schriftgrößen nur über die Typo-Skala** in `src/styles/global.css` (Jamil #7008/#7027): `--fs-display`, `--fs-h2`, `--fs-h3`, `--fs-lead`, `--fs-body`, `--fs-small`, `--fs-preis`. Neue Texte und Elemente nutzen ausschließlich diese Variablen, keine Einzelwerte (kein px/rem/em/clamp direkt im Komponenten-CSS). Passt keine Stufe, wird die Skala angepasst.
- **Schlüsselwörter in Überschriften** stehen in Texten/Config als `==Wort==` und werden über `src/lib/hl.ts` zu `<mark class="hl">` (Goldschrift, Farbe zentral in `--hl-farbe`, Jamil #7024/#7026). In `<title>`, Meta und JSON-LD nur reiner Text (`ohneHl`).

## SEO-Bausteine

Prüfung: `npm run seo` (läuft auch bei jedem Deploy – bei Fehlern wird nicht veröffentlicht).


- Title, Description, Canonical, Open Graph & Twitter Card pro Seite (`src/layouts/BaseLayout.astro`)
- JSON-LD: `Organization`, `WebSite`, `Service` mit `Offer`s (netto), `FAQPage`, `BreadcrumbList` (`src/lib/schema.ts`)
- `sitemap-index.xml` (ohne Rechtstexte, Checkliste, Danke-Seite), `robots.txt`
- Sichtbare Breadcrumbs, `lastmod` in der Sitemap, `max-image-preview:large`
- `/llms.txt` für KI-Suchen (ChatGPT, Perplexity, Gemini), automatisch aus der Konfiguration erzeugt
- Mit vollständiger Adresse wird zusätzlich `ProfessionalService` (lokales Unternehmen) ausgegeben, inkl. Öffnungszeiten, `ContactPoint` und `knowsAbout`
- Interne Verlinkung: Leistungsseiten zeigen passende Ratgeber (`ratgeber` in `src/config/leistungen.ts`), Branchenseiten verlinken Business-Website und Kosten-Ratgeber
- Texte nach dem humanizer-Skill überarbeitet (29.10.2026): keine Gedankenstrich-Ketten, keine „nicht X, sondern Y“-Floskeln, konkrete Sätze
- Keine Cookies, kein Tracking, Schriften lokal – kein Cookie-Banner nötig
- Bewusst **kein** Font-Preload: kostete 300 ms Blocking Time ohne LCP-Gewinn (gemessen)

## Lizenz

Alle Rechte vorbehalten – © 2026 Waybuild UG (haftungsbeschränkt). Siehe [`LICENSE`](LICENSE).
Die Einsicht über GitHub ist nur zur Ansicht gestattet; Kopieren, Weiterverwenden oder Bearbeiten ist ohne schriftliche Zustimmung nicht erlaubt.
