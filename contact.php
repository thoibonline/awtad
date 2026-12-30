<?php
// AWTAD Group — Quote / Inquiry Handler (PHP Hosting Ready)
// Sends all submitted website enquiries directly to thoibawtad@gmail.com
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
    exit;
}

// Recipient email for all website enquiries
$to = 'thoibawtad@gmail.com';

// Sanitize & prevent email header injection
function clean_header_value($val) {
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], '', strip_tags($val)));
}

$name     = clean_header_value($_POST['name'] ?? '');
$phone    = clean_header_value($_POST['phone'] ?? '');
$emailRaw = clean_header_value($_POST['email'] ?? '');
$email    = filter_var($emailRaw, FILTER_VALIDATE_EMAIL);
$division = clean_header_value($_POST['division'] ?? 'AWTAD Group');
$subject  = clean_header_value($_POST['subject'] ?? 'General Inquiry');
$message  = trim(strip_tags($_POST['message'] ?? ''));

if ($name === '' || $phone === '' || !$email || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Please complete all required fields with a valid email address.']);
    exit;
}

$submittedAt = gmdate('Y-m-d H:i:s') . ' UTC';
$mailSubject = "[AWTAD Enquiry] {$division} — " . ($subject !== '' ? $subject : 'General Inquiry');

$body = "New website enquiry received from AWTAD Group website:\n"
      . "====================================================\n\n"
      . "Name:             {$name}\n"
      . "Phone / WhatsApp: {$phone}\n"
      . "Email:            {$email}\n"
      . "Division:         {$division}\n"
      . "Product / Finish: " . ($subject !== '' ? $subject : 'N/A') . "\n"
      . "Submitted At:     {$submittedAt}\n\n"
      . "Project Details:\n"
      . "----------------------------------------------------\n"
      . "{$message}\n";

$domain = preg_replace('/[^a-zA-Z0-9.-]/', '', $_SERVER['SERVER_NAME'] ?? 'awtaduae.com');
$fromAddress = "no-reply@{$domain}";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    "From: AWTAD Website <{$fromAddress}>",
    "Reply-To: {$name} <{$email}>",
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $mailSubject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode([
        'ok' => true,
        'message' => 'Thank you! Your enquiry has been sent successfully to our team. We will contact you shortly.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'Server mail could not deliver right now. Please email us directly at thoibawtad@gmail.com or contact +971 50 646 4788.'
    ]);
}
