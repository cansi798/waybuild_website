# AEOTester report

Generated 2026-11-30 by the [AEOTester](https://aeotester.com/?utm_source=plugin&utm_medium=report) plugin, rubric v1.2.0.

| | |
|---|---|
| Stack | astro (astro.config.mjs) |
| Audited | `dist/`, 76 page(s) |
| Site URL | https://webgold.io |

## Summary

**Score: 112 / 127 (88%) - Nearly Optimized**

6 points do not apply to this site and are left out of the total (max 133).

Not scored: 26 page(s) kept out of search on purpose (noindex, not in the sitemap): `https://webgold.io/agb/`, `https://webgold.io/danke/`, `https://webgold.io/datenschutz/`, `https://webgold.io/impressum/`, `https://webgold.io/referenzen/`, `https://webgold.io/warum-waybuild/`, `https://webgold.io/website-fuer/`, `https://webgold.io/en/thanks/`, `https://webgold.io/leistungen/abo-wartung/`, `https://webgold.io/leistungen/betreuung-pflege/` and 16 other pages. They do not need to rank, so page checks leave them out.

| Category | Score |
|---|---:|
| AI crawler access | 18 / 18 |
| Crawlability and indexing | 18 / 18 |
| Structured data | 19.2 / 20 |
| Meta and social tags | 19.1 / 22 |
| Content structure and quality | 27.3 / 36 |
| Agent readiness | 10 / 13 (6 pts n/a) |

## Issues by points lost

### FAIL Author Signals - 0.6 / 5 (-4.4)

`content.author` | assisted

Missing: author attribution, expertise credentials, author bio/profile

- No author attribution (JSON-LD author, meta name="author" or byline) - `dist/index.html:1`, `dist/beispiele/index.html:1`, `dist/blog/index.html:1`, `dist/branchen/index.html:1`, `dist/en/index.html:1` and 37 more
- No expertise signals (credentials, job title, years of experience) near the author or in the page text - `dist/index.html:10`, `dist/beispiele/index.html:9`, `dist/blog/index.html:8`, `dist/branchen/index.html:8`, `dist/fragen/index.html:8` and 40 more
- No author bio section or link to an author/about page - `dist/index.html:10`, `dist/blog/index.html:8`, `dist/branchen/index.html:8`, `dist/fragen/index.html:8`, `dist/kontakt/index.html:8` and 36 more
- Fewer than 3 trust signals; missing: /about, /contact, /privacy, /terms, <address> - `dist/index.html:10`, `dist/blog/index.html:8`, `dist/branchen/index.html:8`, `dist/fragen/index.html:8`, `dist/leistungen/index.html:8` and 34 more
- Fewer than 3 trust signals; missing: /contact, /privacy, /terms, <address> - `dist/beispiele/index.html:9`, `dist/ueber-uns/index.html:9`, `dist/warum-wir/index.html:9`
- Fewer than 3 trust signals; missing: /privacy, /terms, <address> - `dist/en/index.html:6`, `dist/en/about/index.html:7`, `dist/en/contact/index.html:7`, `dist/en/industries/index.html:7`, `dist/en/pricing/index.html:7` and 1 more
- Fewer than 3 trust signals; missing: /about, /privacy, /terms, <address> - `dist/kontakt/index.html:8`
- Fewer than 3 trust signals; missing: /about, /contact, /terms, <address> - `dist/ratgeber/nextcloud-statt-microsoft-365/index.html:6`
- Pages losing points: 50 of 50

Fix: Add author attribution: a JSON-LD Person as the Article author, or <meta name="author">. Add credentials (certifications, degrees, years of experience) to establish expertise

### FAIL Content Freshness - 0.9 / 5 (-4.1)

`content.freshness` | assisted

No publish or modified dates found

- No publish or modified date (article:published_time, JSON-LD datePublished or <time datetime>) - `dist/index.html:1`, `dist/beispiele/index.html:1`, `dist/branchen/index.html:1`, `dist/en/index.html:1`, `dist/fragen/index.html:1` and 36 more
- Missing publish date (article:published_time or JSON-LD datePublished) - `dist/blog/index.html:8`
- Pages losing points: 42 of 50

Fix: Add article:published_time and article:modified_time meta tags, or JSON-LD datePublished/dateModified.

### WARN Markdown for Agents - 0 / 3 (-3)

`agent-readiness.markdown` | assisted, inconclusive

No Markdown representation found for agents

- No markdown alternate, Link header or .md file for this page. Content negotiation cannot be seen in the repo; verify live with curl -sI -H "Accept: text/markdown" <page url>. - `dist/index.html:1`, `dist/beispiele/index.html:1`, `dist/blog/index.html:1`, `dist/branchen/index.html:1`, `dist/en/index.html:1` and 45 more
- Pages losing points: 50 of 50

Fix: Serve a Markdown version for agents: publish a .md file per page, advertise it with <link rel="alternate" type="text/markdown" href="..."> or a Link header, and answer "Accept: text/markdown" with Content-Type: text/markdown (Cloudflare offers this as "Markdown for Agents").

### FAIL Twitter Cards - 1 / 3 (-2)

`meta.twitter-cards` | auto-fix

Missing 2 required Twitter tag(s)

- Missing twitter:title - `dist/index.html:1`, `dist/beispiele/index.html:1`, `dist/blog/index.html:1`, `dist/branchen/index.html:1`, `dist/en/index.html:1` and 45 more
- Missing twitter:description - `dist/index.html:1`, `dist/beispiele/index.html:1`, `dist/blog/index.html:1`, `dist/branchen/index.html:1`, `dist/en/index.html:1` and 45 more
- Pages losing points: 50 of 50

Fix: Add twitter:card (summary_large_image), twitter:title, twitter:description and twitter:image to the shared head, filled from the same values as the title, description and og:image.

## Advice (no points)

Worth knowing, but not scored: these can be deliberate choices.

### Content Signals

`ai-access.content-signals`

- robots.txt has no Content-Signal line - `dist/robots.txt:1`

Suggestion: Add a line such as "Content-Signal: search=yes, ai-input=yes, ai-train=no" to robots.txt to state how AI may use your content (the yes/no values are your policy choice). See https://contentsignals.org/

### Content Freshness

`content.freshness`

- Page kept out of search: No publish or modified date (article:published_time, JSON-LD datePublished or <time datetime>) - `dist/agb/index.html:1`, `dist/danke/index.html:1`, `dist/datenschutz/index.html:1`, `dist/impressum/index.html:1`, `dist/referenzen/index.html:1` and 21 more

### Author Signals

`content.author`

- Page kept out of search: No author attribution (JSON-LD author, meta name="author" or byline) - `dist/agb/index.html:1`, `dist/danke/index.html:1`, `dist/datenschutz/index.html:1`, `dist/impressum/index.html:1`, `dist/referenzen/index.html:1` and 21 more

## All checks

| Check | Status | Score | Fix |
|---|---|---:|---|
| AI Bot Crawlability | PASS | 12 / 12 | auto-fix |
| llms.txt Detection | PASS | 6 / 6 | auto-fix |
| Content Signals | ADVICE | not scored | auto-fix |
| Indexability | PASS | 8 / 8 | auto-fix |
| Sitemap Detection | PASS | 5 / 5 | auto-fix |
| SSL / HTTPS | PASS | 2 / 2 | assisted |
| HTTP Behavior | PASS | 3 / 3 | assisted |
| Structured Data | PASS | 14.2 / 15 | auto-fix |
| Schema Validation | PASS | 5 / 5 | auto-fix |
| Meta Title | PASS | 4.1 / 5 | auto-fix |
| Meta Description | PASS | 5 / 5 | auto-fix |
| Open Graph | PASS | 3 / 3 | auto-fix |
| Twitter Cards | FAIL | 1 / 3 | auto-fix |
| Language Tags | PASS | 3 / 3 | auto-fix |
| Mobile Friendly | PASS | 3 / 3 | auto-fix |
| Semantic Headings | PASS | 8 / 8 | auto-fix |
| Content Quality | PASS | 4.8 / 5 | assisted |
| Content Freshness | FAIL | 0.9 / 5 | assisted |
| Author Signals | FAIL | 0.6 / 5 | assisted |
| Image Alt Text | PASS | 5 / 5 | assisted |
| Internal Linking | PASS | 4 / 4 | assisted |
| Accessibility | PASS | 4 / 4 | auto-fix |
| Server-Rendered Content | PASS | 6 / 6 | assisted |
| Markdown for Agents | WARN | 0 / 3 | assisted |
| Agent-Usable Controls | PASS | 4 / 4 | assisted |
| Agent Protocol Discovery | N/A | - | assisted |

## Notes

- Scores come from the repo, not a live page. Tags injected by JavaScript, headers set by your host, and server behaviour can differ in production; checks marked "predicted from config" or "inconclusive" are the ones to confirm live: ask your coding agent to audit the live URL (`/aeotester:audit https://your-site.com` in Claude Code).
- Run the AEOTester fix skill (`/aeotester:fix` in Claude Code) to apply the auto-fixable items. It shows a diff and asks before writing anything.

---

Check a live URL: https://aeotester.com/?utm_source=plugin&utm_medium=report
