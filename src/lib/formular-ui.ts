// Gemeinsame Formular-Helfer für ALLE Formulare (Kontaktseite, EN Contact, Hero-Schnellfeld, Startseiten-Abschluss), 30.11.2026.
// Optik: src/styles/formular.css (.fo). Bausteine: src/components/FormDatenschutz.astro, src/components/FormStatus.astro.
// Regeln von server/anfrage.php (NICHT ändern): JSON-POST, Feldnamen ^[a-z0-9_]{1,40}$, nur Texte (keine Arrays/Objekte), höchstens 40 Felder,
// je Feld höchstens 5000 Zeichen, Honeypot „website“ muss leer bleiben, mindestens eins von email/telefon/kontakt, `email` wird geprüft
// (PHP FILTER_VALIDATE_EMAIL – deshalb hier eine strenge, ASCII-basierte Prüfung, damit der Server nichts ablehnt, was der Browser durchlässt).

export type Feld = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** E-Mail wie FILTER_VALIDATE_EMAIL: ASCII, keine doppelten Punkte, Domain mit Endung. */
export const MAIL = /^(?!\.)(?!.*\.\.)[a-z0-9.!#$%&'*+/=?^_`{|}~-]+(?<!\.)@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;
/** Telefonnummer: beginnt mit + oder Ziffer, mindestens 6 Zeichen aus Ziffern, Leerzeichen, / ( ) - */
export const TEL = /^[+\d][\d\s/()-]{5,}$/;
/** Website-Adresse, auch ohne https:// („www.webgold.io“) */
export const URL_OK = (v: string) => {
  try { const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`); return /\.[a-z]{2,}$/i.test(u.hostname); } catch { return false; }
};
/** Adresse für den Versand vereinheitlichen (https:// davor) */
export const mitHttps = (v: string) => (/^https?:\/\//i.test(v.trim()) ? v.trim() : `https://${v.trim()}`);

/** Sprache des Formulars (für Standardtexte) */
const istEn = (form: HTMLFormElement) => (form.closest('[lang]')?.getAttribute('lang') ?? document.documentElement.lang).startsWith('en');

/** Wo die Fehlermeldung steht: nach dem Element mit data-fo-ort (z. B. Hero-Zeile aus Feld + Knopf), bei Kästchen nach ihrer
 *  <label>-Zeile, sonst direkt unter dem Feld (im .fo-feld, also NICHT im Label – sonst würde sie Teil des Feldnamens). */
const ortVon = (f: Feld) =>
  f.closest('[data-fo-ort]') ?? (f instanceof HTMLInputElement && (f.type === 'checkbox' || f.type === 'radio') ? f.closest('label') : null) ?? f;

/**
 * Fehlermeldung unter einem Feld setzen (text) oder entfernen (''). Verknüpft per aria-invalid + aria-describedby
 * (vorhandene Hinweise in aria-describedby bleiben erhalten). Gibt true zurück, wenn das Feld in Ordnung ist.
 */
export function setzeFehler(f: Feld, text: string): boolean {
  const id = `${f.form?.id || 'fo'}-fehler-${f.name}`;
  let el = document.getElementById(id);
  const beschr = (f.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((x) => x && x !== id);
  if (!text) {
    el?.remove();
    f.removeAttribute('aria-invalid');
    if (beschr.length) f.setAttribute('aria-describedby', beschr.join(' ')); else f.removeAttribute('aria-describedby');
    return true;
  }
  if (!el) {
    el = document.createElement('p');
    el.id = id;
    el.className = 'fo-fehler';
    ortVon(f).insertAdjacentElement('afterend', el);
  }
  el.textContent = text;
  f.setAttribute('aria-invalid', 'true');
  f.setAttribute('aria-describedby', [id, ...beschr].join(' '));
  return false;
}

/**
 * Alle Felder prüfen (regel liefert die Meldung oder ''). Deaktivierte/ausgeblendete Felder gelten als in Ordnung.
 * Fokus springt auf das erste fehlerhafte Feld. Gibt true zurück, wenn alles passt.
 */
export function pruefeAlle(felder: Feld[], regel: (f: Feld) => string): boolean {
  const fehlerhaft = felder.filter((f) => !setzeFehler(f, f.disabled ? '' : regel(f)));
  if (fehlerhaft.length) { fehlerhaft[0].focus(); return false; }
  return true;
}

/** Nach einem Fehler beim Tippen/Ändern neu prüfen, damit die Meldung verschwindet, sobald es passt. */
export function liveNachpruefen(felder: Feld[], regel: (f: Feld) => string, mit?: (f: Feld) => Feld[]) {
  felder.forEach((f) => f.addEventListener(f instanceof HTMLInputElement && (f.type === 'checkbox' || f.type === 'radio') ? 'change' : 'input', () => {
    (mit ? mit(f) : [f]).forEach((g) => { if (g.getAttribute('aria-invalid') === 'true') setzeFehler(g, g.disabled ? '' : regel(g)); });
  }));
}

/** Standardmeldung für die Datenschutz-Zeile */
export const datenschutzMeldung = (form: HTMLFormElement) =>
  istEn(form) ? 'Please confirm that you have read the privacy policy.' : 'Bitte bestätigen Sie, dass Sie die Datenschutzerklärung gelesen haben.';

const statusEl = (form: HTMLFormElement) => form.querySelector<HTMLElement>('[data-fo-status]');
const fehlbox = (form: HTMLFormElement) => form.querySelector<HTMLElement>('[data-fo-fehlbox]');
const knoepfe = (form: HTMLFormElement) => [...form.querySelectorAll<HTMLButtonElement>('button[type="submit"]')];

/** Hinweis in der Statuszeile (z. B. „Ihr E-Mail-Programm hat sich geöffnet …“); '' leert sie. */
export function zeigeStatus(form: HTMLFormElement, text: string) {
  const s = statusEl(form);
  if (!s) return;
  s.removeAttribute('data-art');
  s.textContent = text;
  const box = fehlbox(form);
  if (box) box.hidden = true;
}

/** Sende-Status an/aus: „Wird gesendet …“ mit Spinner, Knopf deaktiviert (aria-busy). */
export function sendet(form: HTMLFormElement, an: boolean) {
  const s = statusEl(form);
  const box = fehlbox(form);
  if (box && an) box.hidden = true;
  knoepfe(form).forEach((b) => { b.disabled = an; if (an) b.setAttribute('aria-busy', 'true'); else b.removeAttribute('aria-busy'); });
  form.setAttribute('aria-busy', String(an));
  if (!s) return;
  if (an) { s.dataset.art = 'senden'; s.textContent = istEn(form) ? 'Sending …' : 'Wird gesendet …'; } else { s.removeAttribute('data-art'); s.textContent = ''; }
}

/** Serverfehler: Sende-Status aus, Meldung mit Alternativen (Telefon, WhatsApp, E-Mail) zeigen; text ersetzt den Standardsatz. */
export function zeigeServerfehler(form: HTMLFormElement, text?: string) {
  sendet(form, false);
  const box = fehlbox(form);
  if (!box) return;
  const t = box.querySelector<HTMLElement>('[data-fo-fehltext]');
  if (t) t.textContent = text ?? t.dataset.standard ?? t.textContent ?? '';
  box.hidden = false;
}

/**
 * Versand als JSON an server/anfrage.php. Wirft bei Fehler einen Error mit dem HTTP-Status als message.
 * Nur Texte, leere Felder werden weggelassen (zählt nicht gegen die 40 Felder), Feldnamen werden gegen die Server-Regel geprüft.
 */
export async function sendeAnfrage(endpoint: string, daten: Record<string, string>) {
  const sauber: Record<string, string> = {};
  for (const [k, v] of Object.entries(daten)) {
    if (!/^[a-z0-9_]{1,40}$/.test(k) || typeof v !== 'string') continue;
    const w = v.trim().slice(0, 5000);
    if (w) sauber[k] = w;
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(sauber),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) throw new Error(String(res.status || 0));
}
