<?php
/**
 * webgold – Formular-Versand auf dem eigenen Webspace (ALL-INKL), ohne Drittanbieter.
 * Wird beim Live-Build nach dist/anfrage.php kopiert (scripts/postbuild.mjs), nicht in die Vorschau.
 *
 * Nimmt die Anfragen aller Formulare entgegen (Kontaktseite, Hero, Abschluss auf der Startseite) als JSON
 * und schickt sie als E-Mail an EMPFAENGER. Antwort immer JSON: {"success":true} oder {"success":false,"message":"…"}.
 *
 * Schutz: nur POST, nur von der eigenen Domain (Origin/Referer), Honeypot-Feld „website“, Größen- und Feldlimits,
 * keine Zeilenumbrüche in Kopfzeilen (Header-Injection), einfache Begrenzung auf 5 Anfragen je 10 Minuten
 * und IP-Adresse (nur als gesalzener Hash; Zählerdateien werden nach 24 Stunden gelöscht – siehe Datenschutzerklärung).
 * Fehler werden nie angezeigt, nur ins Server-Log geschrieben (ohne Feldinhalte, ohne IP).
 */

declare(strict_types=1);

// ---- Einstellungen ------------------------------------------------------------------------------------------------
const EMPFAENGER   = 'service@webgold.io';          // Postfach, in dem die Anfragen landen
const ABSENDER     = 'service@webgold.io';          // muss ein Postfach auf diesem Webspace sein (sonst Spam-Ordner)
const ABSENDERNAME = 'webgold Website';
const DOMAINS      = ['webgold.io', 'www.webgold.io'];
const MAX_JE_FENSTER = 5;                           // Anfragen je IP …
const FENSTER_SEK    = 600;                         // … in 10 Minuten
const MAX_BYTES      = 20000;                       // größere Anfragen werden abgelehnt
const MAX_FELDER     = 40;
const MAX_FELDLAENGE = 5000;
// --------------------------------------------------------------------------------------------------------------------

ini_set('display_errors', '0');
ini_set('log_errors', '1');
date_default_timezone_set('Europe/Berlin');
mb_internal_encoding('UTF-8');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function antwort(int $code, bool $ok, string $meldung = ''): void
{
    // Sicherheitsrelevante Abweisungen und Versandfehler protokollieren (fester Ereignisname, keine Inhalte, keine IP)
    if (in_array($code, [403, 413, 429, 500], true)) {
        error_log('webgold anfrage_' . $code);
    }
    http_response_code($code);
    echo json_encode($ok ? ['success' => true] : ['success' => false, 'message' => $meldung], JSON_UNESCAPED_UNICODE);
    exit;
}

/** Eine Zeile ohne Steuerzeichen (für Betreff, Reply-To). */
function zeile(string $s, int $max = 200): string
{
    $s = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $s) ?? '';
    return mb_substr(trim($s), 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    antwort(405, false, 'Nur POST.');
}

// Nur Anfragen von der eigenen Website (Browser senden Origin bei fetch-POST immer mit)
$herkunft = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$host = strtolower((string) parse_url($herkunft, PHP_URL_HOST));
if (!in_array($host, DOMAINS, true)) {
    antwort(403, false, 'Unbekannte Herkunft.');
}

$roh = file_get_contents('php://input', false, null, 0, MAX_BYTES + 1);
if ($roh === false || strlen($roh) > MAX_BYTES) {
    antwort(413, false, 'Anfrage zu groß.');
}
$daten = json_decode($roh, true);
if (!is_array($daten)) {
    $daten = $_POST; // Rückfall: klassisches Formular ohne JavaScript
}
if (!is_array($daten) || count($daten) > MAX_FELDER) {
    antwort(400, false, 'Ungültige Anfrage.');
}

// Honeypot: echte Menschen sehen das Feld nicht. Bots bekommen „Erfolg“, es wird aber nichts gesendet.
if (!empty($daten['website'])) {
    antwort(200, true);
}

