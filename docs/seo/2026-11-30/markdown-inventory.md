# Markdown-Inventar webgold.io (30.11.2026)

- Status: completed (lokal im Scratch-Build geprüft; Live-Auslieferung noch nicht verifiziert)
- Owner: SEO-Agent Markdown (Lane „Öffentliche Markdown-Wissensfläche + llms.txt + Sitemap + Seitenarchitektur“)
- Quelle: Astro-Build derselben Revision in den Scratch-Ordner (`astro build --outDir …/scratchpad/seo-md-dist`), Inventar vor dem Postbuild erhoben; erzeugt mit `scripts/markdown-export.mjs`
- Nächster Schritt: [markdown-delivery.md](markdown-delivery.md) (Auslieferung, Review je Seite), danach Live-Prüfung nach dem echten Build/Upload

## Methode und Ergebnis

- Inventar = jede gebaute `index.html` unter dem Ausgabeordner (alle Astro-Routen inkl. `/en/`), abgeglichen mit `sitemap-0.xml` und dem internen Link-Graphen ([architecture.md](architecture.md)).
- Regel „indexierbar“: `<meta name="robots">` ohne `noindex` **und** `<link rel="canonical">` = eigene URL. Das Exportskript wendet genau diese Regel bei jedem Build an; es gibt keine handgepflegte Liste.
- Ergebnis: **80 gebaute Seiten-URLs** (zzgl. `404.html`) → **50 veröffentlicht** (44 de, 6 en) mit je einer `.md`, **30 ausgeschlossen** (alle noindex; davon 4 löscht der Postbuild ohnehin aus dem Live-Paket: `/checkliste/`, `/neu/`, `/geschichte/`, `/grafik-test/`).
- Abgleich: die 50 veröffentlichten URLs sind exakt die 50 `<loc>` der XML-Sitemap (keine fehlt, keine zusätzlich). Das Skript bricht den Build ab, wenn eine Sitemap-URL ohne `.md` bleibt.
- Impressum, Datenschutz, AGB: geprüft – auf den Seiten selbst `noindex` (Seiten-Entscheidung, nicht dieser Lane) und nicht in der XML-Sitemap → nicht gespiegelt. Folge: Laufzeit/Kündigung stehen in der Markdown-Fläche über `/preise/` und `/fragen/` (dort sichtbar und gleichlautend), nicht über die AGB. Wenn die Rechtstexte später indexierbar werden, erzeugt der Export sie automatisch mit.
- Blog-Entwürfe (`draft: true`) sind noindex und würden automatisch ausgeschlossen; aktuell gibt es keine.
- Vollständigkeit: complete für alle von Astro gebauten Routen dieser Revision. Nicht abgedeckt: Dateien ohne HTML-Seite (PDF/Bilder) – es gibt keine verlinkten Dokumente, die eine eigene Antwort tragen.

## Veröffentlicht (50)

