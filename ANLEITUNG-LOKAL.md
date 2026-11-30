# webgold Website – lokal weiterarbeiten

Vollständiges Projekt (Quellcode mit ganzem Git-Verlauf), Stand 30.11.2026, Branch `main`.
Nicht enthalten: `node_modules` und gebaute Ordner (`dist…`) – die entstehen neu.

## Voraussetzungen
Node.js 22 (https://nodejs.org) und Git

## Starten
```
npm install
npm run dev
```
Die Vorschau zeigt die Adresse im Terminal an (meist http://localhost:4321/).

## Bauen
`npm run build` → fertige Seite in `dist/` (Live-Domain steht in astro.config.mjs / README).

## Git
Remote: https://github.com/cansi798/waybuild_website.git – Branch `main` ist der Arbeitsstand.
Wenn du Änderungen per `git push` hochlädst, arbeitet Jan danach auf deinem Stand weiter.
