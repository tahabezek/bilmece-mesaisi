<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $value): never {
    http_response_code($status);
    echo json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (!in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)) {
    reply(403, ['ok' => false, 'error' => 'Bu kayıt alanı yalnız yerel panel içindir.']);
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if (!in_array($method, ['GET', 'POST'], true)) {
    header('Allow: GET, POST');
    reply(405, ['ok' => false, 'error' => 'Desteklenmeyen yöntem.']);
}

$store = dirname(__DIR__, 2) . '/state/bilmece-panel-kararlar.json';
$payload = null;
if ($method === 'POST') {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && parse_url($origin, PHP_URL_HOST) . (parse_url($origin, PHP_URL_PORT) ? ':' . parse_url($origin, PHP_URL_PORT) : '') !== ($_SERVER['HTTP_HOST'] ?? '')) {
        reply(403, ['ok' => false, 'error' => 'İstek panelin kendi adresinden gelmeli.']);
    }
    if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
        reply(415, ['ok' => false, 'error' => 'JSON bekleniyor.']);
    }
    if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 40000) {
        reply(413, ['ok' => false, 'error' => 'Not çok uzun.']);
    }
    try {
        $payload = json_decode(file_get_contents('php://input', false, null, 0, 40001), true, 32, JSON_THROW_ON_ERROR);
    } catch (Throwable $e) {
        reply(400, ['ok' => false, 'error' => 'JSON okunamadı.']);
    }
    if (!is_array($payload) || !is_string($payload['id'] ?? null) || !preg_match('/^[A-Za-z0-9_-]{1,60}$/D', $payload['id'])) {
        reply(400, ['ok' => false, 'error' => 'Bilmece kimliği geçersiz.']);
    }
    if (!in_array($payload['durum'] ?? '', ['tut', 'duzelt', 'sil', 'bekleyen'], true) || !is_string($payload['not'] ?? null) || strlen($payload['not']) > 30000) {
        reply(400, ['ok' => false, 'error' => 'Karar veya not geçersiz.']);
    }
    $known = [];
    $sources = [
        __DIR__ . '/bilmeceler.json',
        dirname(__DIR__) . '/derin_uretim_2026-12-05/panel_adaylar.json',
        dirname(__DIR__) . '/devam_2026-12-06/panel_adaylar.json',
        dirname(__DIR__) . '/ozgun_tur_2026-12-06/panel_adaylar.json',
        dirname(__DIR__) . '/zor_kurgu_2026-12-06/panel_adaylar.json',
        dirname(__DIR__) . '/kapsamli_denetim_2026-12-06/panel_adaylar.json',
        dirname(__DIR__) . '/kapsamli_denetim_2026-12-06/temiz_liste.json',
    ];
    foreach ($sources as $source) {
        $rows = json_decode((string)@file_get_contents($source), true);
        foreach (is_array($rows) ? $rows : [] as $row) {
            if (isset($row['id'])) $known[$row['id']] = $row['ad'] ?? '';
        }
    }
    if (!array_key_exists($payload['id'], $known)) {
        reply(404, ['ok' => false, 'error' => 'Bilmece listede yok.']);
    }
}

if ($method === 'GET' && !file_exists($store)) reply(200, ['ok' => true, 'kararlar' => (object)[]]);
$handle = @fopen($store, $method === 'GET' ? 'r' : 'c+');
if ($handle === false) reply(500, ['ok' => false, 'error' => 'Karar dosyası açılamadı.']);
if (!flock($handle, $method === 'GET' ? LOCK_SH : LOCK_EX)) {
    fclose($handle);
    reply(500, ['ok' => false, 'error' => 'Karar dosyası kilitlenemedi.']);
}
$raw = stream_get_contents($handle);
try {
    $records = trim($raw) === '' ? [] : json_decode($raw, true, 64, JSON_THROW_ON_ERROR);
    if (!is_array($records)) throw new RuntimeException('Geçersiz kayıt');
} catch (Throwable $e) {
    flock($handle, LOCK_UN);
    fclose($handle);
    reply(500, ['ok' => false, 'error' => 'Mevcut karar dosyası okunamadı; üzerine yazılmadı.']);
}

if ($method === 'POST') {
    $records[$payload['id']] = [
        'durum' => $payload['durum'],
        'not' => $payload['not'],
        'ad' => $known[$payload['id']],
        'zaman' => (int)round(microtime(true) * 1000),
    ];
    $encoded = json_encode((object)$records, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT | JSON_THROW_ON_ERROR) . "\n";
    rewind($handle);
    if (!ftruncate($handle, 0) || fwrite($handle, $encoded) !== strlen($encoded) || !fflush($handle)) {
        flock($handle, LOCK_UN);
        fclose($handle);
        reply(500, ['ok' => false, 'error' => 'Karar kaydedilemedi.']);
    }
}
flock($handle, LOCK_UN);
fclose($handle);
reply(200, ['ok' => true, 'kararlar' => (object)$records]);
