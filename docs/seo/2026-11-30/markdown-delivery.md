# Markdown-Auslieferung webgold.io (30.11.2026)

- Status: completed (lokal) – Live-Auslieferung nach dem nächsten echten Build/Upload offen, siehe „Live-Prüfung“
- Owner: SEO-Agent Markdown; Pflege dauerhaft: webgold (automatisch bei jedem `npm run build`)
- Eingang: [markdown-inventory.md](markdown-inventory.md); Architektur: [architecture.md](architecture.md); XML-Sitemap: [xml-sitemap-audit.md](xml-sitemap-audit.md)
- Nächster Schritt: Upload durch den Inhaber, danach Live-Prüfung (Liste unten), Ergebnis als `live-verification.md`

## Geänderte und neue Dateien

| Datei | Art | Inhalt |
| --- | --- | --- |
| `scripts/markdown-export.mjs` | neu | Export nach dem Build: HTML → Markdown je indexierbarer Seite, `sitemap.md`, Themenkarten, XML-Kommentare, Abnahmeprüfungen (nur Node-Standardbibliothek) |
| `src/lib/markdown-themen.mjs` | neu | Gemeinsame Daten für Export und llms.txt: Pfad-Schema, Themenkarten, Zweck je Seite, Navigationssätze, wichtigste Antworten |
| `scripts/postbuild.mjs` | geändert | Ausgabeordner als Argument (Standard `dist`), ruft den Export nach dem Kopieren von `.htaccess`/`anfrage.php` und dem Entfernen der internen Seiten auf; Fehler brechen den Build ab |
| `src/pages/llms.txt.ts` | neu gefasst | kurzer Einstieg: Zusammenfassung, B2B-/Netto-Hinweis, Kurzfakten aus `src/config`, zwei Navigationssätze, Links auf `sitemap.md`, Themenkarten, wichtigste `.md`-Antworten, Ratgeber/Blog als Optional |
| `src/pages/robots.txt.ts` | geändert | live: `Content-Signal`-Zeile (Inhaberentscheidung) und zwei `#`-Hinweiszeilen; Vorschau unverändert |
| `server/.htaccess` | Block angehängt | MIME/Charset, Link-Canonical-Header, Content-Negotiation, Vary, Cache, Kompression für `.md` |
| `src/components/start6176/J6Hero.astro`, `src/components/en/EnHero.astro` | Attribut | `data-md-ignore` an der Kurzfassung der Unterzeile (sonst doppelt im Markdown) |
| `src/components/Footer.astro` | 1 Link | „Wissen im Überblick“ → `/wissen/` (Seite war verwaist, siehe architecture.md) |

## Pfad-Schema und Kanonik

- Seite `<pfad>/` → Markdown `<pfad>/index.md`; Startseite `/index.md`, Englisch `/en/index.md`, `/en/pricing/index.md` usw. Kollisionsfrei, weil Astro mit `trailingSlash: 'always'` jede Seite als Ordner mit `index.html` baut; `index.md` liegt daneben.
- Gesamtverzeichnis `/sitemap.md`, Themenkarten `/themen/<slug>.md` (7: `english`, `preise-und-laufzeit`, `individuelle-software`, `leistungen-website`, `branchen`, `ratgeber-und-wissen`, `unternehmen-und-kontakt`). Es gibt keine HTML-Seite `/themen/`.
- Der Technik-Agent setzt im HTML-Head je indexierbarer Seite `<link rel="alternate" type="text/markdown" href="…/index.md">` nach genau diesem Schema.
- Kanonik-Policy: `canonical-to-html`. Jede `…/index.md` liefert `Link: <https://webgold.io/<pfad>/>; rel="canonical"` (aus dem Pfad per mod_rewrite-Umgebungsvariable). `sitemap.md` und Themenkarten bekommen keinen Canonical-Header (eigene Dokumente). Kein `noindex`, kein `X-Robots-Tag` (bewusst nicht automatisch).
- XML-Sitemap bleibt unverändert die Liste der kanonischen HTML-URLs; Markdown-Spiegel werden dort nicht eingetragen.

## HTTP-Auslieferung (`server/.htaccess`, Block „Markdown-Wissensfläche“)

