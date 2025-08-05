<?php
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/error_log.txt');

header('Content-Type: application/json');
file_put_contents(__DIR__ . '/php_debug_log.txt', "=== Script Started: " . date('Y-m-d H:i:s') . " ===\n", FILE_APPEND);
file_put_contents(__DIR__ . '/post_debug.txt', print_r($_POST, true), FILE_APPEND);

// === DB Config ===
$servername = "localhost";
$username = "u517155263_zigi_g1";
$password = "JayVerma@2001145";
$dbname = "u517155263_g1sevicedb";

// === DB Connection ===
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    error_log("Connection failed: " . $conn->connect_error);
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}

// === Create Table ===
$tableSql = "CREATE TABLE IF NOT EXISTS property_inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(150) NOT NULL,
    phoneNumber VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    service VARCHAR(100) NOT NULL,
    propertyAddress TEXT,
    propertyType VARCHAR(50) NOT NULL,
    startDate DATE,
    budget VARCHAR(100),
    projectDescription TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";
if ($conn->query($tableSql) === FALSE) {
    error_log("Table creation error: " . $conn->error);
    http_response_code(500);
    echo json_encode(["error" => "Error creating table"]);
    exit;
}

// === Sanitize Inputs ===
$fullName           = $conn->real_escape_string($_POST['fullName'] ?? '');
$phoneNumber        = $conn->real_escape_string($_POST['phoneNumber'] ?? '');
$email              = $conn->real_escape_string($_POST['email'] ?? '');
$service            = $conn->real_escape_string($_POST['service'] ?? '');
$propertyAddress    = $conn->real_escape_string($_POST['propertyAddress'] ?? '');
$propertyType       = $conn->real_escape_string($_POST['propertyType'] ?? 'Residential');
$startDate          = $conn->real_escape_string($_POST['startDate'] ?? NULL);
$budget             = $conn->real_escape_string($_POST['budget'] ?? '');
$projectDescription = $conn->real_escape_string($_POST['projectDescription'] ?? '');

// === Required Field Validation ===
if (empty($fullName) || empty($phoneNumber) || empty($email) || empty($service) || empty($projectDescription)) {
    http_response_code(400);
    echo json_encode(["error" => "Missing required fields"]);
    exit;
}

// === Insert Query ===
$insertSql = "INSERT INTO property_inquiries 
(fullName, phoneNumber, email, service, propertyAddress, propertyType, startDate, budget, projectDescription) 
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($insertSql);
if (!$stmt) {
    error_log("Prepare failed: " . $conn->error);
    http_response_code(500);
    echo json_encode(["error" => "Prepare failed"]);
    exit;
}

$stmt->bind_param(
    "sssssssss",
    $fullName,
    $phoneNumber,
    $email,
    $service,
    $propertyAddress,
    $propertyType,
    $startDate,
    $budget,
    $projectDescription
);

if ($stmt->execute()) {
    echo json_encode(["success" => "Form submitted successfully"]);
    file_put_contents(__DIR__ . '/php_debug_log.txt', "SQL insert successful\n", FILE_APPEND);

    // === Save JSON backup ===
    $fileData = [
        "fullName" => $fullName,
        "phoneNumber" => $phoneNumber,
        "email" => $email,
        "service" => $service,
        "propertyAddress" => $propertyAddress,
        "propertyType" => $propertyType,
        "startDate" => $startDate,
        "budget" => $budget,
        "projectDescription" => $projectDescription,
        "submitted_at" => date("Y-m-d H:i:s")
    ];

    $jsonFile = tempnam(sys_get_temp_dir(), 'form_') . '.json';
    file_put_contents($jsonFile, json_encode($fileData, JSON_PRETTY_PRINT));
    $uploadName = 'property_inquiry_' . time() . '.json';

    // === WebDAV Upload ===
    $webdavUrl = 'https://cloudpgt.synology.me:5006/formdata/' . $uploadName;
    $webdavUser = 'PGTAdmin';
    $webdavPass = 'Jash@2410';

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $webdavUrl);
    curl_setopt($ch, CURLOPT_USERPWD, "$webdavUser:$webdavPass");
    curl_setopt($ch, CURLOPT_PUT, true);
    $fp = fopen($jsonFile, 'r');
    curl_setopt($ch, CURLOPT_INFILE, $fp);
    curl_setopt($ch, CURLOPT_INFILESIZE, filesize($jsonFile));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

    $verboseLog = fopen(__DIR__ . '/curl_verbose.txt', 'w+');
    curl_setopt($ch, CURLOPT_VERBOSE, true);
    curl_setopt($ch, CURLOPT_STDERR, $verboseLog);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $errorMsg = curl_error($ch);

    file_put_contents(__DIR__ . '/php_debug_log.txt',
        "WebDAV Upload:\nURL: $webdavUrl\nFilename: $uploadName\nHTTP Code: $httpCode\ncURL Error: $errorMsg\nResponse: $response\n\n",
        FILE_APPEND
    );

    curl_close($ch);
    fclose($fp);
    fclose($verboseLog);
    unlink($jsonFile);
} else {
    error_log("Execute failed: " . $stmt->error);
    file_put_contents(__DIR__ . '/php_debug_log.txt', "SQL insert failed\n", FILE_APPEND);
    http_response_code(500);
    echo json_encode(["error" => "Execute failed"]);
}

$stmt->close();
$conn->close();
?>