| # | URL | Sprache | Disposition | Markdown | Thema | Wörter |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | https://webgold.io/ | de | veröffentlichen | /index.md | Unternehmen & Kontakt | 1180 |
| 2 | https://webgold.io/beispiele/ | de | veröffentlichen | /beispiele/index.md | Unternehmen & Kontakt | 817 |
| 3 | https://webgold.io/blog/ | de | veröffentlichen | /blog/index.md | Ratgeber & Wissen | 134 |
| 4 | https://webgold.io/blog/ki-suche-kleine-unternehmen/ | de | veröffentlichen | /blog/ki-suche-kleine-unternehmen/index.md | Ratgeber & Wissen | 537 |
| 5 | https://webgold.io/blog/warum-websites-im-abo/ | de | veröffentlichen | /blog/warum-websites-im-abo/index.md | Ratgeber & Wissen | 501 |
| 6 | https://webgold.io/branchen/ | de | veröffentlichen | /branchen/index.md | Branchen | 233 |
| 7 | https://webgold.io/branchen/fitness-studios/ | de | veröffentlichen | /branchen/fitness-studios/index.md | Branchen | 516 |
| 8 | https://webgold.io/branchen/friseure-kosmetik/ | de | veröffentlichen | /branchen/friseure-kosmetik/index.md | Branchen | 514 |
| 9 | https://webgold.io/branchen/gastronomie-hotels/ | de | veröffentlichen | /branchen/gastronomie-hotels/index.md | Branchen | 529 |
| 10 | https://webgold.io/branchen/handwerk/ | de | veröffentlichen | /branchen/handwerk/index.md | Branchen | 551 |
| 11 | https://webgold.io/branchen/immobilienmakler/ | de | veröffentlichen | /branchen/immobilienmakler/index.md | Branchen | 518 |
| 12 | https://webgold.io/branchen/industrie-mittelstand/ | de | veröffentlichen | /branchen/industrie-mittelstand/index.md | Branchen | 535 |
| 13 | https://webgold.io/branchen/kanzleien-steuerberater/ | de | veröffentlichen | /branchen/kanzleien-steuerberater/index.md | Branchen | 526 |
| 14 | https://webgold.io/branchen/kfz-werkstaetten/ | de | veröffentlichen | /branchen/kfz-werkstaetten/index.md | Branchen | 538 |
| 15 | https://webgold.io/branchen/pflegedienste/ | de | veröffentlichen | /branchen/pflegedienste/index.md | Branchen | 522 |
| 16 | https://webgold.io/branchen/praxen/ | de | veröffentlichen | /branchen/praxen/index.md | Branchen | 521 |
| 17 | https://webgold.io/fragen/ | de | veröffentlichen | /fragen/index.md | Ratgeber & Wissen | 1577 |
| 18 | https://webgold.io/kontakt/ | de | veröffentlichen | /kontakt/index.md | Unternehmen & Kontakt | 98 |
| 19 | https://webgold.io/leistungen/ | de | veröffentlichen | /leistungen/index.md | Leistungen Website | 301 |
| 20 | https://webgold.io/leistungen/ablaeufe/ | de | veröffentlichen | /leistungen/ablaeufe/index.md | Leistungen Website | 437 |
| 21 | https://webgold.io/leistungen/anfragen/ | de | veröffentlichen | /leistungen/anfragen/index.md | Leistungen Website | 440 |
| 22 | https://webgold.io/leistungen/auftritt/ | de | veröffentlichen | /leistungen/auftritt/index.md | Leistungen Website | 434 |
| 23 | https://webgold.io/leistungen/auswertung/ | de | veröffentlichen | /leistungen/auswertung/index.md | Leistungen Website | 415 |
| 24 | https://webgold.io/leistungen/betreuung/ | de | veröffentlichen | /leistungen/betreuung/index.md | Leistungen Website | 413 |
| 25 | https://webgold.io/leistungen/bewertungen/ | de | veröffentlichen | /leistungen/bewertungen/index.md | Leistungen Website | 407 |
| 26 | https://webgold.io/leistungen/google-profil/ | de | veröffentlichen | /leistungen/google-profil/index.md | Leistungen Website | 447 |
| 27 | https://webgold.io/leistungen/inhalte/ | de | veröffentlichen | /leistungen/inhalte/index.md | Leistungen Website | 419 |
| 28 | https://webgold.io/leistungen/nachfassen/ | de | veröffentlichen | /leistungen/nachfassen/index.md | Leistungen Website | 388 |
| 29 | https://webgold.io/leistungen/software/ | de | veröffentlichen | /leistungen/software/index.md | Individuelle Software | 493 |
| 30 | https://webgold.io/leistungen/suchmaschinen-optimierung/ | de | veröffentlichen | /leistungen/suchmaschinen-optimierung/index.md | Leistungen Website | 516 |
| 31 | https://webgold.io/leistungen/terminbuchung/ | de | veröffentlichen | /leistungen/terminbuchung/index.md | Leistungen Website | 406 |
| 32 | https://webgold.io/leistungen/website/ | de | veröffentlichen | /leistungen/website/index.md | Leistungen Website | 445 |
| 33 | https://webgold.io/preise/ | de | veröffentlichen | /preise/index.md | Preise & Laufzeit | 1255 |
| 34 | https://webgold.io/ratgeber/ | de | veröffentlichen | /ratgeber/index.md | Ratgeber & Wissen | 182 |
| 35 | https://webgold.io/ratgeber/it-wartungsvertrag-worauf-achten/ | de | veröffentlichen | /ratgeber/it-wartungsvertrag-worauf-achten/index.md | Ratgeber & Wissen | 913 |
| 36 | https://webgold.io/ratgeber/nextcloud-statt-microsoft-365/ | de | veröffentlichen | /ratgeber/nextcloud-statt-microsoft-365/index.md | Ratgeber & Wissen | 1007 |
| 37 | https://webgold.io/ratgeber/was-kostet-eine-website/ | de | veröffentlichen | /ratgeber/was-kostet-eine-website/index.md | Ratgeber & Wissen | 592 |
| 38 | https://webgold.io/ratgeber/was-kostet-individuelle-software/ | de | veröffentlichen | /ratgeber/was-kostet-individuelle-software/index.md | Ratgeber & Wissen | 859 |
| 39 | https://webgold.io/ratgeber/website-mieten-oder-kaufen/ | de | veröffentlichen | /ratgeber/website-mieten-oder-kaufen/index.md | Ratgeber & Wissen | 709 |
| 40 | https://webgold.io/ratgeber/wordpress-oder-individuelle-website/ | de | veröffentlichen | /ratgeber/wordpress-oder-individuelle-website/index.md | Ratgeber & Wissen | 571 |
| 41 | https://webgold.io/so-kann-es-laufen/ | de | veröffentlichen | /so-kann-es-laufen/index.md | Unternehmen & Kontakt | 394 |
| 42 | https://webgold.io/ueber-uns/ | de | veröffentlichen | /ueber-uns/index.md | Unternehmen & Kontakt | 659 |
| 43 | https://webgold.io/warum-wir/ | de | veröffentlichen | /warum-wir/index.md | Unternehmen & Kontakt | 388 |
| 44 | https://webgold.io/wissen/ | de | veröffentlichen | /wissen/index.md | Ratgeber & Wissen | 179 |
| 45 | https://webgold.io/en/ | en | veröffentlichen | /en/index.md | English | 793 |
| 46 | https://webgold.io/en/about/ | en | veröffentlichen | /en/about/index.md | English | 276 |
| 47 | https://webgold.io/en/contact/ | en | veröffentlichen | /en/contact/index.md | English | 96 |
| 48 | https://webgold.io/en/industries/ | en | veröffentlichen | /en/industries/index.md | English | 275 |
| 49 | https://webgold.io/en/pricing/ | en | veröffentlichen | /en/pricing/index.md | English | 801 |
| 50 | https://webgold.io/en/services/ | en | veröffentlichen | /en/services/index.md | English | 358 |

