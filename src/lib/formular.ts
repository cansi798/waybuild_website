// Formular-Versand über das eigene PHP-Skript auf dem Webspace (server/anfrage.php → dist/anfrage.php, nur Live-Build).
// Kein Drittanbieter (Web3Forms entfernt am 30.11.2026). In der GitHub-Pages-Vorschau gibt es kein PHP:
// dort ist der Endpunkt leer und die Formulare öffnen wie bisher das E-Mail-Programm.
import { IS_PREVIEW } from './env';
import { href } from './paths';

export const FORM_ENDPOINT = IS_PREVIEW ? '' : href('/anfrage.php');
