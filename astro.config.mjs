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

// Sitemap-lastmod (SEO-Prüfung 02.12.2026, 3.5): NUR echte Inhaltsdaten (Blog `date`, Ratgeber `datum` im Frontmatter),
// kein Build-Datum für alle Seiten (Google ignoriert lastmod, wenn es bei jedem Build „neu“ ist). Andere Seiten ohne lastmod.
/** @param {string} ordner @param {string} feld @returns {Record<string, string>} */
const frontmatterDaten = (ordner, feld) => {
  const dir = new URL(`./src/content/${ordner}/`, import.meta.url);
  if (!existsSync(dir)) return {};
  return Object.fromEntries(readdirSync(dir).filter((f) => f.endsWith('.md')).flatMap((f) => {
    const fm = readFileSync(new URL(f, dir), 'utf8').split(/^---\s*$/m)[1] ?? '';
    const m = fm.match(new RegExp(`^${feld}:\\s*['"]?(\\d{4}-\\d{2}-\\d{2})`, 'm'));
    return m ? [[`${ordner}/${f.replace(/\.md$/, '')}`, m[1]]] : [];
  }));
};
const inhaltsDaten = { ...frontmatterDaten('blog', 'date'), ...frontmatterDaten('ratgeber', 'datum') };

// Standard = Live-Version für den eigenen Server (Hauptdomain webgold.io, Pfad "/"; Jamil 02.12.2026, „5a“).
// Die GitHub-Pages-VORSCHAU setzt SITE, BASE und PUBLIC_PREVIEW=true im Workflow.
const site = process.env.SITE ?? 'https://webgold.io';
const base = process.env.BASE ?? '/';

// Weiterleitungsseiten gelöschter Adressen nie in die Sitemap (Jamil, Talk qh87y3sj #5322, Q6/Q7): alte Leistungsseiten
// (gleiche Liste wie ALT_WEITERLEITUNGEN in src/config/leistungen-neu.ts) und alle Adressen unter /website-fuer/.
const altLeistungen = ['business-website', 'online-shop', 'landingpage', 'website-relaunch', 'betreuung-pflege',
  'individuelle-software', 'software-webentwicklung', 'nextcloud', 'cloud-it', 'wettbewerbsanalyse', 'abo-wartung', 'social-media'];

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    // React nur für die 3D-Bühne der zweiten Startseite /neu/ (three.js); alle anderen Seiten bleiben ohne React
    react({ include: ['**/components/neu/**'] }),
    sitemap({
      serialize(item) {
        const treffer = Object.entries(inhaltsDaten).find(([pfad]) => item.url.replace(/\/$/, '').endsWith(`/${pfad}`));
        return treffer ? { ...item, lastmod: new Date(`${treffer[1]}T00:00:00Z`).toISOString() } : item;
      },
      // Rechtstexte, interne Seiten und 404 nicht in die Sitemap
      filter: (page) => !/\/(impressum|datenschutz|agb|404|checkliste|danke|referenzen|warum-waybuild)\/?$/.test(page)
        && !new URL(page).pathname.startsWith(`${base.replace(/\/+$/, '')}/neu/`) // zweite Startseite /neu/: nicht in die Sitemap
        && !new URL(page).pathname.startsWith(`${base.replace(/\/+$/, '')}/geschichte/`) // Entwurf /geschichte/ (noindex): nicht in die Sitemap
        && !/\/website-fuer\//.test(page)
        && !/\/design-[abc]\//.test(page) // Designrichtungen A–C (Jamil 02.12.2026): nur Vorschau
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
