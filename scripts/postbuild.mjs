// Nach dem Build: Server-Dateien nur im Live-Build behalten (nicht in der GitHub-Pages-Vorschau).
// public/.htaccess (einzige Quelle, seit 02.12.2026 statt server/.htaccess) kopiert Astro automatisch nach dist/.htaccess.
import { existsSync, rmSync } from 'node:fs';

if (process.env.PUBLIC_PREVIEW === 'true') {
  // GitHub Pages wertet .htaccess nicht aus; die Datei soll dort auch nicht öffentlich abrufbar sein.
  rmSync('dist/.htaccess', { force: true });
  console.log('postbuild: Vorschau-Build – keine Server-Dateien (.htaccess entfernt).');
} else {
  if (!existsSync('dist/.htaccess')) throw new Error('postbuild: dist/.htaccess fehlt (public/.htaccess wurde nicht kopiert).');
  // Interne Launch-Checkliste gehört nicht auf die öffentliche Domain
  rmSync('dist/checkliste', { recursive: true, force: true });
  // Zweite Startseite /neu/ ist nur Vorschau und gehört nicht ins Live-Paket
  rmSync('dist/neu', { recursive: true, force: true });
  // Designrichtungen A–C (Jamil 02.12.2026) sind nur Vorschau
  for (const d of ['design-a', 'design-b', 'design-c']) rmSync(`dist/${d}`, { recursive: true, force: true });
  console.log('postbuild: dist/.htaccess vorhanden, interne Checkliste und /neu/ entfernt.');
}
