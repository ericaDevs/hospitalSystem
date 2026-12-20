<?php
header('Content-Type: application/json');
require_once __DIR__ . '/../../config/database.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    // READ: Fetch all patients + metric counts
    case 'GET':
        try {
            $stmt = $pdo->query(
                "SELECT id, full_name, department, assigned_doctor, patient_status
                 FROM Patients
                 ORDER BY id DESC"
            );
            $patients = $stmt->fetchAll();

            $inpatient = 0;
            $outpatient = 0;
            $emergency = 0;

            foreach ($patients as &$row) {
                $status = strtolower(trim($row['patient_status'] ?? ''));
                if ($status === 'impatient') {
                    $row['patient_status'] = 'inpatient';
                    $status = 'inpatient';
                }

                if ($status === 'inpatient') $inpatient++;
                elseif ($status === 'outpatient') $outpatient++;
                elseif ($status === 'emergency') $emergency++;
            }
            unset($row);

            echo json_encode([
                'success' => true,
                'patients' => $patients,
                'metrics' => [
                    'inpatient' => $inpatient,
                    'outpatient' => $outpatient,
                    'emergency' => $emergency,
                ],
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'error' => 'Failed to load patients.']);
        }
        break;

    // CREATE: Add a new Patient
    case 'POST':
        $id             = trim($_POST['id'] ?? '');
        $fullName       = trim($_POST['full_name'] ?? '');
        $department     = trim($_POST['department'] ?? '');
        $assignedDoctor = trim($_POST['assigned_doctor'] ?? '');
        $patientStatus  = trim($_POST['patient_status'] ?? '');

        if ($id === '' || $fullName === '' || $department === '' || $assignedDoctor === '' || $patientStatus === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'All fields are required!']);
            exit;
        }

        try {
            $stmt = $pdo->prepare(
                "INSERT INTO Patients (id, full_name, department, assigned_doctor, patient_status)
                 VALUES (:id, :full_name, :department, :assigned_doctor, :patient_status)"
            );
            $stmt->execute([
                ':id'              => $id,
                ':full_name'       => $fullName,
                ':department'      => $department,
                ':assigned_doctor' => $assignedDoctor,
                ':patient_status'  => $patientStatus,
            ]);
            echo json_encode(['success' => true, 'id' => $id]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'error' => 'Could not save the patient details.']);
        }
        break;

    // UPDATE: Edit an existing Patient
    case 'PUT':
        $data           = json_decode(file_get_contents('php://input'), true) ?? [];
        $id             = trim($data['id'] ?? '');
        $fullName       = trim($data['full_name'] ?? '');
        $department     = trim($data['department'] ?? '');
        $assignedDoctor = trim($data['assigned_doctor'] ?? '');
        $patientStatus  = trim($data['patient_status'] ?? '');

        if ($id === '' || $fullName === '' || $department === '' || $assignedDoctor === '' || $patientStatus === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Valid ID and all fields are required.']);
            exit;
        }

        try {
            $stmt = $pdo->prepare(
                "UPDATE Patients
                 SET full_name = :full_name,
                     department = :department,
                     assigned_doctor = :assigned_doctor,
                     patient_status = :patient_status
                 WHERE id = :id"
            );
            $stmt->execute([
                ':id'              => $id,
                ':full_name'       => $fullName,
                ':department'      => $department,
                ':assigned_doctor' => $assignedDoctor,
                ':patient_status'  => $patientStatus,
            ]);
            echo json_encode(['success' => true]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'error' => 'Could not update the patient.']);
        }
        break;

    // DELETE: Remove a Patient
    case 'DELETE':
        $id = trim($_GET['id'] ?? '');
        if ($id === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Valid patient ID is required.']);
            exit;
        }

        try {
            $stmt = $pdo->prepare("DELETE FROM Patients WHERE id = :id");
            $stmt->execute([':id' => $id]);
            echo json_encode(['success' => true]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(['success' => false, 'error' => 'Could not delete the patient.']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'Method not allowed']);
}
