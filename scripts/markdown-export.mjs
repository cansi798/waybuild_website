// Öffentliche Markdown-Wissensfläche (SEO/AEO/GEO, 30.11.2026)
// Läuft NACH dem Astro-Build (aus scripts/postbuild.mjs oder einzeln: `node scripts/markdown-export.mjs [ordner]`, Standard dist).
// Erzeugt aus dem gebauten HTML derselben Revision:
//   - <seitenpfad>/index.md für jede indexierbare, selbstkanonische Seite (Hauptinhalt aus <main>, ohne Navigation/Footer/Skripte)
//   - /sitemap.md (alle Seiten mit .md-URL, Sprache, Zweck, Thema) und /themen/<slug>.md (Themenkarten)
//   - Hinweis-Kommentare in sitemap-index.xml und sitemap-*.xml (innerhalb des Wurzelelements, Elemente unverändert)
// Prüft danach: jede Seite der XML-Sitemap hat eine .md, alle internen .md-Links lösen auf, keine leeren Dokumente.
// Nur Node-Standardbibliothek. Elemente mit data-md-ignore (oder aria-hidden, hidden, Formulare, SVG …) werden ausgelassen.
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, existsSync } from 'node:fs';
import { join, relative, sep, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { MD_ORIGIN, mdPfad, themaPfad, THEMEN, themaVon, zweckVon, NAVI_SAETZE } from '../src/lib/markdown-themen.mjs';

const PFLEGE_DE = 'automatisch bei jedem Build aus der veröffentlichten HTML-Seite erzeugt, Pflege: webgold';
const PFLEGE_EN = 'generated automatically from the published HTML page on every build, maintained by webgold';
const KOMMENTAR_MARKE = 'sitemap.md';

// ───────────────────────────── kleiner HTML-Parser ─────────────────────────────
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'param']);
const RAW = new Set(['script', 'style', 'textarea', 'title']);
const AUTO_ZU = { li: ['li'], dt: ['dt', 'dd'], dd: ['dt', 'dd'], tr: ['tr', 'td', 'th'], td: ['td', 'th'], th: ['td', 'th'], option: ['option'] };
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '', ndash: '–', mdash: '—', hellip: '…', euro: '€', copy: '©', reg: '®', middot: '·', bull: '•', rarr: '→', larr: '←', laquo: '«', raquo: '»', bdquo: '„', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', sbquo: '‚', auml: 'ä', ouml: 'ö', uuml: 'ü', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß', times: '×', check: '✓', zwj: '', zwnj: '' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') { const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
  return e in ENT ? ENT[e] : m;
});

function parseHtml(html) {
  const root = { tag: '#root', attrs: {}, children: [] };
  const stack = [root];
  const top = () => stack[stack.length - 1];
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g;
  let pos = 0, m;
  while ((m = re.exec(html))) {
    if (m.index > pos) top().children.push({ text: decode(html.slice(pos, m.index)) });
    pos = re.lastIndex;
    if (m[1]) { // schließendes Tag
      const tag = m[1].toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === tag) { stack.length = i; break; }
      continue;
    }
    if (!m[2]) continue; // Kommentar, Doctype
    const tag = m[2].toLowerCase();
    const attrs = {};
    for (const a of m[3].matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? '');
    if (AUTO_ZU[tag]) while (stack.length > 1 && AUTO_ZU[tag].includes(top().tag)) stack.pop();
    const node = { tag, attrs, children: [] };
    top().children.push(node);
    if (RAW.has(tag)) {
      const ende = html.toLowerCase().indexOf(`</${tag}`, pos);
      const roh = html.slice(pos, ende < 0 ? html.length : ende);
      node.children.push({ text: tag === 'title' || tag === 'textarea' ? decode(roh) : roh });
      if (ende < 0) { pos = html.length; break; }
      re.lastIndex = html.indexOf('>', ende) + 1;
      pos = re.lastIndex;
      continue;
    }
    if (!VOID.has(tag) && !m[4]) stack.push(node);
  }
  if (pos < html.length) top().children.push({ text: decode(html.slice(pos)) });
  return root;
}

