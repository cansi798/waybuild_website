# Seitenarchitektur und interner Link-Graph webgold.io (30.11.2026)

- Status: completed (Analyse); eine Link-Ergänzung umgesetzt, weitere als Empfehlung
- Owner: SEO-Agent Markdown
- Evidenz: Scratch-Build 30.11.2026 (vor Postbuild), Auswertung aller `<a href>` der 50 indexierbaren Seiten (Skript im Scratch-Ordner, Kennzahlen unten). Kein Crawl der Live-Seite.
- Grenzen: statischer Graph aus gebautem HTML (keine JS-Navigation, keine Nutzerdaten); kein formaler `site-graph.json` nach Suite-Protokoll, daher keine SEO-Findings-Bündel.
- Nächster Schritt: Empfehlungen an Inhalts-/Technik-Agent bzw. Inhaber

## Markdown-Navigationspfad

`/llms.txt` → `/sitemap.md` (alle 50 Seiten) → 7 Themenkarten `/themen/*.md` → Seiten-`.md`. Jede Seiten-`.md` verlinkt zurück auf ihre Themenkarte und `sitemap.md`; interne Links in Seiten-`.md` zeigen direkt auf die `.md` der Zielseite. Keine toten Ziele, keine Kollisionen (Prüfung siehe [markdown-delivery.md](markdown-delivery.md)). Aufgabenprobe „Was kostet die Website, wie lange läuft der Vertrag?“: `llms.txt` (Kurzfakten) → `preise/index.md` bzw. `fragen/index.md` in 1 Schritt.

## Kennzahlen HTML-Graph (Auszug)

| Seite | Klicktiefe (alle Links) | Klicktiefe (nur Inhaltslinks) | eingehend (Seiten) | eingehend aus Inhalt |
| --- | --- | --- | --- | --- |
| `/wissen/` | **– (verwaist)** → nach Fix 1 | – | **0** → nach Fix 43 | 0 |
| `/leistungen/auftritt/` | 2 | 3 | **1** | 1 |
| `/leistungen/betreuung/` | 2 | 2 | 3 | 3 |
| `/blog/ki-suche-kleine-unternehmen/`, `/blog/warum-websites-im-abo/` | 2 | – | 3 | 3 |
| übrige Leistungsseiten | 2 | 2–3 | 4–5 | 4–5 |
| Branchenseiten | 2 | 3–4 | 4–5 | 4–5 |
| Ratgeber-Artikel | 2 | – | 6–7 | 6–7 |
| Hubs `/leistungen/`, `/branchen/`, `/ratgeber/`, `/preise/`, `/fragen/` | 1 | 2–3 | 43–44 | 7–28 |
| `/en/*` | 1–2 | – | 6–49 (Sprachumschalter/EN-Menü) | 0–5 |

Alle 50 Seiten sind mit höchstens 2 Klicks von der Startseite erreichbar (über Menü/Footer). Inhaltslinks auf nicht indexierbare Ziele: nur `/datenschutz/` (5×, Formular-Hinweise – richtig so).

## Umgesetzt

1. `/wissen/` war verwaist: kein einziger Link (Menü „Wissen“ führt nur zu Ratgeber/Fragen/Blog; laut Kommentar in `src/config/nav.ts` sollte die Übersicht „über den Footer erreichbar“ bleiben, der neue Footer verlinkte sie nicht mehr). Ergänzt in `src/components/Footer.astro`, Spalte „Wissen“: „Wissen im Überblick“ → `/wissen/`. Ergebnis im Neu-Build: 43 eingehende Links, Klicktiefe 1.

## Empfehlungen (nicht umgesetzt, kleine Schritte)

1. `/leistungen/auftritt/` (Logo & Geschäftspapiere) hat nur 1 eingehenden Link (Übersicht `/leistungen/`). Die einmaligen Extras auf `/preise/` („Einmalig dazu“) und im PreisBlock der Ratgeber-/Branchenseiten nennen Logo/Geschäftspapiere ohne Link – ein Textlink „Mehr zu Logo & Geschäftspapieren“ dort wäre der natürliche Kontext (Inhalts-Agent).
2. Blog-Beiträge (3 eingehende Links): auf passenden Ratgeber-Artikeln (z. B. „Website mieten oder kaufen?“ → „Warum wir Websites im Abo anbieten“) je einen kontextuellen Link setzen.
3. Branchen ↔ Leistungen: Branchenseiten verlinken auf `/leistungen/software/`, aber nicht auf die konkret genannten Leistungen (z. B. Handwerk „Anfrage mit Fotos“ → `/leistungen/anfragen/`, Praxen „Terminanfrage“ → `/leistungen/terminbuchung/`). Kleine Inhaltslinks in den Listen „Was Ihre Website für Sie tut“ würden beide Hubs verbinden.
4. Ankertexte: Karten-Links tragen oft Titel + Beschreibung als einen Ankertext (z. B. „Handwerk Notdienst sichtbar, …“) und Ratgeber-Karten „01 IT-Wartungsvertrag … Reaktionszei…“ inkl. Nummer. Unkritisch, aber ein `aria-label` bzw. Linktext nur mit Titel wäre klarer.
5. EN-Seiten: `/en/industries/` listet Branchen ohne Links (es gibt keine englischen Branchenseiten) – so lassen; kein Querverweis auf deutsche Seiten erzwingen.
6. Alte Adressen `/website-fuer/<branche>/` zeigen per Meta-Refresh/Canonical auf `/leistungen/`, obwohl es jetzt passende Branchenseiten gibt (`/website-fuer/handwerker/` → `/branchen/handwerk/`, `arztpraxen` → `praxen`, `kanzleien` → `kanzleien-steuerberater`, `gastronomie` → `gastronomie-hotels`, `friseure-kosmetik` → `friseure-kosmetik`, `immobilienmakler` → `immobilienmakler`, `/website-fuer/` → `/branchen/`). Ziel umstellen und als echte 301 in `.htaccess` (Technik-Agent).
