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
    $username = trim($_POST['username'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = trim($_POST['password'] ?? '');

    if ($username === '' || $email === '' || $password === '') {
        echo json_encode([
            'success' => false,
            'message' => 'Please complete all fields before signing up.'
        ]);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please provide a valid email address.'
        ]);
        exit;
    }

    if (strlen($password) < 8) {
        echo json_encode([
            'success' => false,
            'message' => 'Password must be at least 8 characters long.'
        ]);
        exit;
    }

    $username = htmlspecialchars($username, ENT_QUOTES, 'UTF-8');
    $email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
    $passwordHash = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare(
        'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)'
    );

    if (!$stmt) {
        echo json_encode([
            'success' => false,
            'message' => 'Unable to prepare database statement.'
        ]);
        exit;
    }

    $stmt->bind_param('sss', $username, $email, $passwordHash);

    if ($stmt->execute()) {
        echo json_encode([
            'success' => true,
            'message' => 'Sign-up successful! You may now log in.'
        ]);
    } else {
        if ($conn->errno === 1062) {
            echo json_encode([
                'success' => false,
                'message' => 'This email is already registered.'
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Unable to save your account. Please try again.'
            ]);
        }
    }

    $stmt->close();
    $conn->close();
    exit;
}

echo json_encode([
    'success' => false,
    'message' => 'Invalid request method.'
]);
