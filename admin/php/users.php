<?php
session_start();
header('Content-Type: application/json');
require_once __DIR__ . '/../../config/database.php';

if (($_SESSION['role'] ?? '') !== 'admin' || empty($_SESSION['user_id'])) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Administrator access is required.']);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

function validDateOfBirth($value)
{
    $date = DateTime::createFromFormat('!Y-m-d', $value);
    return $date && $date->format('Y-m-d') === $value;
}

function requestText($value)
{
    return is_string($value) || is_numeric($value) ? trim((string)$value) : '';
}

function requestPassword($value)
{
    return is_string($value) ? $value : '';
}

function fieldLengthWithin($value, $limit)
{
    return function_exists('mb_strlen')
        ? mb_strlen($value, 'UTF-8') <= $limit
        : strlen($value) <= $limit;
}

function respondWithDatabaseError(PDOException $error, $genericMessage)
{
    if ($error->getCode() === '23000') {
        http_response_code(409);
        echo json_encode(['success' => false, 'error' => 'An account with that email address already exists.']);
        return;
    }

    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $genericMessage]);
}

switch ($method) {
    case 'GET':
        try {
            $stmt = $pdo->query(
                "SELECT id, full_name, email_address, gender, phone, date_of_birth
                 FROM Users
                 WHERE role = 'patient'
                 ORDER BY id DESC"
            );
            $users = $stmt->fetchAll();

            echo json_encode([
                'success' => true,
                'users' => $users,
                'metrics' => ['total' => count($users)],
            ]);
        } catch (PDOException $e) {
            respondWithDatabaseError($e, 'Failed to load users.');
        }
        break;

    case 'POST':
        $fullName = requestText($_POST['full_name'] ?? '');
        $email = requestText($_POST['email_address'] ?? '');
        $phone = requestText($_POST['phone'] ?? '');
        $dateOfBirth = requestText($_POST['date_of_birth'] ?? '');
        $gender = requestText($_POST['gender'] ?? '');
        $password = requestPassword($_POST['password'] ?? '');
        $confirmPassword = requestPassword($_POST['confirm_password'] ?? '');

        if ($fullName === '' || $email === '' || $phone === '' || $dateOfBirth === '' ||
            $gender === '' || $password === '' || $confirmPassword === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'All fields are required.']);
            exit;
        }
        if (!fieldLengthWithin($fullName, 120) || !fieldLengthWithin($email, 150) ||
            !fieldLengthWithin($phone, 32) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Check the name, email, and phone lengths and enter a valid email address.']);
            exit;
        }
        if (!validDateOfBirth($dateOfBirth) ||
            !in_array($gender, ['female', 'male', 'prefer-not-to-say'], true)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Enter a valid date of birth and gender.']);
            exit;
        }
        if ($password !== $confirmPassword) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Passwords do not match.']);
            exit;
        }

        try {
            $stmt = $pdo->prepare(
                "INSERT INTO Users (full_name, email_address, gender, phone, hash_password, date_of_birth, role)
                 VALUES (:full_name, :email_address, :gender, :phone, :hash_password, :date_of_birth, 'patient')"
            );
            $stmt->execute([
                ':full_name' => $fullName,
                ':email_address' => $email,
                ':gender' => $gender,
                ':phone' => $phone,
                ':hash_password' => password_hash($password, PASSWORD_DEFAULT),
                ':date_of_birth' => $dateOfBirth,
            ]);
            echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
        } catch (PDOException $e) {
            respondWithDatabaseError($e, 'Could not create the user.');
        }
        break;

    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        if (!is_array($data)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Invalid request data.']);
            exit;
        }

        $id = filter_var($data['id'] ?? null, FILTER_VALIDATE_INT);
        $fullName = requestText($data['full_name'] ?? '');
        $email = requestText($data['email_address'] ?? '');
        $phone = requestText($data['phone'] ?? '');
        $dateOfBirth = requestText($data['date_of_birth'] ?? '');
        $gender = requestText($data['gender'] ?? '');
        $password = requestPassword($data['password'] ?? '');
        $confirmPassword = requestPassword($data['confirm_password'] ?? '');

        if (!$id || $fullName === '' || $email === '' || $phone === '' || $dateOfBirth === '' ||
            $gender === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Valid ID and all profile fields are required.']);
            exit;
        }
        if (!fieldLengthWithin($fullName, 120) || !fieldLengthWithin($email, 150) ||
            !fieldLengthWithin($phone, 32) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Check the name, email, and phone lengths and enter a valid email address.']);
            exit;
        }
        if (!validDateOfBirth($dateOfBirth) ||
            !in_array($gender, ['female', 'male', 'prefer-not-to-say'], true)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Enter a valid date of birth and gender.']);
            exit;
        }
        if (($password !== '' || $confirmPassword !== '') && $password !== $confirmPassword) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Passwords do not match.']);
            exit;
        }

        try {
            $sql = "UPDATE Users
                    SET full_name = :full_name, email_address = :email_address, gender = :gender,
                        phone = :phone, date_of_birth = :date_of_birth";
            $params = [
                ':id' => $id,
                ':full_name' => $fullName,
                ':email_address' => $email,
                ':gender' => $gender,
                ':phone' => $phone,
                ':date_of_birth' => $dateOfBirth,
            ];
            if ($password !== '') {
                $sql .= ", hash_password = :hash_password";
                $params[':hash_password'] = password_hash($password, PASSWORD_DEFAULT);
            }
            $sql .= " WHERE id = :id AND role = 'patient'";

            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            if ($stmt->rowCount() === 0) {
                $exists = $pdo->prepare("SELECT id FROM Users WHERE id = :id AND role = 'patient'");
                $exists->execute([':id' => $id]);
                if (!$exists->fetch()) {
                    http_response_code(404);
                    echo json_encode(['success' => false, 'error' => 'User not found.']);
                    exit;
                }
            }
            echo json_encode(['success' => true]);
        } catch (PDOException $e) {
            respondWithDatabaseError($e, 'Could not update the user.');
        }
        break;

    case 'DELETE':
        $id = filter_var(requestText($_GET['id'] ?? null), FILTER_VALIDATE_INT);
        if (!$id || $id <= 0) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'A valid user ID is required.']);
            exit;
        }

        try {
            $stmt = $pdo->prepare("DELETE FROM Users WHERE id = :id AND role = 'patient'");
            $stmt->execute([':id' => $id]);
            if ($stmt->rowCount() === 0) {
                http_response_code(404);
                echo json_encode(['success' => false, 'error' => 'User not found.']);
                exit;
            }
            echo json_encode(['success' => true]);
        } catch (PDOException $e) {
            respondWithDatabaseError($e, 'Could not delete the user.');
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'Method not allowed.']);
}
