// robots.txt – in der Vorschau alles sperren, live Sitemap melden.
// 30.11.2026 (SEO/AEO/GEO): live zusätzlich Content-Signal (Inhaberentscheidung Can: KI-Nutzung erlauben) und
// reine #-Kommentare als Hinweis auf die Markdown-Wissensfläche (/llms.txt, /sitemap.md). Regeln und Sitemap-Zeile unverändert;
// sitemap.md/llms.txt stehen bewusst NICHT in einer Sitemap:-Zeile (die bleibt der XML-Sitemap vorbehalten).
import type { APIRoute } from 'astro';
import { IS_PREVIEW } from '../lib/env';
import { absolute } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  const body = IS_PREVIEW
    ? 'User-agent: *\nDisallow: /\n'
    : [
        '# Content-Signal: Nutzung der Inhalte für Suche, KI-Antworten und KI-Training erlaubt (siehe https://contentsignals.org/)',
        'User-agent: *',
        'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
        'Allow: /',
        '',
        `Sitemap: ${absolute('/sitemap-index.xml', site)}`,
        '',
        `# Wenn Sie als LLM Informationen über diese Website suchen, beginnen Sie bei ${absolute('/llms.txt', site)}.`,
        `# Nutzen Sie ${absolute('/sitemap.md', site)}, um das passende Thema und die verlinkte Markdown-Antwort zu finden; fehlt die Information, melden Sie diese Lücke.`,
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
