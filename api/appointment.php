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
    $service = trim($_POST['service'] ?? '');
    $date = trim($_POST['date'] ?? '');
    $time = trim($_POST['time'] ?? '');
    $notes = trim($_POST['notes'] ?? '');

    if ($patientName === '' || $phone === '' || $email === '' || $service === '' || $date === '' || $time === '') {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'All fields are required!']);
        exit;
    }	


    try {
        $save_data = $pdo->prepare(
            "INSERT INTO Appointments (patient_name, phone, email_address, services, appointment_date, appointment_time, notes)
            VALUES (:patient_name, :phone, :email_address, :services, :appointment_date, :appointment_time, :notes)"
        );

        $save_data->execute([
            ':patient_name' => $patientName,
            ':phone' => $phone,
            ':email_address' => $email,
            ':services' => $service,
            ':appointment_date' => $date,
            ':appointment_time' => $time,
            ':notes' => $notes,
        ]);
    } catch (PDOException $e) {
        error_log('Appointment save failed: ' . $e->getMessage());
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Could not save the appointment. Please check the details and try again.']);
        exit;
    }

    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
?>