// Felder säubern: nur einfache Namen, nur Texte, begrenzte Länge
$felder = [];
foreach ($daten as $k => $v) {
    if (!is_string($k) || !preg_match('/^[a-z0-9_]{1,40}$/i', $k) || is_array($v) || is_object($v)) {
        continue;
    }
    if (in_array($k, ['website', 'subject', 'from_name', 'replyto', 'datenschutz', 'access_key'], true)) {
        continue;
    }
    $v = trim(mb_substr(str_replace("\0", '', (string) $v), 0, MAX_FELDLAENGE));
    if ($v !== '') {
        $felder[$k] = $v;
    }
}

foreach (['email', 'subject'] as $k) {
    if (isset($daten[$k]) && !is_string($daten[$k])) {
        antwort(400, false, 'Ungültige Anfrage.');
    }
}
$email = isset($daten['email']) ? zeile((string) $daten['email'], 254) : '';
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    antwort(422, false, 'Bitte prüfen Sie Ihre E-Mail-Adresse.');
}
$erreichbar = $email !== '' || !empty($felder['telefon']) || !empty($felder['kontakt']);
if (!$erreichbar) {
    antwort(422, false, 'Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.');
}

// Begrenzung je IP (Hash statt IP, Datei im temporären Ordner, nach FENSTER_SEK verworfen)
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '0');
// IPv6: auf das /64-Präfix kürzen (ein Anschluss hat viele Adressen)
if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV6)) {
    $ip = bin2hex(substr((string) inet_pton($ip), 0, 8)) . '/64';
}
$schluessel = hash('sha256', $ip . '|' . __FILE__ . '|' . gmdate('Y-m-d'));
$datei = rtrim(sys_get_temp_dir(), '/\\') . '/webgold-anfrage-' . substr($schluessel, 0, 32);
$jetzt = time();
// Alte Einträge (älter als 24 Stunden) löschen – so steht es in der Datenschutzerklärung
foreach (glob(rtrim(sys_get_temp_dir(), '/\\') . '/webgold-anfrage-*') ?: [] as $alt) {
    if (@filemtime($alt) < $jetzt - 86400) {
        @unlink($alt);
    }
}
// Lesen und Schreiben unter einer Sperre (gleichzeitige Anfragen können das Limit nicht umgehen)
$fh = @fopen($datei, 'c+');
if ($fh === false || !flock($fh, LOCK_EX)) {
    error_log('webgold anfrage_zaehler_fehler'); // Begrenzung nicht möglich – Anfrage trotzdem annehmen, aber protokollieren
} else {
    $zeiten = array_filter(
        array_map('intval', explode(',', (string) stream_get_contents($fh))),
        static fn (int $t) => $t > $jetzt - FENSTER_SEK
    );
    if (count($zeiten) >= MAX_JE_FENSTER) {
        flock($fh, LOCK_UN);
        fclose($fh);
        antwort(429, false, 'Zu viele Anfragen. Bitte versuchen Sie es in ein paar Minuten erneut.');
    }
    $zeiten[] = $jetzt;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, implode(',', $zeiten));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
}

// E-Mail zusammenbauen
$betreff = zeile((string) ($daten['subject'] ?? ''), 150);
if ($betreff === '') {
    $betreff = 'Neue Anfrage über die Website';
}
$text = "Neue Anfrage über webgold.io\n" . str_repeat('=', 40) . "\n\n";
foreach ($felder as $k => $v) {
    $text .= ucfirst(str_replace('_', ' ', $k)) . ': ' . $v . "\n";
}
$text .= "\n" . str_repeat('-', 40) . "\nGesendet: " . date('d.m.Y H:i') . " Uhr\n";

$kopf = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: ' . mb_encode_mimeheader(ABSENDERNAME, 'UTF-8', 'Q') . ' <' . ABSENDER . '>',
    'X-Mailer: webgold-anfrage',
];
if ($email !== '') {
    $kopf[] = 'Reply-To: ' . $email;
}

$ok = mail(
    EMPFAENGER,
    mb_encode_mimeheader($betreff, 'UTF-8', 'B'),
    $text,
    implode("\r\n", $kopf),
    '-f' . ABSENDER
);

if (!$ok) {
    antwort(500, false, 'Versand fehlgeschlagen.');
}
antwort(200, true);