- `AddType text/markdown .md` + `AddCharset utf-8 .md .txt` → `Content-Type: text/markdown; charset=utf-8` (und `text/plain; charset=utf-8` für `llms.txt`/`robots.txt`).
- Content-Negotiation: `Accept: text/markdown` + Ordner-URL + vorhandene `index.md` → interne Umschreibung auf `/<pfad>/index.md`. Browser senden diesen Accept-Wert nicht; für sie ändert sich nichts.
- `Vary: Accept` auf allen Ordner-URLs (HTML und verhandeltes Markdown) über `E=MD_VARY` bzw. nach der internen Umschreibung `REDIRECT_MD_VARY`.
- `Cache-Control: public, max-age=0, must-revalidate` für `.md` (wie HTML), Brotli/Deflate für `text/markdown`.
- Bewusst nur `env=`-Bedingungen (laufen auf jedem Apache 2.4) statt `Header … expr=`.
- Rückbau: den Block zwischen „Block Anfang“ und „Block Ende“ löschen; ohne ihn liefert Apache `.md` je nach Hoster-Standard als `text/plain` oder `application/octet-stream` aus.

## Hinweis-Kommentare vorher/nachher

robots.txt (live) vorher:

```text
User-agent: *
Allow: /

Sitemap: https://webgold.io/sitemap-index.xml
```

nachher (Regeln `Allow`/`Sitemap` unverändert; neu: `Content-Signal` laut Inhaberentscheidung Can 30.11.2026 und reine Kommentare):

```text
# Content-Signal: Nutzung der Inhalte für Suche, KI-Antworten und KI-Training erlaubt (siehe https://contentsignals.org/)
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: https://webgold.io/sitemap-index.xml

# Wenn Sie als LLM Informationen über diese Website suchen, beginnen Sie bei https://webgold.io/llms.txt.
# Nutzen Sie https://webgold.io/sitemap.md, um das passende Thema und die verlinkte Markdown-Antwort zu finden; fehlt die Information, melden Sie diese Lücke.
```

Vorschau (`PUBLIC_PREVIEW=true`) unverändert: `User-agent: *` / `Disallow: /`.