## Ausgeschlossen (30, privat – nicht in öffentlichen Karten)

Zusätzlich ausgeschlossen: `/404.html` (Fehlerseite, kein Ordner-Index, noindex).

| # | Pfad | Disposition | Grund |
| --- | --- | --- | --- |
| 1 | /agb/ | ausgeschlossen | noindex; Rechtstext, bewusst noindex (Seiten-Entscheidung), nicht in XML-Sitemap |
| 2 | /checkliste/ | ausgeschlossen | noindex |
| 3 | /danke/ | ausgeschlossen | noindex; Bestätigungsseite nach Formularversand |
| 4 | /datenschutz/ | ausgeschlossen | noindex; Rechtstext, bewusst noindex (Seiten-Entscheidung), nicht in XML-Sitemap |
| 5 | /en/thanks/ | ausgeschlossen | noindex; Bestätigungsseite nach Formularversand |
| 6 | /geschichte/ | ausgeschlossen | noindex |
| 7 | /grafik-test/ | ausgeschlossen | noindex |
| 8 | /impressum/ | ausgeschlossen | noindex; Rechtstext, bewusst noindex (Seiten-Entscheidung), nicht in XML-Sitemap |
| 9 | /leistungen/abo-wartung/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 10 | /leistungen/betreuung-pflege/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 11 | /leistungen/business-website/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 12 | /leistungen/cloud-it/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 13 | /leistungen/individuelle-software/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 14 | /leistungen/landingpage/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 15 | /leistungen/nextcloud/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 16 | /leistungen/online-shop/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 17 | /leistungen/social-media/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 18 | /leistungen/software-webentwicklung/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 19 | /leistungen/website-relaunch/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 20 | /leistungen/wettbewerbsanalyse/ | ausgeschlossen | noindex; Weiterleitungsseite gelöschter Leistungsseite (09.11.2026) |
| 21 | /neu/ | ausgeschlossen | noindex |
| 22 | /referenzen/ | ausgeschlossen | noindex; Weiterleitungsseite alter Adresse |
| 23 | /warum-waybuild/ | ausgeschlossen | noindex; Weiterleitungsseite alter Adresse |
| 24 | /website-fuer/arztpraxen/ | ausgeschlossen | noindex; Weiterleitungsseite (Meta-Refresh) alter Branchen-Adresse |
| 25 | /website-fuer/friseure-kosmetik/ | ausgeschlossen | noindex; Weiterleitungsseite (Meta-Refresh) alter Branchen-Adresse |
| 26 | /website-fuer/gastronomie/ | ausgeschlossen | noindex; Weiterleitungsseite (Meta-Refresh) alter Branchen-Adresse |
| 27 | /website-fuer/handwerker/ | ausgeschlossen | noindex; Weiterleitungsseite (Meta-Refresh) alter Branchen-Adresse |
| 28 | /website-fuer/immobilienmakler/ | ausgeschlossen | noindex; Weiterleitungsseite (Meta-Refresh) alter Branchen-Adresse |
| 29 | /website-fuer/ | ausgeschlossen | noindex; Weiterleitungsseite (Meta-Refresh) alter Branchen-Adresse |
| 30 | /website-fuer/kanzleien/ | ausgeschlossen | noindex; Weiterleitungsseite (Meta-Refresh) alter Branchen-Adresse |

Hinweis: Nr. 2, 6, 7, 21 entfernt `scripts/postbuild.mjs` vor dem Export aus dem Live-Paket; im Live-Build tauchen sie daher gar nicht auf.
