<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
require_once '../config/db.php';

// Obtener datos del POST
$data = json_decode(file_get_contents('php://input'), true);
$horario_id = $data['horario_id'] ?? null;
$asiento_numero = $data['asiento_numero'] ?? null;
$fecha_viaje = $data['fecha_viaje'] ?? null;
$session_id = $data['session_id'] ?? null;

if (!$horario_id || !$asiento_numero || !$fecha_viaje || !$session_id) {
    echo json_encode([
        'success' => false,
        'message' => 'Faltan parámetros requeridos'
    ]);
    exit;
}

// Eliminar solo si es del mismo usuario
$sql = "DELETE FROM Selecciones_Temporales 
        WHERE horario_id = ? AND asiento_numero = ? AND fecha_viaje = ? AND session_id = ?";
$params = [$horario_id, $asiento_numero, $fecha_viaje, $session_id];
$result = sqlsrv_query($conn, $sql, $params);

if ($result) {
    echo json_encode([
        'success' => true,
        'message' => 'Asiento liberado'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Error al liberar asiento'
    ]);
}

sqlsrv_close($conn);
?>
