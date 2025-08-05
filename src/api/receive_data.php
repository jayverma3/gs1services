<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Content-Type: application/json');

// Database config
$servername = "localhost:3307";
$username = "hostingeruser";
$password = "PGTAdmin@123";
$dbname = "g1servicedb";

// Connect to DB
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed: " . $conn->connect_error]);
    exit;
}

// Get raw JSON input
$input = json_decode(file_get_contents("php://input"), true);

// Validate required fields
$required = ['fullName', 'phoneNumber', 'email', 'service', 'projectDescription'];
foreach ($required as $field) {
    if (empty($input[$field])) {
        http_response_code(400);
        echo json_encode(["error" => "Missing field: $field"]);
        exit;
    }
}

// Sanitize and insert
$stmt = $conn->prepare("INSERT INTO property_inquiries 
(fullName, phoneNumber, email, service, propertyAddress, propertyType, startDate, budget, projectDescription) 
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");

$stmt->bind_param(
    "sssssssss",
    $input['fullName'],
    $input['phoneNumber'],
    $input['email'],
    $input['service'],
    $input['propertyAddress'] ?? '',
    $input['propertyType'] ?? 'Residential',
    $input['startDate'] ?? NULL,
    $input['budget'] ?? '',
    $input['projectDescription']
);

if ($stmt->execute()) {
    echo json_encode(["success" => "Data inserted"]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Insert failed: " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>
