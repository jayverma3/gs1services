<?php
$servername = "cloudpgt.synology.me";
$port = 3307;
$username = "hostingeruser";
$password = "PGTAdmin@123";
$dbname = "g1servicedb";

echo "Testing connection...<br>";

$conn = new mysqli($servername, $username, $password, $dbname, $port);
if ($conn->connect_error) {
    die("❌ Connection failed: " . $conn->connect_error);
}
echo "✅ Connected successfully!";
$conn->close();
