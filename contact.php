<?php
header('Content-Type: application/json');

$db_host = 'localhost';
$db_username = 'root';
$db_password = '';
$db_name = 'portfolio_db';

$conn = new mysqli($db_host, $db_username, $db_password, $db_name);

if ($conn->connect_error) {
    echo json_encode([
        'success' => false,
        'message' => 'Database connection failed.'
    ]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if ($name === '' || $email === '' || $message === '') {
        echo json_encode([
            'success' => false,
            'message' => 'Please complete every field before sending your message.'
        ]);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please enter a valid email address.'
        ]);
        exit;
    }

    $name = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
    $message = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');

    $stmt = $conn->prepare("INSERT INTO contact_message (name, email, message) VALUES (?, ?, ?)");

    if (!$stmt) {
        echo json_encode([
            'success' => false,
            'message' => 'Unable to prepare the database statement.'
        ]);
        exit;
    }

    $stmt->bind_param('sss', $name, $email, $message);

    if ($stmt->execute()) {
        echo json_encode([
            'success' => true,
            'message' => 'Thanks for contacting me — your message has been sent.'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Your message could not be saved. Please try again.'
        ]);
    }

    $stmt->close();
    $conn->close();
    exit;
}

echo json_encode([
    'success' => false,
    'message' => 'Invalid request method.'
]);