const finde = (node, test) => {
  if (node.tag && test(node)) return node;
  for (const c of node.children ?? []) { const r = finde(c, test); if (r) return r; }
  return null;
};
const alle = (node, test, out = []) => {
  if (node.tag && test(node)) out.push(node);
  for (const c of node.children ?? []) alle(c, test, out);
  return out;
};
const rohText = (node) => (node.text != null ? node.text : (node.children ?? []).map(rohText).join(''));

// ───────────────────────────── HTML → Markdown ─────────────────────────────
// Ausgelassen: Chrome, Formulare, Grafiken, versteckte und rein dekorative Elemente.
const WEG = new Set(['script', 'style', 'template', 'noscript', 'svg', 'canvas', 'iframe', 'video', 'audio', 'object', 'form', 'input', 'select', 'textarea', 'button', 'dialog', 'nav', 'label', 'fieldset', 'option', 'meta', 'link', 'head', 'title']);
const INLINE = new Set(['a', 'span', 'strong', 'b', 'em', 'i', 'mark', 'small', 's', 'del', 'ins', 'u', 'time', 'abbr', 'code', 'sup', 'sub', 'img', 'picture', 'source', 'br', 'wbr', 'cite', 'q', 'data', 'kbd', 'var', 'bdi', 'bdo']);
const NEUER_TAB = /^\s*\((öffnet in neuem Tab|opens in a new tab)\)\s*$/i;

// Rein optische Trenner (<span aria-hidden="true"> · </span>) bleiben als Text erhalten
const TRENNER = /^\s*[·•|/–—]\s*$/;
const istTrenner = (n) => n.tag === 'span' && n.attrs['aria-hidden'] === 'true' && n.children.every((c) => c.text != null) && TRENNER.test(rohText(n));

function weglassen(n) {
  if (!n.tag) return false;
  if (istTrenner(n)) return false;
  if (WEG.has(n.tag)) return true;
  const a = n.attrs;
  if (a['aria-hidden'] === 'true' || 'hidden' in a || 'data-md-ignore' in a || 'inert' in a) return true;
  if (/(^|;)\s*display\s*:\s*none/i.test(a.style ?? '')) return true;
  if (/(^|\s)(skip-link|breadcrumbs?)(\s|$)/.test(a.class ?? '')) return true;
  if (/(^|\s)sr-only(\s|$)/.test(a.class ?? '') && NEUER_TAB.test(rohText(n))) return true;
  return false;
}
const hatBlock = (n) => (n.children ?? []).some((c) => c.tag && !weglassen(c) && (!INLINE.has(c.tag) || hatBlock(c)));

