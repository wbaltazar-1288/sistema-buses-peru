<?php
$server = "localhost";
$database = "BusesDB";
$username = "adminbuses";
$password = "Buses1234!";

try {
    $conn = new PDO("sqlsrv:server=$server;database=$database", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Error de conexión: " . $e->getMessage());
}
?>
