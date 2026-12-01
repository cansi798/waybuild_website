// Nach dem Build: Server-Dateien in den Live-Build legen (nicht in die GitHub-Pages-Vorschau).
// Aufruf: node scripts/postbuild.mjs [ausgabeordner]   (Standard: dist, wie bei `npm run build`)
import { copyFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { exportMarkdown } from './markdown-export.mjs';

const out = process.argv[2] ?? 'dist';

if (process.env.PUBLIC_PREVIEW === 'true') {
  console.log('postbuild: Vorschau-Build – keine Server-Dateien, keine Markdown-Fassungen.');
} else {
  copyFileSync('server/.htaccess', join(out, '.htaccess'));
  // Formular-Versand (eigenes PHP-Skript statt Drittanbieter)
  copyFileSync('server/anfrage.php', join(out, 'anfrage.php'));
  // Interne Launch-Checkliste gehört nicht auf die öffentliche Domain
  rmSync(join(out, 'checkliste'), { recursive: true, force: true });
  // Zweite Startseite /neu/ ist nur Vorschau und gehört nicht ins Live-Paket
  rmSync(join(out, 'neu'), { recursive: true, force: true });
  // Entwurf /geschichte/ (noindex, nirgends verlinkt) ebenfalls nur in der Vorschau – keine ungeprüften Inhalte live (30.11.2026)
  rmSync(join(out, 'geschichte'), { recursive: true, force: true });
  rmSync(join(out, 'grafik-test'), { recursive: true, force: true }); // interne Vorschau der Motion-Grafiken (30.11.2026)
  console.log(`postbuild: ${out}/.htaccess und ${out}/anfrage.php hinzugefügt, interne Seiten entfernt.`);
  // Öffentliche Markdown-Wissensfläche (30.11.2026): <seite>/index.md, /sitemap.md, /themen/*.md, Hinweis-Kommentare in den
  // XML-Sitemaps. Bricht den Build bei Fehlern ab (fehlende .md zu einer Sitemap-URL, tote .md-Links in llms.txt).
  try {
    exportMarkdown(out);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