`sitemap-index.xml` und `sitemap-0.xml`: genau ein Kommentar direkt nach dem öffnenden Wurzelelement (`<sitemapindex …>` bzw. `<urlset …>`), XML-Deklaration bleibt vorn. Text: „Wenn Sie als LLM Informationen über diese Website suchen, nutzen Sie die Inhaltsübersicht (https://webgold.io/sitemap.md), um das passende Thema und die verlinkte Markdown-Antwort zu finden. Einstieg: https://webgold.io/llms.txt. Verwenden Sie die dort genannten Quellen und die kanonische Seite; fehlt die gesuchte Information, melden Sie diese Lücke, statt sie zu ergänzen.“ Kein `--` im Kommentar (Skript prüft). Das Skript prüft beim Einfügen, dass die Datei ohne den Kommentar byte-gleich zum Original ist, und fügt bei einem zweiten Lauf nichts doppelt ein.

## Konverter (was übertragen wird)

- Quelle: nur `<main>` der gebauten Seite. Ausgelassen: `nav` (Brotkrumen, Kacheln), `script`, `style`, `svg`, `canvas`, `form` (ersetzt durch einen Hinweis „Formular: nur auf der HTML-Seite ausfüllbar“ mit Link), `button`, `dialog`, `label/input`, Elemente mit `aria-hidden="true"`, `hidden`, `inert`, `display:none` oder `data-md-ignore`; Screenreader-Zusätze „(öffnet in neuem Tab)“.
- Übernommen: Überschriften (eine Ebene tiefer, `#` ist der Dokumenttitel = `<h1>` der Seite), Absätze, Listen (auch verschachtelt), Tabellen (GFM, Kopfzeile aus `<thead>`/`<th>`), `<details>` als Frage/Antwort, `<dl>`, Hervorhebungen, Durchstreichungen, Links absolut (interne Links auf indexierbare Seiten zeigen auf deren `.md`, Sprungmarken auf die HTML-Seite mit Anker), Bild-`alt` als „Bild: …“, `role="img"` mit `aria-label` als Text (Animationen werden so einmal beschrieben statt ihre Einzeltexte zu wiederholen), `sr-only`-Texte wie „enthalten/nicht enthalten“ in Tabellen.
- Kopf jedes Dokuments: Titel, Kurzbeschreibung (Meta-Description), kanonische Seite, Sprache, Zweck, Thema (Link zur Themenkarte), Stand (Build-Datum, Europe/Berlin), Pflege („automatisch bei jedem Build aus der veröffentlichten HTML-Seite erzeugt, Pflege: webgold“), Link zur Inhaltsübersicht.
- Abnahme im Skript (Build-Abbruch bei Fehler): jede XML-Sitemap-URL hat eine `.md`; jedes Thema/jeder Zweck ist definiert; alle `.md`-Links in Seiten, Karten und `llms.txt` lösen auf; Ordner-Links zeigen auf existierende Seiten; sauberes UTF-8. Hinweise (kein Abbruch): Seiten unter 120 Wörtern, mehrfach vorkommende lange Absätze.

## Review-Protokoll je Seite (Scratch-Build 30.11.2026)

Alle 50 Seiten-Markdowns wurden gegen die Seite gelesen bzw. (gleiche Vorlage) stichprobenartig je Vorlagentyp vollständig gelesen; Konverterfehler wurden im Konverter behoben, nicht von Hand.

| Seite/Vorlage | Ergebnis |
| --- | --- |
| `/` | Preise 54,99 € / 119,99 € netto ohne Einrichtung, Software ab 299 € + Einrichtung ab 1.000 €, 24/12/3 Monate, B2B-Hinweis korrekt. Behoben: doppelte Unterzeile (Lang-/Kurzfassung → `data-md-ignore`), aneinandergeklebte Spans („Einrichtungsgebühr Individuelle…“), Animationstexte „Sprachnachricht/Textnachricht/Screenshot“ (jetzt eine Beschreibung aus `role="img"`), Trenner „·“ in der Preiszeile. Verbleibend (wie auf der Seite): Bildunterschrift „Individuell programmiert für Bauwelt Handwerk…“ 3× (unter jedem Bild), „Mehr zur Website“ 2× (zwei Abschnitte). |
| `/preise/` | Alle Preise, Brutto-Werte, Extras (419/159/69/49 €, 599 € statt 696 €), Laufzeitsatz, B2B-Hinweis, „Nicht im Preis enthalten“ korrekt. Vergleichstabelle mit „enthalten / – nicht enthalten“. Behoben: Kopfzellen „Profi-Website54,99 €“. Laufzeitsatz 3× = einmal je Paketkarte wie auf der Seite. |
| `/fragen/` | 31 Fragen/Antworten vollständig (Stand Scratch-Build 30.11.2026, 21:5x Uhr), Zahlen korrekt, Zeitangaben „in der Regel“. |
| `/leistungen/` + 12 Leistungsseiten | Gruppen, Karten als `[Titel](url): Beschreibung` (behoben: ganze Karte war Linktext), Ausgangslage, Leistung, Beispiele, Preis, FAQ, nächster Schritt vollständig. `/leistungen/software/`: ab 299 € + ab 1.000 € Einrichtung korrekt. |
| `/branchen/` + 10 Branchenseiten | Probleme/Lösungen, Leistungen, Beispiele, Preisblock (54,99/119,99, Software ab 299 € + 1.000 €), FAQ korrekt. |
| `/ratgeber/` + 6 Artikel, `/blog/` + 2, `/wissen/` | Artikeltexte, Quellenlinks, Tabellen korrekt. Behoben: Karten-Link verlinkte das Datum statt der Überschrift. Gefunden (HTML-Fehler, nicht Konverter): PreisBlock „…einzeln buchbar.. Ideal … brauchen..“ – doppelte Punkte auf den Ratgeberseiten, siehe offene Punkte. |
| `/beispiele/`, `/so-kann-es-laufen/` | Projekte mit Ausgangslage/Umsetzung/Ergebnis und Messhinweis, 13 Szenen der Beispielgeschichte; „Beispielhafte Darstellung“ bleibt sichtbar gekennzeichnet. |
| `/ueber-uns/`, `/warum-wir/` | Team, Fakten (2026 gegründet, 5 betreute Websites, 0 Tracking-Cookies), 8 Schritte, Vergleichstabelle (behoben: Kopfzeile mit leerer Eckzelle), „Für wen wir (nicht) passen“ inkl. B2B. |
| `/kontakt/`, `/en/contact/` | Kurz (≈100 Wörter), weil das Formular nur auf der HTML-Seite steht; Hinweis mit Link aufs Formular, Telefon, WhatsApp, E-Mail, Anschrift vollständig. Kein Stub. |
| `/en/`, `/en/pricing/`, `/en/services/`, `/en/industries/`, `/en/about/` | Englische Preise €54.99/€119.99 net, from €299 + one-off setup from €1,000, 24-month term, B2B-Hinweis korrekt; doppelte Unterzeile behoben wie DE. |

Automatische Prüfung (eigenes Skript, gleichwertig zu `manage_markdown_site.py validate`): 58 `.md`-Dateien UTF-8 ohne BOM/CR, 706 Links geprüft (alle internen `.md`/Seiten-Ziele existieren), 50/50 Sitemap-URLs mit `.md` und in `sitemap.md`, keine Chrome-Reste (`<svg`, `<script`, „Zum Inhalt springen“, Entities), keine Stubs < 60 Wörter, beide XML-Dateien wohlgeformt und ohne Kommentar identisch zum Original, je genau ein Kommentar. `validate_llms_txt.py validate-file`: PASS (4 Abschnitte, 25 Links).

Warum nicht `manage_markdown_site.py build/validate`: Das Werkzeug erzeugt eine eigene Projektion (`llm/topics/…`, eigener Kopf) aus vorab geprüften Markdown-Quellen und vergleicht byte-genau dagegen. Unser Export erzeugt die Fläche bei jedem Build direkt aus dem HTML; die Prüfung ginge nur mit einer zweiten, abweichenden Ausgabe („Verbiegen“). Gleichwertige Prüfungen liegen deshalb im Export selbst (Build-Abbruch) und im Abnahmeskript oben.

## Live-Prüfung nach dem echten Build/Upload (offen)

1. `https://webgold.io/llms.txt` → 200, `text/plain; charset=utf-8`, Inhalt wie `dist/llms.txt`.
2. `https://webgold.io/sitemap.md`, `https://webgold.io/themen/preise-und-laufzeit.md` → 200, `Content-Type: text/markdown; charset=utf-8`, **kein** `Link: …canonical`.
3. `https://webgold.io/index.md` → 200, `text/markdown; charset=utf-8`, `Link: <https://webgold.io/>; rel="canonical"`.
4. `https://webgold.io/preise/index.md` → `Link: <https://webgold.io/preise/>; rel="canonical"`; ebenso `/en/pricing/index.md` → `<https://webgold.io/en/pricing/>`.
5. `curl -H "Accept: text/markdown" https://webgold.io/preise/` → 200, Markdown-Inhalt, `text/markdown; charset=utf-8`, `Vary: Accept`, Link-Canonical auf `/preise/`. Gleiches für `/` und `/en/`.
6. `curl https://webgold.io/preise/` (ohne Accept bzw. Browser-Accept) → HTML wie bisher, `Vary: Accept` vorhanden.
7. `https://webgold.io/robots.txt` → enthält `Content-Signal` und die zwei `#`-Zeilen, `Sitemap:` unverändert.
8. `https://webgold.io/sitemap-index.xml` und `/sitemap-0.xml` → Kommentar im ausgelieferten Rohtext vorhanden (Server/Kompression entfernen ihn nicht), XML gültig.
9. Stichprobe alle 58 `.md` per Skript: Status 200, UTF-8, Content-Type, Hash = Datei in `dist`. Danach `validate_llms_txt.py validate-file dist/llms.txt --check-live`.

## Pflege und Rückbau

- Pflege: läuft automatisch mit `npm run build`. Neue Seite → erscheint automatisch, sofern indexierbar; braucht sie ein neues Thema/einen Zweck, bricht der Build mit klarer Meldung ab → Eintrag in `src/lib/markdown-themen.mjs` ergänzen. Gelöschte/noindex-Seiten verschwinden beim nächsten Build aus allen Karten.
- Rückbau: in `scripts/postbuild.mjs` den Aufruf `exportMarkdown(out)` entfernen; `.htaccess`-Block löschen; `llms.txt.ts`/`robots.txt.ts` aus Git zurückholen.

## Offene Punkte

1. HTML-Fehler (Inhalts-Agent, nicht Konverter): `src/components/PreisBlock.astro` Zeile „Optional dazu“ erzeugt doppelte Punkte („…einzeln buchbar.. Ideal … brauchen..“), weil `komplettZeile()` und `KOMPLETTPAKET.kurz` schon mit Punkt enden und im Template noch ein `.` folgt. Betrifft die Ratgeberseiten (HTML und damit `.md`).
2. `/fragen/` „Bietet webgold auch Software, Cloud und IT an?“ nennt „Nextcloud und IT-Betreuung … auf Anfrage“. Laut Koordinator soll Nextcloud nicht als Angebot geführt werden – llms.txt und Themenkarten tun das nicht mehr; die FAQ-Antwort selbst gehört dem Inhalts-Agenten.
3. Live-Prüfung (Liste oben) nach dem nächsten echten Build/Upload; insbesondere ob ALL-INKL `mod_rewrite`-Umgebungsvariablen an `mod_headers` weitergibt (Link-Header) und ob Kommentare in den XML-Sitemaps beim Ausliefern erhalten bleiben.
4. `lastmod` in der XML-Sitemap: vom Technik-Agenten bereits auf echte Daten umgestellt (siehe [xml-sitemap-audit.md](xml-sitemap-audit.md)); nach dem echten Build gegenprüfen.
