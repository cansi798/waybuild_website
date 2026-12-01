// „Darum webgold“ – Vorteile auf einen Blick (Can, 30.11.2026: „Schmück das Angebot mehr aus, mehr Argumente, mehr USP, klarer“).
// Genutzt von src/components/angebot/AngebotVorteile.astro (DE und EN über lang-Prop).
// NUR bestätigte Fakten (Inhaber 30.11.2026 bzw. schon auf der Seite belegt). Keine Superlative, keine Garantien, keine Zahlen ohne Beleg,
// keine Google-/KI-Platzierungszusagen, keine Konkurrenznamen. Zeiten immer mit „in der Regel“ / „usually“ (UWG, AGB § 7).
// Bewusst NICHT hervorgehoben (nicht freigegeben): „Domain bleibt Ihre“, „Änderungen inklusive/unbegrenzt“.
// Preise NIE fest schreiben: Monatspreis aus pakete-abo.ts, Laufzeit-Hinweis steht als Kleingedrucktes unter den Kacheln.
// ==Wort== = goldener Marker (lib/hl.ts).
import type { IconName } from './site';
import { aboPreisAb, euro, LAUFZEIT_HINWEIS } from './pakete-abo';
import { eur, LAUFZEIT } from './i18n/en';

export type Vorteil = { id: string; icon: IconName; titel: string; text: string };
export type VergleichZeile = { icon: IconName; text: string };
export type VorteileTexte = {
  kenn: string;
  titel: string;
  lead: string;
  liste: Vorteil[];
  /** Kleingedrucktes unter den Kacheln (Preis netto + Laufzeit, weil eine Kachel einen Preis nennt) */
  fein: string;
  /** „Im Abo statt einmal kaufen“: sachliche Gegenüberstellung der Modelle, ohne Konkurrenznamen und ohne Zahlen */
  vergleich: {
    titel: string;
    einmal: { titel: string; zeilen: VergleichZeile[] };
    abo: { titel: string; zeilen: VergleichZeile[] };
  };
};

export const VORTEILE_DE: VorteileTexte = {
  kenn: 'Darum webgold',
  titel: 'Alles drin. ==Ein fester Preis==.',
  lead: 'Was Sie bei uns bekommen, auf einen Blick.',
  liste: [
    // Preis bleibt während der Laufzeit gleich: vom Inhaber bestätigt (30.11.2026); Einrichtungsgebühr gilt nur für Websites (Software: ab 1.000 €)
    { id: 'preis', icon: 'euro', titel: 'Fester Monatspreis', text: `Website ab ${euro(aboPreisAb())} netto, ohne Einrichtungsgebühr, gleich über die ganze Laufzeit.` },
    // E-Mail-Postfächer: im Paket Profi-Website enthalten (Inhaber 30.11.2026)
    { id: 'alles', icon: 'server', titel: 'Alles drin', text: 'Hosting, Updates, Sicherungen, SSL und bis zu 20 E-Mail-Postfächer.' },
    // Vertretung bei Urlaub/Krankheit: Jamil #6055 Fr. 29, versprechen.ts
    { id: 'ansprechpartner', icon: 'user', titel: 'Fester Ansprechpartner', text: 'Kennt Ihr Unternehmen, mit Vertretung bei Urlaub und Krankheit.' },
    { id: 'vorschau', icon: 'eye', titel: 'Erst sehen, dann entscheiden', text: 'Kostenlose, unverbindliche Vorschau, in der Regel am nächsten Werktag.' },
    { id: 'hand', icon: 'layers', titel: 'Alles aus einer Hand', text: 'Website und individuelle Software, einzeln oder kombiniert.' },
    // „datenschutzfreundlich eingerichtet“ wie IN_ALLEN (site.ts), Abmahn-Check Teil B 30.11.2026
    { id: 'deutschland', icon: 'lock', titel: 'Hosting in Deutschland', text: 'Ohne Tracking-Cookies, datenschutzfreundlich eingerichtet.' },
  ],
  fein: `Preise netto zzgl. MwSt. ${LAUFZEIT_HINWEIS}`,
  vergleich: {
    titel: 'Im Abo statt ==einmal kaufen==',
    einmal: {
      titel: 'Einmal kaufen',
      zeilen: [
        // „meist“: allgemeine Beschreibung des Modells, keine Aussage über bestimmte Anbieter
        { icon: 'euro', text: 'Projektpreis meist auf einmal zu Beginn' },
        { icon: 'tools', text: 'Hosting, Updates und Sicherungen meist extra' },
      ],
    },
    abo: {
      titel: 'Im Abo bei webgold',
      zeilen: [
        // Aufwand verteilt sich auf die Laufzeit: WARUM_24 (pakete-abo.ts)
        { icon: 'calendar', text: 'Fester Monatspreis, der Aufbau verteilt sich auf die Laufzeit' },
        { icon: 'shield', text: 'Hosting, Updates und Sicherungen inklusive' },
      ],
    },
  },
};

export const VORTEILE_EN: VorteileTexte = {
  kenn: 'Why webgold',
  titel: 'Everything included. ==One fixed price==.',
  lead: 'What you get with us, at a glance.',
  liste: [
    { id: 'preis', icon: 'euro', titel: 'Fixed monthly price', text: `Website from ${eur(aboPreisAb())} net, no setup fee, the same for the whole term.` },
    { id: 'alles', icon: 'server', titel: 'Everything included', text: 'Hosting, updates, backups, SSL and up to 20 email mailboxes.' },
    { id: 'ansprechpartner', icon: 'user', titel: 'One contact person', text: 'Knows your business, with cover during holidays and sickness.' },
    { id: 'vorschau', icon: 'eye', titel: 'See it first, then decide', text: 'Free, no-obligation preview, usually by the next working day.' },
    { id: 'hand', icon: 'layers', titel: 'All from one source', text: 'Website and custom software, on their own or combined.' },
    { id: 'deutschland', icon: 'lock', titel: 'Hosted in Germany', text: 'No tracking cookies, set up with data protection in mind.' },
  ],
  fein: `Prices net, plus VAT. ${LAUFZEIT}`,
  vergleich: {
    titel: 'Subscribe instead of ==buying once==',
    einmal: {
      titel: 'One-off purchase',
      zeilen: [
        { icon: 'euro', text: 'Project price usually paid up front' },
        { icon: 'tools', text: 'Hosting, updates and backups usually extra' },
      ],
    },
    abo: {
      titel: 'Subscription with webgold',
      zeilen: [
        { icon: 'calendar', text: 'Fixed monthly price, the build is spread over the term' },
        { icon: 'shield', text: 'Hosting, updates and backups included' },
      ],
    },
  },
};

export const vorteileTexte = (lang: 'de' | 'en' = 'de') => (lang === 'en' ? VORTEILE_EN : VORTEILE_DE);
