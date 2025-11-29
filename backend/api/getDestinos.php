<?php
header("Content-Type: application/json");
require_once("../config/db.php");

try {
    $query = $conn->prepare("SELECT id_destino, nombre FROM Destinos WHERE estado = 1 ORDER BY nombre ASC");
    $query->execute();

    $destinos = $query->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "status" => "success",
        "data" => $destinos
    ]);

} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
?>
