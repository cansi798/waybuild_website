// Content-Collections: Ratgeber-Artikel als Markdown in src/content/ratgeber/, Blog-Beiträge in src/content/blog/
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const ratgeber = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ratgeber' }),
  schema: z.object({
    title: z.string().max(50), // + " | webgold" ≤ 60 Zeichen
    description: z.string().min(70).max(160),
    /** Kurzfassung ganz oben – für Eilige (und KI-Suchen) */
    kurz: z.array(z.string()).min(2).max(4),
    datum: z.coerce.date(),
    /** Optional: Datum der letzten inhaltlichen Überarbeitung (sichtbar als „Stand“, JSON-LD dateModified). Nur setzen, wenn wirklich überarbeitet. */
    aktualisiert: z.coerce.date().optional(),
    /** Optional: Leistung (slug aus config/leistungen.ts), die statt „Website as a Service“ am Ende empfohlen wird */
    leistung: z.string().optional(),
  }),
});

// Blog (Jamil, Talk qh87y3sj #5264, 09.11.2026: Hauptpunkt „Wissen“ = Ratgeber, Fragen und Blog).
// draft: true = Entwurf für Jamil zum Gegenlesen: Seite wird gebaut (Vorschau), zeigt „Entwurf – wird noch geprüft“,
// steht auf noindex, nicht in der Sitemap (astro.config.mjs) und nicht in llms.txt.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(50), // + " | webgold" ≤ 60 Zeichen
    description: z.string().min(70).max(160),
    date: z.coerce.date(),
    /** Optional: Datum der letzten inhaltlichen Überarbeitung (sichtbar als „Stand“, JSON-LD dateModified). Nur setzen, wenn wirklich überarbeitet. */
    aktualisiert: z.coerce.date().optional(),
    draft: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

// Leistungen NEU (Jamil, Talk qh87y3sj #5274 Vorschlag, #5276 „ok“, 09.11.2026): 12 Seiten in 4 Gruppen (seit #5630 ohne Social Media), nur aus der
// Startseite abgeleitet. Seiten unter /leistungen/<slug>/ (src/pages/leistungen/[slug].astro), Gruppen/Reihenfolge in
// src/config/leistungen-neu.ts. Links im Text als /leistungen/<slug>/ schreiben; den Basis-Pfad setzt
// src/lib/markdown-basislinks.mjs beim Bauen davor. Keine Preise in diesen Dateien (Preise nur auf /preise/).
const leistungen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/leistungen' }),
  schema: z.object({
    title: z.string().max(50), // H1 und <title> (+ " | webgold")
    menuTitel: z.string().max(30),
    gruppe: z.enum(['gefunden', 'vertrauen', 'anfragen', 'betreuung']),
    station: z.enum(['aufmerksamkeit', 'vertrauen', 'anfrage', 'bearbeitung', 'betreuung']),
    kurz: z.string().max(100),
    unterzeile: z.string().max(60).optional(), // Zeile direkt unter der H1 (Jamil #7120/#7126 b, nur Website)
    description: z.string().min(70).max(165),
    /** Paket-Hinweis nur wie auf der Startseite belegt, sonst „auf Anfrage“ */
    paket: z.string(),
    fragen: z.array(z.object({ frage: z.string(), antwort: z.string() })).min(1).max(4), // KISS: höchstens 4 Fragen
    // KISS-Vorlage aller Leistungsseiten (30.11.2026, Can: „keep it simple“, mehr Icons statt Text; LeistungSeite.astro):
    // Kopf → Problem (3 Karten) → Lösung (Icon-Kacheln) → Beispiele → Preis kompakt → Fragen (max. 4) → nächster Schritt.
    // `icon` = Name aus IconName (src/config/site.ts). Keine Preise in diesen Dateien, Preise nur aus pakete-abo.ts.
    /** „Kennen Sie das?“: genau drei Probleme, je Icon, kurzer Titel und EIN Satz */
    probleme: z.array(z.object({ icon: z.string(), titel: z.string(), text: z.string() })).length(3),
    /** „Was Sie bekommen“: 4–6 Kacheln, je Icon + 3–6 Wörter; `gruppe` = kleines Paket-Etikett (z. B. „ab Website + Google & KI“) */
    umfang: z.array(z.object({ icon: z.string(), text: z.string(), gruppe: z.string().optional() })).min(4).max(6),
    /** Optional EINE feine Zeile unter den Kacheln, nur für nötige Hinweise (Recht, „nicht enthalten“) */
    umfangHinweis: z.string().optional(),
    /** Preis kompakt: Paket-IDs aus src/config/pakete-abo.ts; leer (und ohne extras/komplett) = auf Anfrage */
    pakete: z.array(z.enum(['basis', 'plus'])).optional(),
    /** true = Preis kompakt zeigt die einmaligen Extras (EINMALIG_DAZU aus pakete-abo.ts) */
    extras: z.boolean().optional(),
    /** true = Preis kompakt zeigt „Individuelle Software“ (KOMPLETTPAKET aus pakete-abo.ts); Jamil #6011, Audit #5953 L1 */
    komplett: z.boolean().optional(),
    /** EIN Satz zum Paket (ohne Preise; Preise kommen nur aus pakete-abo.ts) */
    paketText: z.string(),
    /** Verwandte Leistungen (Slugs), höchstens 3, als schlanke Linkzeile unter der Lösung */
    verwandt: z.array(z.string()).max(3).optional(),
  }),
});

export const collections = { ratgeber, blog, leistungen };
