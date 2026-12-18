<?php
    header('Content-Type: application/json');
    require_once __DIR__ . '/../config/database.php';

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'method not allowed']);
        exit;
    }

    $patientName = trim($_POST['patient_name'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $service = trim($_POST['service' ?? '']);
    $date = trim($_POST['date' ?? '']);
    $time = trim($_POST['time' ?? '']);
    $notes = trim($_POST['notes' ?? '']);

    if ($patientName === '' || $phone === '' || $email === '' || $service === '' || $date === '' || $time === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'All fields are required!']);
        exit;
    }	


    $save_data = $pdo -> prepare(
    "INSERT INTO Appointment (patient_name, phone, email_address, services, appointment_date, appointment_time, notes)
        VALUES (:patientName, :phone, :email, :service, :date, :time, :notes )"
    );

    $save_data -> execute([
    ':patient_name'     => $patientName,
    ':phone' => $email,
    ':services'  => $service,
    ':appointment_date'  => $date,
    ':appointment_time' => $time,
    ':notes' => $notes
    ]);

    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
?>