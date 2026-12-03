# BRIEFING – webgold Website

Projekt-Steckbrief (EPK-Start). Abgeleitet aus dem Repo (Stand 02.12.2026: `src/config/site.ts`, `src/config/pakete-abo.ts`,
`src/config/nav.ts`, `astro.config.mjs`, `README.md`). Keine Angaben erfunden; was offen ist, steht unter „Offen“.
Bei Widerspruch gilt immer der Code in `src/config/` (Preise NIE hier fest pflegen, nur dort).

## Unternehmen

| | |
|---|---|
| Rechtsträger | Waybuild UG (haftungsbeschränkt) |
| Marke (auf der Website) | **webgold** |
| Sitz | Kuno-Liesenberg-Kehre 32a, 22844 Norderstedt (laut Handelsregister) |
| Register | Amtsgericht Kiel, HRB 29883 KI |
| Geschäftsführer | Can Siebert |
| Gegründet | 2026 |
| Kontakt | service@webgold.io · 0151 56156578 (auch WhatsApp) · Montag bis Freitag, 9 bis 17 Uhr |
| Hoster (live) | ALL-INKL.COM (laut `company.hoster`) |

## Marke

- Name: webgold (Logo `public/logo-webgold.svg`, negativ `public/logo-webgold-negativ.svg`).
- Slogan: „Menschliche Beratung. KI-gestützte Umsetzung. Kontinuierliche Verbesserung.“
- Startseiten-Aussage (H1): „Gefunden werden. Kunden gewinnen.“ (seit 03.12.2026, Startseite = Designrichtung B, Jamil)
- Social-Vorschaubild: `OG_BILD` in `src/config/site.ts` (derzeit `public/og-webgold-20261203-designb.png`).

## Zielgruppe

- B2B: kleine und mittlere Unternehmen in Deutschland (JSON-LD `audience` / `areaServed`).
- Preise netto zzgl. 19 % MwSt.; Angebot richtet sich an Unternehmen, nicht an Privatkunden.

## Angebot

- **Website-Abo** (`WAAS`): feste Monatspakete ohne Einrichtungskosten, bis zu 15 Seiten, 24 Monate Mindestlaufzeit,
  danach monatlich kündbar. Zwei Pakete „Profi-Website“ (Basis) und „Website + Google & KI“ (Plus).
- **Individuelle Software (Web-App)**: einzeln oder zusammen mit einer Website buchbar, Ab-Preis.
- **Einmalig dazubuchbar**: Logo, Geschäftspapiere nach DIN 5008, Visitenkarten, E-Mail-Signatur, oder alle vier zusammen.
- Aktuelle Preise und Inhalte: ausschließlich `src/config/pakete-abo.ts`.

## Ziel der Website

- Besucher sollen eine kostenlose Erstberatung anfragen bzw. ein Paket anfragen (Formulare auf Startseite und `/kontakt/`,
  danach `/danke/`; alternativ Telefon/WhatsApp).
- Gefunden werden bei Google und in KI-Suchen (strukturierte Daten, `/llms.txt`, Ratgeber/Blog).

## Seiten (siehe `src/pages/`, Menü `src/config/nav.ts`)

| Bereich | Seiten |
|---|---|
| Start | `/` |
| Leistungen | `/leistungen/` · `/leistungen/website/` · `/leistungen/software/` · weitere Leistungsseiten aus `src/content/leistungen/` |
| Preise | `/preise/` |
| Wissen | `/wissen/` · `/ratgeber/` (+ Artikel) · `/fragen/` · `/blog/` (+ Beiträge) |
| Unternehmen | `/warum-wir/` · `/ueber-uns/` · `/beispiele/` · `/so-kann-es-laufen/` · `/kontakt/` |
| Recht | `/impressum/` · `/datenschutz/` · `/agb/` (noindex) |
| Intern / Vorschau | `/danke/`, `/checkliste/` (nur Vorschau), `/neu/` (nur Vorschau), `/geschichte/` (noindex) |
| Weiterleitungen | alte Adressen (`/leistungen/<alt>/`, `/referenzen/`, `/warum-waybuild/`, `/website-fuer/…`): Meta-Refresh + 301 in `public/.htaccess` |

## Technik

- Astro (statisch), Repo `cansi798/waybuild_website`, Branch `main`.
- Vorschau: GitHub Pages https://cansi798.github.io/waybuild_website/ (noindex, robots `Disallow: /`).
- Live: eigener Apache-Server, Build-Artefakt `waybuild-server-upload` aus GitHub Actions, Upload von Hand.

## Offen

- Domain entschieden: **webgold.io** (Jamil 02.12.2026). `SITE` für Live-Builds = https://webgold.io; offen ist nur, ob waybuild.de
  per 301 auf webgold.io zeigen soll (Regel in `public/.htaccess` vorbereitet, auskommentiert).
- Web3Forms-Dashboard: Domain-Beschränkung/Captcha (siehe `docs/web3forms-spamschutz.md`).
