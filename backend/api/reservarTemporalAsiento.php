<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
require_once '../config/db.php';

// Limpiar selecciones expiradas primero
$sqlLimpiar = "DELETE FROM Selecciones_Temporales WHERE expira_en < GETDATE()";
sqlsrv_query($conn, $sqlLimpiar);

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

// Verificar si el asiento ya está vendido (Tickets)
$sqlVerificar = "SELECT COUNT(*) as count FROM Tickets 
                 WHERE horario_id = ? AND asiento_numero = ? AND fecha_viaje = ?";
$params = [$horario_id, $asiento_numero, $fecha_viaje];
$stmt = sqlsrv_query($conn, $sqlVerificar, $params);
$row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);

if ($row['count'] > 0) {
    echo json_encode([
        'success' => false,
        'message' => 'Este asiento ya está vendido'
    ]);
    exit;
}

// Verificar si está bloqueado temporalmente por otro usuario
$sqlTemporal = "SELECT session_id FROM Selecciones_Temporales 
                WHERE horario_id = ? AND asiento_numero = ? AND fecha_viaje = ? 
                AND expira_en > GETDATE()";
$stmtTemp = sqlsrv_query($conn, $sqlTemporal, $params);
$tempRow = sqlsrv_fetch_array($stmtTemp, SQLSRV_FETCH_ASSOC);

if ($tempRow && $tempRow['session_id'] !== $session_id) {
    echo json_encode([
        'success' => false,
        'message' => 'Este asiento está siendo seleccionado por otro usuario'
    ]);
    exit;
}

// Si ya está seleccionado por este usuario, renovar tiempo
if ($tempRow && $tempRow['session_id'] === $session_id) {
    $sqlRenovar = "UPDATE Selecciones_Temporales 
                   SET expira_en = DATEADD(MINUTE, 10, GETDATE()),
                       fecha_seleccion = GETDATE()
                   WHERE horario_id = ? AND asiento_numero = ? AND fecha_viaje = ? AND session_id = ?";
    $paramsRenovar = [$horario_id, $asiento_numero, $fecha_viaje, $session_id];
    sqlsrv_query($conn, $sqlRenovar, $paramsRenovar);
    
    echo json_encode([
        'success' => true,
        'message' => 'Tiempo renovado',
        'action' => 'renovado'
    ]);
    exit;
}

// Insertar nueva selección temporal (expira en 10 minutos)
$sqlInsert = "INSERT INTO Selecciones_Temporales (horario_id, asiento_numero, fecha_viaje, session_id, expira_en)
              VALUES (?, ?, ?, ?, DATEADD(MINUTE, 10, GETDATE()))";
$paramsInsert = [$horario_id, $asiento_numero, $fecha_viaje, $session_id];
$result = sqlsrv_query($conn, $sqlInsert, $paramsInsert);

if ($result) {
    echo json_encode([
        'success' => true,
        'message' => 'Asiento reservado temporalmente',
        'expira_en_minutos' => 10
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Error al reservar asiento: ' . print_r(sqlsrv_errors(), true)
    ]);
}

sqlsrv_close($conn);
?>
