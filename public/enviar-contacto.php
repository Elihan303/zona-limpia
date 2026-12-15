<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, bool $ok = false): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405);
}

$contentType = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '', 2)[0]));
if ($contentType !== 'application/json') {
    respond(415);
}

$raw = file_get_contents('php://input', false, null, 0, 32769);
if ($raw === false || strlen($raw) > 32768) {
    respond(413);
}

$data = json_decode($raw, true);
$limits = ['companyName' => 160, 'email' => 254, 'subject' => 180, 'description' => 4000];
$fields = [];
foreach ($limits as $name => $limit) {
    $value = $data[$name] ?? null;
    if (!is_string($value) || trim($value) === '' || preg_match_all('/./us', $value) > $limit) {
        respond(422);
    }
    $fields[$name] = trim($value);
}
if (!filter_var($fields['email'], FILTER_VALIDATE_EMAIL) ||
    preg_match('/[\r\n\x00]/', $fields['subject'])) {
    respond(422);
}

$configPath = dirname(__DIR__) . '/zona-limpia-contact.ini';
$config = is_readable($configPath) ? parse_ini_file($configPath, false, INI_SCANNER_RAW) : [];
$apiKey = trim($config['RESEND_API_KEY'] ?? '');
$recipient = $config['CONTACT_EMAIL'] ?? 'ventas@zonalimpia.com.do';
if ($apiKey === '' || !filter_var($recipient, FILTER_VALIDATE_EMAIL) || !function_exists('curl_init')) {
    error_log('Zona Limpia: invalid contact configuration or missing PHP cURL.');
    respond(503);
}

$company = $fields['companyName'];
$email = $fields['email'];
$subject = $fields['subject'];
$description = $fields['description'];

$request = curl_init('https://api.resend.com/emails');
curl_setopt_array($request, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode([
        'from' => 'Zona Limpia <noreplay@contacto.zonalimpia.com.do>',
        'to' => [$recipient],
        'reply_to' => $email,
        'subject' => 'Nuevo contacto: ' . $subject,
        'text' => "Empresa: $company\nCorreo: $email\nAsunto: $subject\n\n$description",
    ]),
]);

$response = curl_exec($request);
$status = (int) curl_getinfo($request, CURLINFO_HTTP_CODE);
if ($response === false || $status < 200 || $status >= 300) {
    error_log('Zona Limpia: Resend failed with HTTP ' . $status . '.');
    respond(502);
}

respond(200, true);
