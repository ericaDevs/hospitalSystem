<?php
    header('Content-Type: application/json');
    require_once __DIR__ . '/../../config/database.php';

    $method = $_SERVER['REQUEST_METHOD'];

    switch ($method) {
        // READ: Fetch all appointments + metric counts
        case 'GET':
            try {
                $stmt = $pdo->query(
                    "SELECT id, patient_name, phone, email_address, services, appointment_date, appointment_time, notes
                    FROM Appointments
                    ORDER BY appointment_date DESC, id DESC"
                );
                $appointments = $stmt->fetchAll();

                $today = date('Y-m-d');
                $todayCount = 0;
                $upcomingCount = 0;

                foreach ($appointments as $row) {
                    if ($row['appointment_date'] === $today) $todayCount++;
                    if ($row['appointment_date'] >= $today) $upcomingCount++;
                }

                echo json_encode([
                    'success' => true,
                    'appointments' => $appointments,
                    'metrics' => [
                        'total' => count($appointments),
                        'today' => $todayCount,
                        'upcoming' => $upcomingCount,
                    ],
                ]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'error' => 'Failed to load appointments.']);
            }
            break;

        // CREATE: Add a new appointment
        case 'POST':
            $patientName = trim($_POST['patient_name'] ?? '');
            $phone       = trim($_POST['phone'] ?? '');
            $email       = trim($_POST['email'] ?? '');
            $service     = trim($_POST['service'] ?? '');
            $date        = trim($_POST['date'] ?? '');
            $time        = trim($_POST['time'] ?? '');
            $notes       = trim($_POST['notes'] ?? '');

            if ($patientName === '' || $phone === '' || $email === '' || $service === '' || $date === '' || $time === '') {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'All fields are required!']);
                exit;
            }

            try {
                $stmt = $pdo->prepare(
                    "INSERT INTO Appointments (patient_name, phone, email_address, services, appointment_date, appointment_time, notes)
                    VALUES (:patient_name, :phone, :email_address, :services, :appointment_date, :appointment_time, :notes)"
                );
                $stmt->execute([
                    ':patient_name'     => $patientName,
                    ':phone'            => $phone,
                    ':email_address'    => $email,
                    ':services'         => $service,
                    ':appointment_date' => $date,
                    ':appointment_time' => $time,
                    ':notes'            => $notes,
                ]);
                echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'error' => 'Could not save the appointment.']);
            }
            break;

        // UPDATE: Edit an existing appointment
        case 'PUT':
            $data        = json_decode(file_get_contents('php://input'), true) ?? [];
            $id          = (int)($data['id'] ?? 0);
            $patientName = trim($data['patient_name'] ?? '');
            $phone       = trim($data['phone'] ?? '');
            $email       = trim($data['email'] ?? '');
            $service     = trim($data['service'] ?? '');
            $date        = trim($data['date'] ?? '');
            $time        = trim($data['time'] ?? '');
            $notes       = trim($data['notes'] ?? '');

            if ($id <= 0 || $patientName === '' || $phone === '' || $email === '' || $service === '' || $date === '' || $time === '') {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'Valid ID and all required fields are needed.']);
                exit;
            }

            try {
                $stmt = $pdo->prepare(
                    "UPDATE Appointments
                    SET patient_name = :patient_name, phone = :phone, email_address = :email_address,
                        services = :services, appointment_date = :appointment_date, appointment_time = :appointment_time, notes = :notes
                    WHERE id = :id"
                );
                $stmt->execute([
                    ':id'               => $id,
                    ':patient_name'     => $patientName,
                    ':phone'            => $phone,
                    ':email_address'    => $email,
                    ':services'         => $service,
                    ':appointment_date' => $date,
                    ':appointment_time' => $time,
                    ':notes'            => $notes,
                ]);
                echo json_encode(['success' => true]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'error' => 'Could not update the appointment.']);
            }
            break;

        // DELETE: Remove an appointment
        case 'DELETE':
            $id = (int)($_GET['id'] ?? 0);
            if ($id <= 0) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'Valid appointment ID is required.']);
                exit;
            }

            try {
                $stmt = $pdo->prepare("DELETE FROM Appointments WHERE id = :id");
                $stmt->execute([':id' => $id]);
                echo json_encode(['success' => true]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'error' => 'Could not delete the appointment.']);
            }
            break;

        default:
            http_response_code(405);
            echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    }

?>