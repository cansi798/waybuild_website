# hreflang und Sprachfassungen webgold.io (30.11.2026)

- **Status:** completed (lokal, Scratch-Build geprüft; kein Live-Abruf)
- **Owner:** SEO-Agent Technik
- **Einzige Quelle der Zuordnung:** `PFAD_PAARE` in `src/config/i18n.ts`. Dieselbe Liste nutzt der Sprachumschalter (`src/components/en/Sprachwahl.astro` → `umschaltZiel()`/`entsprechung()`) und BaseLayout (`alternativen()`) für hreflang. Keine zweite Liste angelegt.

## 1. Locale-Modell
| Sprache | Präfix | hreflang | og:locale | JSON-LD inLanguage |
|---|---|---|---|---|
| Deutsch (Standard, x-default) | ohne | `de` | de_DE | de-DE |
| Englisch | `/en/` | `en` | en_GB | en-GB |

Sprachcodes ohne Region sind gewollt: die deutsche Fassung richtet sich an DE/AT/CH, die englische an internationale B2B-Kunden; Preise in beiden Fassungen gleich (EUR netto).

## 2. Cluster (echte 1:1-Gegenstücke)
| Seitenzweck | DE (x-default) | EN | indexierbar |
|---|---|---|---|
| Start | `/` | `/en/` | ja |
| Preise | `/preise/` | `/en/pricing/` | ja |
| Leistungen | `/leistungen/` | `/en/services/` | ja |
| Über uns | `/ueber-uns/` | `/en/about/` | ja |
| Kontakt | `/kontakt/` | `/en/contact/` | ja |
| Branchen | `/branchen/` | `/en/industries/` | ja |
| Danke | `/danke/` | `/en/thanks/` | **nein (noindex)** |

Seiten ohne Gegenstück (z. B. `/leistungen/website/`, Branchen-Einzelseiten, Ratgeber, Blog, /fragen/) bekommen **kein** hreflang. Der Sprachumschalter führt dort über `NAEHE_EN` auf eine thematisch nahe Seite – das ist bewusst **kein** hreflang, weil nicht 1:1.

## 3. Befund vor der Änderung
- Die sechs indexierbaren Paare waren vollständig: Selbstreferenz, Gegenstück, x-default auf DE, absolute https-URLs mit Slash, Canonical = hreflang-Ziel.
- Fehler (gemessen mit `analyse.mjs`): Das Paar `/danke/` ↔ `/en/thanks/` trug hreflang, obwohl beide noindex sind. Wirkungslos, erzeugt aber Fehlermeldungen in Prüfwerkzeugen („hreflang-Ziel ist noindex“, 6 Meldungen).

## 4. Änderung
`BaseLayout.astro`: `sprachFassungen` ist auf noindex-Seiten und im Vorschau-Build leer → kein hreflang und kein `og:locale:alternate`. Das Paar bleibt in `PFAD_PAARE`, damit der Sprachumschalter auf der Danke-Seite weiter die Entsprechung findet.

## 5. Prüfung (Scratch-Build, `pruefung.mjs` + `analyse.mjs`)
- Genau 12 Seiten tragen hreflang (die 6 indexierbaren Paare), je 3 Einträge (de, en, x-default=DE).
- Reziprozität: jede Annotation zeigt auf eine Seite, die zurückverweist; jedes Ziel ist indexierbar und hat ein Canonical identisch zur hreflang-URL. Ergebnis: 0 Probleme (vorher 6).
- `<html lang>`: DE-Seiten `de`, `/en/`-Seiten `en` (auch über `scripts/seo-audit.mjs` geprüft).
- Sitemap: alle 6 EN-Seiten enthalten; `/en/thanks/` ausgeschlossen.

## 6. Grenzen und nächster Schritt
- Kein `xhtml:link` in der Sitemap (Begründung in technical-audit.md 2.3): HTML-Annotationen reichen, eine zweite Methode verdoppelt die Pflege.
- Reader-Fit: Die EN-Seiten verweisen bei Rechtstexten auf die deutschen Fassungen („The German version is legally binding“) – das ist offen gekennzeichnet; keine Locale-Weiterleitung nach Browsersprache (gut so).
- Neue Sprachpaare nur in `PFAD_PAARE` ergänzen; `pruefung.mjs` erwartet derzeit genau 6 Paare und müsste dann angepasst werden.
- Nach Upload: Beobachtung über die URL-Prüfung der Search Console für /en/ und /en/pricing/ (erkannte Sprachfassungen, gewähltes Canonical). Keine Ranking-Zusage.
- Rollback: eine Zeile in BaseLayout (`sprachFassungen`) zurücksetzen.
