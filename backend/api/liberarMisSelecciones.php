<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
require_once '../config/db.php';

// Obtener datos del POST
$data = json_decode(file_get_contents('php://input'), true);
$session_id = $data['session_id'] ?? null;
$horario_id = $data['horario_id'] ?? null;
$fecha_viaje = $data['fecha_viaje'] ?? null;

if (!$session_id) {
    echo json_encode([
        'success' => false,
        'message' => 'session_id es requerido'
    ]);
    exit;
}

// Eliminar todas las selecciones de este usuario para este horario/fecha
if ($horario_id && $fecha_viaje) {
    $sql = "DELETE FROM Selecciones_Temporales 
            WHERE session_id = ? AND horario_id = ? AND fecha_viaje = ?";
    $params = [$session_id, $horario_id, $fecha_viaje];
} else {
    // Liberar TODAS las selecciones del usuario
    $sql = "DELETE FROM Selecciones_Temporales WHERE session_id = ?";
    $params = [$session_id];
}

$result = sqlsrv_query($conn, $sql, $params);

if ($result) {
    $rowsAffected = sqlsrv_rows_affected($result);
    echo json_encode([
        'success' => true,
        'message' => "Se liberaron $rowsAffected asientos"
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Error al liberar selecciones'
    ]);
}

sqlsrv_close($conn);
?>
