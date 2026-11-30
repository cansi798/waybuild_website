// Nach dem Build: Server-Dateien in den Live-Build legen (nicht in die GitHub-Pages-Vorschau).
import { copyFileSync, rmSync } from 'node:fs';

if (process.env.PUBLIC_PREVIEW === 'true') {
  console.log('postbuild: Vorschau-Build – keine Server-Dateien.');
} else {
  copyFileSync('server/.htaccess', 'dist/.htaccess');
  // Formular-Versand (eigenes PHP-Skript statt Drittanbieter)
  copyFileSync('server/anfrage.php', 'dist/anfrage.php');
  // Interne Launch-Checkliste gehört nicht auf die öffentliche Domain
  rmSync('dist/checkliste', { recursive: true, force: true });
  // Zweite Startseite /neu/ ist nur Vorschau und gehört nicht ins Live-Paket
  rmSync('dist/neu', { recursive: true, force: true });
  // Entwurf /geschichte/ (noindex, nirgends verlinkt) ebenfalls nur in der Vorschau – keine ungeprüften Inhalte live (30.11.2026)
  rmSync('dist/geschichte', { recursive: true, force: true });
  rmSync('dist/grafik-test', { recursive: true, force: true }); // interne Vorschau der Motion-Grafiken (30.11.2026)
  console.log('postbuild: dist/.htaccess und dist/anfrage.php hinzugefügt, interne Checkliste entfernt.');
}
