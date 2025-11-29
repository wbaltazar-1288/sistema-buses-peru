<?php
header("Content-Type: application/json");
require_once("../config/db.php");

$input = json_decode(file_get_contents("php://input"), true);
$ruta_id = $input['ruta_id'] ?? null;
$fecha = $input['fechaSalida'] ?? null;

if (!$ruta_id || !$fecha) {
    echo json_encode(["status" => "error", "message" => "Datos incompletos"]);
    exit;
}

try {
    // Obtener horarios de la ruta
    $sqlHorarios = "
        SELECT h.horario_id, h.bus_id, b.categoria,
               (b.asientos_primer_piso + ISNULL(b.asientos_segundo_piso,0)) AS total_asientos
        FROM Horarios h
        INNER JOIN Buses b ON b.bus_id = h.bus_id
        WHERE h.ruta_id = ? AND h.activo = 1
    ";

    $stmt = $conn->prepare($sqlHorarios);
    $stmt->execute([$ruta_id]);
    $horarios = $stmt->fetchAll(PDO::FETCH_ASSOC);

    if (!$horarios) {
        echo json_encode(["status" => "error", "message" => "No hay horarios disponibles"]);
        exit;
    }

    foreach ($horarios as $h) {
        $bus_id = $h["bus_id"];

        // Tickets vendidos para ese bus en esa fecha
        $sqlTickets = "SELECT COUNT(*) AS vendidos
                       FROM Tickets
                       WHERE ruta_id = ? AND bus_id = ? AND fecha_salida = ?";

        $stmt2 = $conn->prepare($sqlTickets);
        $stmt2->execute([$ruta_id, $bus_id, $fecha]);
        $vendidos = $stmt2->fetch(PDO::FETCH_ASSOC)["vendidos"];

        if ($vendidos < $h["total_asientos"]) {
            echo json_encode([
                "status" => "success",
                "horario_id" => $h["horario_id"],
                "bus_id" => $bus_id,
                "categoria" => $h["categoria"],
                "asientos_disponibles" => $h["total_asientos"] - $vendidos
            ]);
            exit;
        }
    }

    echo json_encode(["status" => "error", "message" => "No quedan asientos disponibles"]);

} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => "Error del servidor"]);
}
