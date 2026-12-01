// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { satteri } from '@astrojs/markdown-satteri';
import { tabellenPlugin } from './src/lib/markdown-tabellen.mjs';
import { basisLinksPlugin } from './src/lib/markdown-basislinks.mjs';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// Blog-Entwürfe (draft: true im Frontmatter) nicht in die Sitemap (Jamil #5264: Entwürfe nur zum Gegenlesen)
const blogDir = new URL('./src/content/blog/', import.meta.url);
const blogEntwuerfe = existsSync(blogDir)
  ? readdirSync(blogDir).filter((f) => f.endsWith('.md') && /^draft:\s*true\s*$/m.test(readFileSync(new URL(f, blogDir), 'utf8').split(/^---\s*$/m)[1] ?? '')).map((f) => f.replace(/\.md$/, ''))
  : [];

// Standard = Live-Version für den eigenen Server (webgold.io, Pfad "/").
// Die GitHub-Pages-VORSCHAU setzt SITE, BASE und PUBLIC_PREVIEW=true im Workflow.
const site = process.env.SITE ?? 'https://webgold.io';
const base = process.env.BASE ?? '/';

// Weiterleitungsseiten gelöschter Adressen nie in die Sitemap (Jamil, Talk qh87y3sj #5322, Q6/Q7): alte Leistungsseiten
// (gleiche Liste wie ALT_WEITERLEITUNGEN in src/config/leistungen-neu.ts) und alle Adressen unter /website-fuer/.
const altLeistungen = ['business-website', 'online-shop', 'landingpage', 'website-relaunch', 'betreuung-pflege',
  'individuelle-software', 'software-webentwicklung', 'nextcloud', 'cloud-it', 'wettbewerbsanalyse', 'abo-wartung', 'social-media'];

// Sitemap-lastmod nur, wo ein echtes Datum vorliegt (SEO-Technik 30.11.2026): Ratgeber/Blog aus dem Frontmatter
// (`aktualisiert`, sonst `datum`/`date`, gleiche Werte wie „Stand“ und dateModified im Artikel). Vorher bekam jede URL die Build-Zeit
// als lastmod – das ist kein Änderungsdatum, Suchmaschinen ignorieren solche Werte. Übrige Seiten: ohne lastmod.
/** @type {Map<string, string>} Pfad ohne BASE (/ratgeber/<id>/) → ISO-Datum */
const artikelStand = new Map();
for (const [ordner, feld] of [['ratgeber', 'datum'], ['blog', 'date']]) {
  const dir = new URL(`./src/content/${ordner}/`, import.meta.url);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const kopf = readFileSync(new URL(f, dir), 'utf8').split(/^---\s*$/m)[1] ?? '';
    const wert = kopf.match(/^aktualisiert:\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})/m)?.[1] ?? kopf.match(new RegExp(`^${feld}:\\s*['"]?([0-9]{4}-[0-9]{2}-[0-9]{2})`, 'm'))?.[1];
    if (wert) artikelStand.set(`/${ordner}/${f.replace(/\.md$/, '')}/`, new Date(wert).toISOString());
  }
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    // React nur für die 3D-Bühne der zweiten Startseite /neu/ (three.js); alle anderen Seiten bleiben ohne React
    react({ include: ['**/components/neu/**'] }),
    sitemap({
      // lastmod nur für Artikel mit Frontmatter-Datum (siehe artikelStand oben)
      serialize: (item) => {
        const pfad = new URL(item.url).pathname.slice(base.replace(/\/+$/, '').length) || '/';
        const stand = artikelStand.get(pfad);
        return stand ? { ...item, lastmod: stand } : item;
      },
      // Rechtstexte, interne Seiten und 404 nicht in die Sitemap
      filter: (page) => !/\/(impressum|datenschutz|agb|404|checkliste|danke|referenzen|warum-waybuild|grafik-test|en\/thanks)\/?$/.test(page)
        && !new URL(page).pathname.startsWith(`${base.replace(/\/+$/, '')}/neu/`) // zweite Startseite /neu/: nicht in die Sitemap
        && !new URL(page).pathname.startsWith(`${base.replace(/\/+$/, '')}/geschichte/`) // Entwurf /geschichte/ (noindex): nicht in die Sitemap
        && !/\/website-fuer\//.test(page)
        && !blogEntwuerfe.some((id) => page.replace(/\/$/, '').endsWith(`/blog/${id}`))
        && !altLeistungen.some((slug) => page.replace(/\/$/, '').endsWith(`/leistungen/${slug}`)),
    }),
  ],
  // Ratgeber-Tabellen: per Tastatur erreichbarer Scroll-Bereich + Name für leere Kopfzellen (Jamil, Talk qh87y3sj #5215)
  // (satteri() ist Astros Standard-Prozessor; hier nur um das Tabellen-Plugin ergänzt)
  // Basis-Pfad vor internen Markdown-Links (Leistungsseiten, Jamil #5274/#5276)
  markdown: { processor: satteri({ hastPlugins: [tabellenPlugin, basisLinksPlugin(base)] }) },
  // CSS bleibt im HTML (kein zusätzlicher, blockierender CSS-Request beim ersten Aufruf). Gemessen 22.11.2026:
  // 'auto' lagert ~185 KB CSS aus, verschlechtert aber das LCP beim Erstbesuch mobil um ~150–300 ms → bewusst 'always'.
  build: { inlineStylesheets: 'always' },
  // Astro-Prefetch (prefetchAll, hover) bewusst AUS: getestet 22.11.2026, das zusätzliche Modul-Skript kostet mobil
  // ~150 ms FCP beim Erstaufruf (Lighthouse, 3 Läufe je Seite); der Gewinn beim Weiterklicken wiegt das nicht auf.
});
