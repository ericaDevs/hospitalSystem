<?php
    header('Content-Type: application/json');
    require_once __DIR__ . '/../../config/database.php';

    try {
        // 1. Summary counts for metric cards
        $patientsCount     = (int)$pdo->query("SELECT COUNT(*) FROM Patients")->fetchColumn();
        $appointmentsCount = (int)$pdo->query("SELECT COUNT(*) FROM Appointments")->fetchColumn();
        $contactsCount     = (int)$pdo->query("SELECT COUNT(*) FROM Contacts")->fetchColumn();

        $today = date('Y-m-d');
        $todayStmt = $pdo->prepare("SELECT COUNT(*) FROM Appointments WHERE appointment_date = :today");
        $todayStmt->execute([':today' => $today]);
        $todayAppointments = (int)$todayStmt->fetchColumn();

        // 2. Latest 5 rows from each table
        $latestPatients = $pdo->query(
            "SELECT id, full_name, department, assigned_doctor, patient_status
            FROM Patients
            ORDER BY id DESC
            LIMIT 5"
        )->fetchAll();

        $latestAppointments = $pdo->query(
            "SELECT id, patient_name, phone, services, appointment_date, appointment_time
            FROM Appointments
            ORDER BY appointment_date DESC, id DESC
            LIMIT 5"
        )->fetchAll();

        $latestContacts = $pdo->query(
            "SELECT id, full_name, email_address, subject_note
            FROM Contacts
            ORDER BY id DESC
            LIMIT 5"
        )->fetchAll();

        echo json_encode([
            'success' => true,
            'metrics' => [
                'patients' => $patientsCount,
                'appointments' => $appointmentsCount,
                'today_appointments' => $todayAppointments,
                'contacts' => $contactsCount,
            ],
            'latest_patients' => $latestPatients,
            'latest_appointments' => $latestAppointments,
            'latest_contacts' => $latestContacts,
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'Failed to load overview data.']);
    }
?>