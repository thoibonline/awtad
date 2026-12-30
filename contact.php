<?php
// AWTAD Group — Quote / Inquiry Handler (PHP Hosting Ready)
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
    exit;
}

$recipient = 'info@awtadgroup.net'; // Primary group inbox (Metal Coating: metalcoatingsales@awtadgroup.net)

$name     = trim(strip_tags($_POST['name'] ?? ''));
$phone    = trim(strip_tags($_POST['phone'] ?? ''));
$email    = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$division = trim(strip_tags($_POST['division'] ?? 'AWTAD Group'));
$subject  = trim(strip_tags($_POST['subject'] ?? 'General Inquiry'));
$message  = trim(strip_tags($_POST['message'] ?? ''));

if ($name === '' || $phone === '' || !$email || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Please complete all required fields with a valid email.']);
    exit;
}

// Route Metal Coating inquiries to the dedicated inbox as well
$to = $recipient;
if (stripos($division, 'Metal Coating') !== false) {
    $to = 'metalcoatingsales@awtadgroup.net';
}

$mailSubject = "[AWTAD Website] {$division} — {$subject}";
$body = "New website inquiry received:\n\n"
      . "Name: {$name}\n"
      . "Phone: {$phone}\n"
      . "Email: {$email}\n"
      . "Division: {$division}\n"
      . "Subject / Finish: {$subject}\n\n"
      . "Project Details:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: AWTAD Website <no-reply@awtadgroup.net>',
    "Reply-To: {$email}",
];

if (stripos($division, 'Metal Coating') !== false) {
    $headers[] = 'Cc: info@awtadgroup.net';
}

$sent = @mail($to, $mailSubject, $body, implode("\r\n", $headers));
if ($sent) {
    echo json_encode(['ok' => true, 'message' => 'Thank you! Your inquiry has been sent to our Sharjah team.']);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Unable to send email from server. Please contact us directly at info@awtadgroup.net or WhatsApp.']);
}
