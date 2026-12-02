# Web3Forms: Spamschutz (Stand 02.12.2026)

Alle Formulare (Kontaktseite `src/pages/kontakt.astro`, Startseite `src/components/start6176/J6Start.astro`,
Hero-Schnellstart `J6Hero.astro` über `SchnellFelder.astro`) senden per `fetch` an `https://api.web3forms.com/submit`.
Der Access-Key (`PUBLIC_WEB3FORMS_KEY`, GitHub-Variable `WEB3FORMS_KEY`) steht absichtlich im HTML. Deshalb kann ein Bot
auch direkt an Web3Forms senden und dabei alle Prüfungen im Browser umgehen (Sicherheitsprüfung 02.12.2026, Befund 3).

## Im Code umgesetzt

| Schutz | Wo | Wirkung |
|---|---|---|
| Honeypot `website` (Textfeld, versteckt) | alle Formulare | Browser-Skript bricht ab, wenn ausgefüllt |
| `botcheck` (Checkbox, versteckt, Web3Forms-Standardfeld) | alle Formulare | Browser-Skript bricht ab, wenn angehakt; Web3Forms lehnt Einsendungen mit angehaktem `botcheck` ab (fängt einfache Bots, die das HTML-Formular auslesen und direkt senden) |
| Pflichtfelder + Datenschutz-Häkchen | alle Formulare | nur im Browser geprüft |

## Muss im Web3Forms-Dashboard eingestellt werden (Can oder Jamil)

Das geht nicht über den Code, sondern nur im Konto unter https://web3forms.com (Zugang hat nur Can/Jamil):

1. **Domain-Beschränkung** (falls im Tarif enthalten): nur Einsendungen von der Live-Domain erlauben.
   Die Domain ist noch offen (webgold.io oder waybuild.de) – nach der Entscheidung eintragen, für die Vorschau ggf.
   zusätzlich `cansi798.github.io`.
2. **Captcha** (hCaptcha oder Cloudflare Turnstile) prüfen. Achtung: ein sichtbares Captcha bräuchte ein zusätzliches
   Skript von einem Drittanbieter. Das ändert die Datenschutzerklärung und die CSP in `public/.htaccess` (script-src,
   frame-src, connect-src) und ist eine Entscheidung für Can/Jamil.
3. **Benachrichtigung/Filter**: Spam-Filter im Dashboard aktiv lassen; bei Missbrauch den Access-Key rotieren
   (neuen Key als GitHub-Variable `WEB3FORMS_KEY` setzen, neu bauen).

## Test nach dem Einstellen

- Normales Absenden über die Seite → Mail kommt an, Weiterleitung auf `/danke/`.
- Direkter POST mit `"botcheck": true` an `https://api.web3forms.com/submit` → muss abgelehnt werden.
