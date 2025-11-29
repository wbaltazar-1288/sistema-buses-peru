<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/db.php';

// Obtener parámetros
$horario_id = isset($_GET['horario_id']) ? intval($_GET['horario_id']) : null;
$fecha = isset($_GET['fecha']) ? $_GET['fecha'] : null;

if (!$horario_id || !$fecha) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Parámetros faltantes: horario_id y fecha son requeridos'
    ]);
    exit;
}

try {
    // Obtener información del bus para este horario
    $sqlBus = "SELECT b.bus_id, b.placa, b.categoria, b.pisos, b.modelo,
                      b.asientos_primer_piso, b.angulo_reclinacion_primer_piso,
                      b.asientos_segundo_piso, b.angulo_reclinacion_segundo_piso,
                      (b.asientos_primer_piso + ISNULL(b.asientos_segundo_piso, 0)) as capacidad_total
               FROM Horarios h
               INNER JOIN Buses b ON h.bus_id = b.bus_id
               WHERE h.horario_id = ?";
    
    $stmt = $conn->prepare($sqlBus);
    $stmt->execute([$horario_id]);
    $bus = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$bus) {
        http_response_code(404);
        echo json_encode([
            'status' => 'error',
            'message' => 'Bus no encontrado para este horario'
        ]);
        exit;
    }
    
    // Primero obtener ruta_id y hora_salida del horario seleccionado
    $sqlHorario = "SELECT ruta_id, hora_salida FROM Horarios WHERE horario_id = ?";
    $stmtH = $conn->prepare($sqlHorario);
    $stmtH->execute([$horario_id]);
    $horario = $stmtH->fetch(PDO::FETCH_ASSOC);
    
    // Obtener asientos ocupados para este bus, ruta, fecha y hora
    $sqlOcupados = "SELECT asiento 
                    FROM Tickets 
                    WHERE bus_id = ? 
                    AND ruta_id = ?
                    AND fecha_salida = ? 
                    AND hora_salida = ?
                    AND estado IN ('confirmado', 'pendiente')";
    
    $stmt2 = $conn->prepare($sqlOcupados);
    $stmt2->execute([$bus['bus_id'], $horario['ruta_id'], $fecha, $horario['hora_salida']]);
    $asientosOcupados = $stmt2->fetchAll(PDO::FETCH_COLUMN);
    
    // Obtener session_id del usuario actual (si viene en parámetro GET)
    $session_id = isset($_GET['session_id']) ? $_GET['session_id'] : null;

    // Obtener asientos bloqueados temporalmente POR OTROS USUARIOS
    $asientosBloqueados = [];
    $misSelecciones = [];
    
    if ($session_id) {
        // Asientos bloqueados por OTROS usuarios
        $sqlBloqueados = "SELECT asiento_numero 
                          FROM Selecciones_Temporales 
                          WHERE horario_id = ? 
                          AND fecha_viaje = ?
                          AND expira_en > GETDATE()
                          AND session_id != ?";
        $stmt3 = $conn->prepare($sqlBloqueados);
        $stmt3->execute([$horario_id, $fecha, $session_id]);
        $asientosBloqueados = $stmt3->fetchAll(PDO::FETCH_COLUMN);
        
        // MIS selecciones temporales (para restaurar automáticamente)
        $sqlMis = "SELECT asiento_numero 
                   FROM Selecciones_Temporales 
                   WHERE horario_id = ? 
                   AND fecha_viaje = ?
                   AND expira_en > GETDATE()
                   AND session_id = ?";
        $stmt4 = $conn->prepare($sqlMis);
        $stmt4->execute([$horario_id, $fecha, $session_id]);
        $misSelecciones = $stmt4->fetchAll(PDO::FETCH_COLUMN);
    } else {
        // Si no hay session_id, mostrar TODOS los temporales como bloqueados
        $sqlBloqueados = "SELECT asiento_numero 
                          FROM Selecciones_Temporales 
                          WHERE horario_id = ? 
                          AND fecha_viaje = ?
                          AND expira_en > GETDATE()";
        $stmt3 = $conn->prepare($sqlBloqueados);
        $stmt3->execute([$horario_id, $fecha]);
        $asientosBloqueados = $stmt3->fetchAll(PDO::FETCH_COLUMN);
    }
    
    // Unir ocupados y bloqueados en un solo array para el frontend
    $asientosNoDisponibles = array_merge($asientosOcupados, $asientosBloqueados);
    
    echo json_encode([
        'status' => 'success',
        'data' => [
            'bus' => $bus,
            'asientos_ocupados' => array_values(array_unique($asientosNoDisponibles)), // Unificados (rojo)
            'mis_selecciones' => $misSelecciones // Para restaurar automáticamente (azul)
        ]
    ]);
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Error en la base de datos: ' . $e->getMessage()
    ]);
}
