<?php
    header('Content-Type: application/json');
    require_once __DIR__ . '/../../config/database.php';

    $method = $_SERVER['REQUEST_METHOD'];

    switch ($method) {
        // READ: Fetch all contact inquiries + total count
        case 'GET':
            try {
                $all_contacts = $pdo->query(
                    "SELECT id, full_name, email_address, subject_note, message_note
                    FROM Contacts
                    ORDER BY id DESC"
                );
                $contacts = $all_contacts->fetchAll();

                echo json_encode([
                    'success' => true,
                    'contacts' => $contacts,
                    'metrics' => [
                        'total' => count($contacts),
                    ],
                ]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'error' => 'Failed to load contact inquiries.']);
            }
            break;

        // DELETE: Remove a contact inquiry
        case 'DELETE':
            $id = (int)($_GET['id'] ?? 0);
            if ($id <= 0) {
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'Valid contact ID is required.']);
                exit;
            }

            try {
                $stmt = $pdo->prepare("DELETE FROM Contacts WHERE id = :id");
                $stmt->execute([':id' => $id]);
                echo json_encode(['success' => true]);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode(['success' => false, 'error' => 'Could not delete the message.']);
            }
            break;

        default:
            http_response_code(405);
            echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    }
?>