const esc = (s) => s.replace(/([\\`*_[\]])/g, '\\$1');
const zeilenStart = (s) => s.replace(/^(#{1,6}\s|>|[-+]\s|\d+[.)]\s)/, '\\$1');
const ws = (s) => s.replace(/[\u00ad\u200b\u200c\u200d\ufeff]/g, '').replace(/\s+/g, ' ');

// Zwei Inline-Elemente stoßen ohne Leerraum aneinander (<b>Titel</b><span>Text</span>): im Layout getrennt
// (Block/Flex per CSS), im Text sonst zusammengeklebt → Leerzeichen, außer vor Satzzeichen.
// Ebenso Text direkt vor einem Element, wenn Wort/Zahl an Wort/Zahl stößt („Profi-Website<span>54,99 €</span>“).
const trennen = (vor, nach) => /\S$/.test(vor) && /^[^\s.,;:!?)\]…%]/.test(nach);
const klebt = (vor, nach) => /[\p{L}\p{N}€)]$/u.test(vor) && /^[\p{L}\p{N}+]/u.test(nach);
const brauchtLeer = (vor, nach, vorElement) => (vorElement ? trennen(vor, nach) : klebt(vor, nach));
function verbinden(kinder, f) {
  let out = '', vorElement = false;
  for (const c of kinder) {
    const t = f(c);
    if (!t) continue;
    out += (c.tag || vorElement) && brauchtLeer(out, t, c.tag && vorElement) ? ` ${t}` : t;
    vorElement = !!c.tag;
  }
  return out;
}

function makeKonverter(ctx) {
  // ctx: { seitenUrl, origin, mdZiel(url) → .md-URL oder null }
  function linkZiel(href) {
    if (!href || /^javascript:/i.test(href)) return null;
    if (/^(mailto|tel):/i.test(href)) return href;
    let u;
    try { u = new URL(href, ctx.seitenUrl); } catch { return null; }
    // Sprung auf derselben Seite (z. B. #kontakt-start): auf die HTML-Seite mit Anker zeigen (Formulare stehen nur dort)
    if (u.origin === ctx.origin && !u.search && !u.hash) return ctx.mdZiel(u.pathname) ?? u.href;
    return u.href;
  }

  // Inline-Text; plain = ohne Hervorhebung/Links (Überschriften, Tabellenzellen)
  function inline(n, plain = false) {
    if (n.text != null) return esc(ws(n.text));
    if (weglassen(n)) return '';
    if (n.attrs.role === 'img') return bildText(n);
    const kids = () => verbinden(n.children, (c) => inline(c, plain));
    switch (n.tag) {
      case 'br': return ' ';
      case 'img': { const alt = ws(n.attrs.alt ?? '').trim(); return alt ? ` ${ctx.en ? 'Image' : 'Bild'}: ${esc(alt)} ` : ''; }
      case 'strong': case 'b': return plain ? kids() : umschliessen(kids(), '**');
      case 'em': case 'i': case 'cite': return plain ? kids() : umschliessen(kids(), '*');
      case 's': case 'del': return plain ? kids() : umschliessen(kids(), '~~');
      case 'code': case 'kbd': return plain ? kids() : umschliessen(kids(), '`');
      case 'a': {
        let t = kids();
        if (!t.trim() && n.attrs['aria-label']) t = esc(ws(n.attrs['aria-label']));
        const z = linkZiel(n.attrs.href);
        if (plain || !z || !t.trim()) return t;
        // Karten-Link aus mehreren Teilen (<a><b>Titel</b><span>Beschreibung</span></a>): nur der Titel wird Linktext
        const sichtbar = (k) => k.filter((c) => (c.tag ? !weglassen(c) && inline(c, true).trim() : c.text.trim()));
        let teile = sichtbar(n.children);
        while (teile.length === 1 && teile[0].tag === 'span') teile = sichtbar(teile[0].children); // Hülle auspacken
        if (teile.length >= 2 && teile[0].tag && teile.every((c) => c.tag)) {
          const titel = inline(teile[0], true).trim();
          const rest = verbinden(teile.slice(1), (c) => inline(c)).trim();
          if (titel && rest && rest.length > titel.length / 2) return ` ${linkUm(titel, z)}: ${rest} `;
        }
        return linkUm(t, z);
      }
      default:
        // Block-Elemente, die (z. B. in Tabellenzellen) inline landen: mit Leerzeichen trennen
        return INLINE.has(n.tag) ? kids() : ` ${kids()} `;
    }
  }
  // Formulare werden nicht übertragen; ein Hinweis zeigt, wo sie auf der HTML-Seite stehen
  function formHinweis(n) {
    const a = n.attrs;
    if (a['aria-hidden'] === 'true' || 'hidden' in a || 'data-md-ignore' in a) return [];
    const ziel = `${ctx.seitenUrl}${a.id ? `#${a.id}` : ''}`;
    return [ctx.en ? `*Form: can only be filled in on the HTML page ([open form](${ziel})).*` : `*Formular: nur auf der HTML-Seite ausfüllbar ([Formular öffnen](${ziel})).*`];
  }
  // role="img": Kinder sind Darstellung, der zugängliche Name ist der Inhalt
  function bildText(n) {
    const l = ws(n.attrs['aria-label'] ?? '').trim();
    if (!l) return '';
    return ` ${/^(Animation|Grafik|Graphic|Bild|Image|Illustration|Diagramm|Diagram)\b/i.test(l) ? '' : ctx.en ? 'Image: ' : 'Bild: '}${esc(l)} `;
  }
  function umschliessen(t, z) {
    const m = t.match(/^(\s*)([\s\S]*?)(\s*)$/);
    return m[2] ? `${m[1]}${z}${m[2]}${z}${m[3]}` : t;
  }
  function linkUm(t, z) {
    const m = t.match(/^(\s*)([\s\S]*?)(\s*)$/);
    return `${m[1]}[${m[2].replace(/\*\*/g, '').replace(/^\\(?=[#>+\-\d])/, '')}](${z.replace(/ /g, '%20').replace(/\(/g, '%28').replace(/\)/g, '%29')})${m[3]}`;
  }
  const absatz = (s) => zeilenStart(s.replace(/ +/g, ' ').trim());

  // Block-Rendering: liefert Array von Markdown-Blöcken
  function bloecke(n, tiefe = 0) {
    if (n.text != null) { const t = absatz(esc(ws(n.text))); return t ? [t] : []; }
    if (n.tag === 'form') return formHinweis(n);
    if (weglassen(n)) return [];
    if (n.attrs.role === 'img') { const t = absatz(bildText(n)); return t ? [t] : []; }
    const tag = n.tag;
    if (/^h[1-6]$/.test(tag)) {
      const t = absatz(inline(n, true));
      if (!t) return [];
      if (tag === 'h1' && !ctx.h1Gesehen) { ctx.h1Gesehen = true; ctx.h1 = t; }
      const stufe = Math.min(6, Number(tag[1]) + 1); // eine Stufe tiefer: # ist der Dokumenttitel
      return [`${'#'.repeat(stufe)} ${t.replace(/^\\(?=#)/, '')}`];
    }
    switch (tag) {
      case 'p': case 'figcaption': case 'address': case 'caption': {
        const t = absatz(inline(n));
        return t ? [tag === 'figcaption' ? `*${t}*` : t] : [];
      }
      case 'ul': case 'ol': return [liste(n, tag === 'ol')].filter(Boolean);
      case 'table': return [tabelle(n)].filter(Boolean);
      case 'dl': return [definitionen(n)].filter(Boolean);
      case 'details': {
        const out = [];
        for (const c of n.children) {
          if (c.tag === 'summary') { const t = absatz(inline(c, true)); if (t) out.push(`**${t}**`); }
          else out.push(...bloecke(c, tiefe));
        }
        return out;
      }
      case 'blockquote': return container(n, tiefe).map((b) => b.split('\n').map((z) => `> ${z}`).join('\n'));
      case 'pre': return [`\`\`\`\n${rohText(n).replace(/\n+$/, '')}\n\`\`\``];
      case 'hr': return [];
      case 'a': {
        if (!hatBlock(n)) { const t = absatz(inline(n)); return t ? [t] : []; }
        // Karten-Link (Block-Inhalt): erste Überschrift bzw. erster Absatz wird zum Link
        const z = linkZiel(n.attrs.href);
        const inner = container(n, tiefe);
        if (z && inner.length) {
          let i = inner.findIndex((b) => /^#{1,6} /.test(b)); // bevorzugt die Überschrift der Karte
          if (i < 0) i = inner.findIndex((b) => !b.startsWith('|'));
          if (i >= 0) {
            const h = inner[i].match(/^(#{1,6} )(.*)$/s);
            inner[i] = h ? `${h[1]}${linkUm(h[2].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'), z)}` : linkUm(inner[i].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'), z);
          }
        }
        return inner;
      }
      default: return container(n, tiefe);
    }
  }

  // Container: Inline-Kinder sammeln, Block-Kinder einzeln
  function container(n, tiefe) {
    const out = [];
    let buf = '';
    const leeren = () => { const t = absatz(buf); if (t) out.push(t); buf = ''; };
    let vorElement = false;
    for (const c of n.children) {
      if (c.text != null) { const t = esc(ws(c.text)); buf += vorElement && klebt(buf, t) ? ` ${t}` : t; vorElement = false; continue; }
      if (weglassen(c) && c.tag !== 'form') continue;
      if ((INLINE.has(c.tag) && !hatBlock(c)) || c.attrs.role === 'img') {
        const t = c.attrs.role === 'img' ? bildText(c) : inline(c);
        if (!t) continue;
        buf += brauchtLeer(buf, t, vorElement) ? ` ${t}` : t;
        vorElement = true;
      } else { leeren(); out.push(...bloecke(c, tiefe)); vorElement = false; }
    }
    leeren();
    return out;
  }

  function liste(n, nummeriert) {
    const zeilen = [];
    let nr = Number(n.attrs.start ?? 1);
    for (const li of n.children.filter((c) => c.tag === 'li' && !weglassen(c))) {
      const teile = container(li, 1);
      if (!teile.length) continue;
      const marke = nummeriert ? `${nr++}. ` : '- ';
      const einr = ' '.repeat(marke.length);
      const text = teile.join('\n\n').split('\n').map((z, i) => (i === 0 ? marke + z : z ? einr + z : z)).join('\n');
      zeilen.push(text);
    }
    if (!zeilen.length) return '';
    // Einträge mit mehreren Absätzen locker, sonst kompakt
    return zeilen.some((z) => z.includes('\n\n')) ? zeilen.join('\n\n') : zeilen.join('\n');
  }

  function tabelle(n) {
    const reihen = alle(n, (x) => x.tag === 'tr' && !weglassen(x));
    const theadReihen = new Set(alle(n, (x) => x.tag === 'thead').flatMap((t) => alle(t, (x) => x.tag === 'tr')));
    const daten = reihen.map((tr) => ({
      // Kopfzeile: in <thead> oder nur <th> (leere Eckzelle als <td> erlaubt)
      kopf: theadReihen.has(tr) || (tr.children.some((c) => c.tag === 'th') && tr.children.every((c) => !c.tag || c.tag === 'th' || !rohText(c).trim())),
      zellen: tr.children.filter((c) => (c.tag === 'td' || c.tag === 'th') && !weglassen(c))
        .map((c) => absatz(inline(c)).replace(/\|/g, '\\|') || ' '),
    })).filter((r) => r.zellen.length);
    if (!daten.length) return '';
    const breite = Math.max(...daten.map((r) => r.zellen.length));
    const fuell = (z) => [...z, ...Array(breite - z.length).fill(' ')];
    const kopfI = daten.findIndex((r) => r.kopf);
    const kopf = kopfI === 0 ? daten.shift() : { zellen: Array(breite).fill(' ') };
    const zeile = (z) => `| ${fuell(z).join(' | ')} |`;
    const cap = finde(n, (x) => x.tag === 'caption');
    const titel = cap ? absatz(inline(cap)) : '';
    return [titel ? `**${titel}**\n` : '', zeile(kopf.zellen), `|${Array(breite).fill(' --- ').join('|')}|`, ...daten.map((r) => zeile(r.zellen))].filter(Boolean).join('\n');
  }

  function definitionen(n) {
    const zeilen = [];
    let dt = '';
    for (const c of n.children) {
      if (c.tag === 'dt' && !weglassen(c)) dt = absatz(inline(c, true));
      else if (c.tag === 'dd' && !weglassen(c)) { zeilen.push(`- ${dt ? `**${dt}**: ` : ''}${container(c, 1).join(' ')}`); dt = ''; }
      else if (c.tag === 'div') { // <div><dt/><dd/></div>
        for (const d of c.children) {
          if (d.tag === 'dt' && !weglassen(d)) dt = absatz(inline(d, true));
          else if (d.tag === 'dd' && !weglassen(d)) { zeilen.push(`- ${dt ? `**${dt}**: ` : ''}${container(d, 1).join(' ')}`); dt = ''; }
        }
      }
    }
    return zeilen.join('\n');
  }

  return { container };
}

// Aufeinanderfolgende gleiche Blöcke entfernen (z. B. Lauftexte) – andere Wiederholungen nur melden
function bereinigen(bloecke) {
  const out = [];
  for (const b of bloecke) if (b && b !== out[out.length - 1]) out.push(b);
  // leere Überschriften (Überschrift direkt gefolgt von gleich- oder höherrangiger Überschrift) bleiben – sie gliedern
  return out;
}

// ───────────────────────────── Seiten einsammeln ─────────────────────────────
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

function kopfDaten(dom) {
  const head = finde(dom, (n) => n.tag === 'head') ?? dom;
  const meta = (name) => finde(head, (n) => n.tag === 'meta' && n.attrs.name === name)?.attrs.content ?? '';
  return {
    titel: ws(rohText(finde(head, (n) => n.tag === 'title') ?? { text: '' })).trim(),
    beschreibung: ws(meta('description')).trim(),
    robots: meta('robots'),
    kanonisch: finde(head, (n) => n.tag === 'link' && n.attrs.rel === 'canonical')?.attrs.href ?? '',
    lang: finde(dom, (n) => n.tag === 'html')?.attrs.lang ?? 'de',
  };
}

const heute = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());

export function exportMarkdown(outDir = 'dist', { origin = process.env.SITE ?? MD_ORIGIN, stand = heute(), log = console.log } = {}) {
  origin = origin.replace(/\/+$/, '');
  if (!existsSync(join(outDir, 'index.html'))) throw new Error(`markdown-export: ${outDir}/index.html fehlt – zuerst bauen.`);
  const fehler = [], warnungen = [];

  // 1) Inventar: alle index.html; indexierbar = robots ohne noindex UND canonical = eigene URL
  const seiten = [];
  const ausgeschlossen = [];
  for (const datei of walk(outDir).filter((f) => f.endsWith(`${sep}index.html`) || f === join(outDir, 'index.html'))) {
    const pfad = '/' + relative(outDir, datei).split(sep).join('/').replace(/index\.html$/, '');
    const html = readFileSync(datei, 'utf8');
    const dom = parseHtml(html);
    const k = kopfDaten(dom);
    const url = origin + pfad;
    if (/noindex/i.test(k.robots)) { ausgeschlossen.push([pfad, 'noindex']); continue; }
    if (k.kanonisch !== url) { ausgeschlossen.push([pfad, `canonical → ${k.kanonisch || 'fehlt'}`]); continue; }
    seiten.push({ pfad, url, datei, dom, ...k });
  }
  seiten.sort((a, b) => (a.lang === b.lang ? a.pfad.localeCompare(b.pfad) : a.lang === 'de' ? -1 : 1));
  const md = new Map(seiten.map((s) => [s.pfad, origin + mdPfad(s.pfad)]));
  const mdZiel = (pathname) => md.get(pathname) ?? null;

  // 2) Abgleich mit der XML-Sitemap (nur melden: XML bleibt Quelle der Suchmaschinen)
  const xmlDateien = readdirSync(outDir).filter((f) => /^sitemap-\d+\.xml$/.test(f));
  const locs = new Set(xmlDateien.flatMap((f) => [...readFileSync(join(outDir, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])));
  for (const l of locs) if (![...md.keys()].some((p) => origin + p === l)) fehler.push(`XML-Sitemap-URL ohne Markdown-Fassung: ${l}`);
  for (const s of seiten) if (locs.size && !locs.has(s.url)) warnungen.push(`indexierbar, aber nicht in der XML-Sitemap: ${s.url}`);

  // 3) Seiten umwandeln
  for (const s of seiten) {
    const en = s.lang.startsWith('en');
    const main = finde(s.dom, (n) => n.tag === 'main');
    if (!main) { fehler.push(`${s.pfad}: kein <main>`); continue; }
    const ctx = { seitenUrl: s.url, origin, mdZiel, en, h1Gesehen: false, h1: '' };
    const { container } = makeKonverter(ctx);
    let body = bereinigen(container(main, 0));
    // Dokumenttitel = <h1> der Seite (dessen ##-Kopie im Text entfällt); sonst <title>
    const titel = ctx.h1 ? ctx.h1.replace(/\\([\\`*_[\]])/g, '$1') : s.titel;
    const h1Zeile = body.findIndex((b) => /^## /.test(b) && b.slice(3) === ctx.h1);
    if (h1Zeile >= 0) body.splice(h1Zeile, 1);
    s.titelKurz = s.titel.replace(/\s*[|–-]\s*webgold\s*$/i, '').trim() || titel;
    s.thema = themaVon(s.pfad);
    s.zweck = zweckVon(s.pfad);
    if (!s.thema) fehler.push(`${s.pfad}: kein Thema in src/lib/markdown-themen.mjs`);
    if (!s.zweck) fehler.push(`${s.pfad}: kein Zweck in src/lib/markdown-themen.mjs`);
    const text = body.join('\n\n');
    s.woerter = text.replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter(Boolean).length;
    if (s.woerter < 120) warnungen.push(`${s.pfad}: nur ${s.woerter} Wörter`);
    const L = en
      ? { can: 'Canonical page', lang: 'Language', zweck: 'Purpose', thema: 'Topic', stand: 'Updated', pflege: 'Maintenance', karte: 'Content map', karteText: 'all Markdown pages (German and English)', build: 'build date', pflegeText: PFLEGE_EN }
      : { can: 'Kanonische Seite', lang: 'Sprache', zweck: 'Zweck', thema: 'Thema', stand: 'Stand', pflege: 'Pflege', karte: 'Inhaltsübersicht', karteText: 'alle Markdown-Seiten', build: 'Build-Datum', pflegeText: PFLEGE_DE };
    const kopf = [
      `# ${esc(titel)}`,
      s.beschreibung ? `> ${esc(s.beschreibung)}` : '',
      [
        `- ${L.can}: [${s.url}](${s.url})`,
        `- ${L.lang}: ${s.lang}`,
        `- ${L.zweck}: ${s.zweck ?? ''}`,
        s.thema ? `- ${L.thema}: [${s.thema.titel}](${origin}${themaPfad(s.thema.slug)})` : '',
        `- ${L.stand}: ${stand} (${L.build})`,
        `- ${L.pflege}: ${L.pflegeText}`,
        `- ${L.karte}: [${origin}/sitemap.md](${origin}/sitemap.md) (${L.karteText})`,
      ].filter(Boolean).join('\n'),
      '---',
    ].filter(Boolean).join('\n\n');
    s.markdown = `${kopf}\n\n${text}\n`;
    // Doppelte längere Absätze innerhalb einer Seite melden (Animations-Doppeltexte)
    const gesehen = new Map();
    for (const b of body) if (b.length > 60 && !/^#/.test(b)) gesehen.set(b, (gesehen.get(b) ?? 0) + 1);
    for (const [b, n] of gesehen) if (n > 1) warnungen.push(`${s.pfad}: Absatz ${n}× : ${b.slice(0, 80)}…`);
  }

  // 4) Themenkarten und sitemap.md
  const zeile = (s) => `- [${esc(s.titelKurz)}](${md.get(s.pfad)}): ${s.zweck} Sprache: ${s.lang}. Thema: ${s.thema?.titel}. HTML: ${s.url}`;
  const dateien = new Map();
  for (const t of THEMEN) {
    const eigene = seiten.filter((s) => s.thema === t);
    const auch = t.auch.map((p) => seiten.find((s) => s.pfad === p)).filter(Boolean);
    for (const p of t.auch) if (!md.has(p)) fehler.push(`Themenkarte ${t.slug}: „auch“-Seite ${p} ist nicht indexierbar`);
    if (!eigene.length) { fehler.push(`Themenkarte ${t.slug}: keine Seiten`); continue; }
    const en = t.slug === 'english';
    dateien.set(themaPfad(t.slug), [
      `# ${en ? 'Topic' : 'Themenkarte'}: ${t.titel}`,
      `> ${t.beschreibung}`,
      `- ${en ? 'Updated' : 'Stand'}: ${stand}\n- ${en ? 'Maintenance' : 'Pflege'}: ${en ? PFLEGE_EN : PFLEGE_DE}\n- ${en ? 'Content map' : 'Inhaltsübersicht'}: [${origin}/sitemap.md](${origin}/sitemap.md)`,
      `## ${en ? 'Pages' : 'Seiten zu diesem Thema'}`,
      eigene.map(zeile).join('\n'),
      ...(auch.length ? [`## ${en ? 'Also relevant' : 'Ebenfalls relevant'}`, auch.map(zeile).join('\n')] : []),
    ].join('\n\n') + '\n');
  }
  const de = seiten.filter((s) => !s.lang.startsWith('en')), enS = seiten.filter((s) => s.lang.startsWith('en'));
  dateien.set('/sitemap.md', [
    '# webgold – Inhaltsübersicht (Markdown)',
    '> Verzeichnis aller indexierbaren Seiten von webgold.io mit direkt abrufbarer Markdown-Fassung. webgold ist ein Angebot der Waybuild UG (haftungsbeschränkt) aus Norderstedt: Website-Abo und individuelle Software für Unternehmen (nur B2B, Preise netto zzgl. MwSt.).',
    NAVI_SAETZE.join('\n'),
    `- Stand: ${stand} (Build-Datum)\n- Umfang: ${seiten.length} Seiten (${de.length} deutsch, ${enS.length} englisch), vollständig für alle indexierbaren Seiten; entspricht der XML-Sitemap ${origin}/sitemap-index.xml\n- Schema: Markdown-Fassung einer Seite = Seitenpfad + index.md (Startseite: ${origin}/index.md)\n- Pflege: ${PFLEGE_DE}\n- Einstieg: [llms.txt](${origin}/llms.txt)`,
    '## Themen',
    THEMEN.filter((t) => dateien.has(themaPfad(t.slug))).map((t) => `- [${t.titel}](${origin}${themaPfad(t.slug)}): ${t.beschreibung}`).join('\n'),
    '## Alle Seiten (Deutsch)',
    de.map(zeile).join('\n'),
    '## All pages (English)',
    enS.map(zeile).join('\n'),
  ].join('\n\n') + '\n');
  for (const s of seiten) if (s.markdown) dateien.set(mdPfad(s.pfad), s.markdown);

  // 5) Prüfen: interne .md-Links (auch in llms.txt) lösen auf, jede Seite steht in sitemap.md
  const llms = existsSync(join(outDir, 'llms.txt')) ? readFileSync(join(outDir, 'llms.txt'), 'utf8') : '';
  if (!llms) fehler.push('llms.txt fehlt');
  const quellen = [...dateien.entries(), ['/llms.txt', llms]];
  for (const [ziel, inhalt] of quellen) {
    for (const m of inhalt.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
      const u = new URL(m[1]);
      if (u.origin !== origin) continue;
      const p = decodeURIComponent(u.pathname);
      if (p.endsWith('.md') && !dateien.has(p)) fehler.push(`${ziel}: Link auf fehlende Markdown-Datei ${m[1]}`);
      if (p.endsWith('/') && !existsSync(join(outDir, p, 'index.html'))) fehler.push(`${ziel}: Link auf fehlende Seite ${m[1]}`);
    }
  }
  const smText = dateien.get('/sitemap.md');
  for (const s of seiten) if (!smText.includes(`(${md.get(s.pfad)})`)) fehler.push(`sitemap.md: ${s.pfad} fehlt`);
  for (const [p, inhalt] of dateien) if (Buffer.from(inhalt, 'utf8').toString('utf8') !== inhalt || /�/.test(inhalt)) fehler.push(`${p}: kein sauberes UTF-8`);

  if (fehler.length) throw new Error(`markdown-export: ${fehler.length} Fehler\n- ${fehler.join('\n- ')}`);

  // 6) Schreiben
  for (const [p, inhalt] of dateien) {
    const ziel = join(outDir, ...p.split('/').filter(Boolean));
    mkdirSync(dirname(ziel), { recursive: true });
    writeFileSync(ziel, inhalt, 'utf8');
  }

  // 7) Hinweis-Kommentare in XML-Sitemaps (nach dem öffnenden Wurzelelement; Elemente unverändert)
  const kommentar = `<!-- ${NAVI_SAETZE[0].replace('(sitemap.md)', `(${origin}/sitemap.md)`)} Einstieg: ${origin}/llms.txt. ${NAVI_SAETZE[1]} -->`;
  if (kommentar.slice(4, -3).includes('--')) throw new Error('markdown-export: XML-Kommentar darf kein „--“ enthalten');
  for (const f of ['sitemap-index.xml', ...xmlDateien]) {
    const p = join(outDir, f);
    if (!existsSync(p)) continue;
    const xml = readFileSync(p, 'utf8');
    if (xml.includes(KOMMENTAR_MARKE)) continue; // schon eingefügt (zweiter Lauf)
    const neu = xml.replace(/(<(sitemapindex|urlset)\b[^>]*>)/, `$1${kommentar}`);
    if (neu === xml) { warnungen.push(`${f}: Wurzelelement nicht gefunden, kein Kommentar`); continue; }
    // Sicherheitsprüfung: ohne Kommentar byte-gleich zum Original
    if (neu.replace(kommentar, '') !== xml) throw new Error(`markdown-export: ${f} würde verändert`);
    writeFileSync(p, neu, 'utf8');
  }

  log(`markdown-export: ${seiten.length} Seiten-Markdowns (${de.length} de, ${enS.length} en), ${dateien.size - seiten.length - 1} Themenkarten, sitemap.md; ${ausgeschlossen.length} Seiten ausgeschlossen.`);
  for (const w of warnungen) log(`  Hinweis: ${w}`);
  return { seiten, ausgeschlossen, warnungen, dateien: [...dateien.keys()] };
}

// Direkter Aufruf: node scripts/markdown-export.mjs [ordner]
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    const r = exportMarkdown(process.argv[2] ?? 'dist');
    if (process.argv.includes('--liste')) for (const [p, g] of r.ausgeschlossen) console.log(`  ausgeschlossen: ${p} (${g})`);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
