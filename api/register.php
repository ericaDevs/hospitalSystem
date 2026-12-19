<?php
    header('Content-Type: application/json');
    require_once __DIR__ . '/../config/database.php';

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'method not allowed']);
        exit;
    }

    $fullname = trim($_POST['full_name'] ?? '');
    $email = trim($_POST['email_address'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $dob = trim($_POST['date_of_birth'] ?? '');
    $gender = trim($_POST['gender'] ?? '');
    $password = trim($_POST['password'] ?? '');
    $confirmPassword = trim($_POST['confirm_password'] ?? '');

    if ($fullname === '' || $email === '' || $phone === '' || $dob === '' || $gender === '' || $password === '' || $confirmPassword === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'All fields are required!']);
        exit;
    }	

    if ($password !== $confirmPassword) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Password do not match.']);
        exit;
    }

    try {
        $save_data = $pdo->prepare(
            "INSERT INTO Users (full_name, email_address, gender, phone, hash_password, date_of_birth)
            VALUES (:full_name, :email_address, :gender, :phone, :hash_password, :date_of_birth)"
        );

        $save_data->execute([
            ':full_name' => $full_name,
            ':email_address' => $email_address,
            ':phone' => $phone,
            ':date_of_birth' => $date_of_birth,
            ':gender' => $gender,
            ':hash_password' => $hash_password,
        ]);

        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);

    } 
    
    catch (PDOException $e) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Could not create your account. Please try again later.']);
    }

?>