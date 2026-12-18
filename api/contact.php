<?php
    header('Content-Type: application/json');
    require_once __DIR__ . '/../config/database.php';

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'method not allowed']);
        exit;
    }

    $fullName = trim($_POST['full_name'] ?? '');
    $email = trim($_POST['email_address'] ?? '');
    $subject = trim($_POST['subject'] ?? '');
    $message = trim($_POST['message' ?? '']);

    if ($fullName === '' || $email === '' || $subject === '' || $message === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'All fields are required!']);
        exit;
    }
    

    $save_data = $pdo -> prepare(
        "INSERT INTO Contacts (full_name, email_address, subject_note, message_note)
        VALUES (:full_name, :email_address, :subject_note, :message_note)"
    );

    $save_data -> execute([
        ':full_name'     => $fullName,
        ':email_address' => $email,
        ':subject_note'  => $subject,
        ':message_note'  => $message,
    ]);

    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
?>