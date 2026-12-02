# CLAUDE.md – webgold Website (waybuild_website)

Projektregeln für KI-Agenten. Steckbrief: `BRIEFING.md`. Bei Widerspruch gilt: ausdrückliche Anweisung von Can/Jamil > diese Datei.

## Feste Regeln

1. **Immer Astro.** Die Seite ist eine statische Astro-Seite. Keine anderen Frameworks/Baukästen einführen
   (React nur für die 3D-Bühne unter `src/components/neu/`, wie in `astro.config.mjs`).
2. **Jamil entscheidet Inhalt und Struktur.** Texte, Überschriften, Reihenfolge der Abschnitte, Menü, Preise und Pakete
   nur auf seine (oder Cans) Anweisung ändern. Technische/SEO-/Sicherheitsarbeit darf das Seitenbild nicht verändern.
   Herkunft im Code-Kommentar vermerken (z. B. „Jamil #1234“).
3. **Preise nur aus `src/config/pakete-abo.ts`.** Nie Preise fest in Texte, Markdown oder Doku schreiben.
4. **Nie gendern.** Keine Sternchen, Doppelpunkte, Binnen-I oder Doppelformen; in Stellenanzeigen nur „(m/w/d)“.
5. **Vorschaubild (OG-Image) immer mitziehen:** Bei jeder Änderung an Design, Farben, Logo, Name/Marke oder Startseiten-H1
   ein neues OG-Bild erstellen (`public/og-webgold-<datum>….png`) und `OG_BILD`/`OG_BILD_ALT` in `src/config/site.ts` anpassen.
6. **robots.txt: keine zusätzlichen Allow-Regeln für KI-Crawler** (Jamil 04.11.2026). Live nur `User-agent: *`, `Allow: /`,
   Sitemap; kein `Content-Signal`, keine eigenen GPTBot/ClaudeBot/…-Blöcke. Vorschau: `Disallow: /`.
   `npm run seo` prüft das (`src/pages/robots.txt.ts`, `scripts/seo-audit.mjs`).
7. **Keine Abhängigkeiten aktualisieren ohne ausdrückliches Go** (kein `npm audit fix`, kein Versionssprung).
8. **Gold als Schrift nur lesbar** (Jamil 02.12.2026, Design-Review „2a“): Gold `--gold` #EFBF04 nur für Flächen, Knöpfe
   (dunkle Schrift), Linien, Rahmen, Unterstreichungen und als Schrift auf dunklem Grund. Gold-farbige SCHRIFT auf Hell
   (Schlüsselwörter `<mark class="hl">`, Akzente) immer `--gold-text` #8A6D10 (4,9 : 1 auf Weiß; `--hl-farbe` zeigt darauf),
   Tokens in `src/styles/global.css`. Ein Gold-Knopf je Bildschirm als Haupthandlung, Nebenwege dunkel oder mit Rand.
9. **Erstberatungs-Knopf heißt überall „Kostenlose Erstberatung“** (Jamil 02.12.2026, „1a“). Preiskarten auf Startseite und
   `/preise/` nur über `src/components/pakete/PreisKarten.astro` (gleiche Optik, nur die Empfehlung mit Goldrahmen, „4a“).

## Vorschau und Live

| | Vorschau | Live |
|---|---|---|
| Wo | GitHub Pages https://cansi798.github.io/waybuild_website/ | eigener Apache-Server (ALL-INKL) |
| Auslöser | jeder Push auf `main` (`.github/workflows/deploy.yml`, Job `build`) | Artefakt `waybuild-server-upload` (Job `server-build`), Upload nur nach Cans „ja“ |
| Build | `SITE=https://cansi798.github.io BASE=/waybuild_website PUBLIC_PREVIEW=true` | `SITE=<Live-Domain> BASE=/`, ohne `PUBLIC_PREVIEW` |
| Suchmaschinen | `noindex`, robots `Disallow: /`, keine `.htaccess` | `index, follow`, robots mit Sitemap, `.htaccess` aus `public/.htaccess` |

- Push auf `main` ≠ live. Live geht nur, wer den Live-Build hochlädt – nie den Vorschau-Build hochladen
  (vorher prüfen: `grep -r cansi798.github.io dist` = 0 Treffer, robots ohne `Disallow: /`).
- Vor jedem Commit: `npm run check`, `npm run build:preview` und
  `BASE=/waybuild_website PUBLIC_PREVIEW=true npm run seo` – alles muss grün sein.
- `public/.htaccess` ist host-neutral (HTTPS, HSTS ohne preload, CSP, 301 für alte Adressen). Neue externe Dienste
  (Skripte, Schriften, iframes, APIs) brauchen eine Anpassung der CSP dort.
- Alte Adressen: Weiterleitungsseite (Meta-Refresh) UND 301-Regel in `public/.htaccess` pflegen.

## Offene Punkte

- **Hauptdomain webgold.io** (Jamil 02.12.2026, „5a“): `SITE` in `astro.config.mjs` und Workflow-Job `server-build`,
  `server/nginx.conf.example`, README. Die Regel waybuild.de → webgold.io in `public/.htaccess` ist vorbereitet, aber
  auskommentiert (nur mit Cans „ja“ aktivieren). webgold.io liefert derzeit noch eine abweichende Live-Version
  (u. a. `Content-Signal` in robots.txt, `/sitemap.md`), bis der neue Live-Build hochgeladen ist.
- Web3Forms-Dashboard (Domain-Beschränkung, Captcha): `docs/web3forms-spamschutz.md`.
