// Gemeinsame Typen der Bausteine Ls*.astro (Leistungs- und Branchenseiten, Runde 2, 30.11.2026).
import type { IconName } from '../../config/site';

/** Problem-Karte: Icon, kurzer Titel, EIN Satz; Branchen zusätzlich `wende` (Lösung) */
export type ProblemKarte = { icon: IconName; titel: string; text?: string; wende?: string };
/** Lösungs-Kachel: Icon + 3–6 Wörter, optional Paket-Etikett */
export type LoesungKachel = { icon: IconName; text: string; etikett?: string };
/** Link der schlanken Linkzeile */
export type LoesungLink = { href: string; text: string; icon?: IconName };
/** Beispielprojekt: Bild (Name in src/assets/bilder/), Name, Unterzeile, EIN Ergebnis-Satz, Etikett (Online/Vorschau) */
export type BeweisKarte = { bild: string; alt: string; name: string; unter?: string; satz: string; etikett?: string };
/** Kachel der Übersichten /leistungen/ und /branchen/ */
export type NavKachel = { href: string; icon: IconName; name: string; kurz: string; etikett?: string };
