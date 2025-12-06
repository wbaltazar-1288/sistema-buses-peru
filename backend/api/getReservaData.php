<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../config/db.php';

// Obtener parámetros
$ruta_id = isset($_GET['ruta']) ? intval($_GET['ruta']) : null;
$fecha = isset($_GET['fecha']) ? $_GET['fecha'] : null;

if (!$ruta_id || !$fecha) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Parámetros faltantes: ruta y fecha son requeridos'
    ]);
    exit;
}

try {
    // Obtener datos de la ruta y nombres de origen/destino
    $sql = "SELECT r.*, o.nombre AS origen_nombre, d.nombre AS destino_nombre
            FROM Rutas r
            INNER JOIN Destinos o ON r.origen_id = o.id_destino
            INNER JOIN Destinos d ON r.destino_id = d.id_destino
            WHERE r.ruta_id = ?";

    $stmt = $conn->prepare($sql);
    $stmt->execute([$ruta_id]);
    $ruta = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$ruta) {
        http_response_code(404);
        echo json_encode([
            'status' => 'error',
            'message' => 'Ruta no encontrada'
        ]);
        exit;
    }

    // Obtener todas las rutas con el mismo origen y destino (diferentes categorías)
    $sqlRutasRelacionadas = "SELECT ruta_id FROM Rutas 
                             WHERE origen_id = ? AND destino_id = ? AND activo = 1";
    $stmtRutas = $conn->prepare($sqlRutasRelacionadas);
    $stmtRutas->execute([$ruta['origen_id'], $ruta['destino_id']]);
    $rutasIds = $stmtRutas->fetchAll(PDO::FETCH_COLUMN);

    if (empty($rutasIds)) {
        $rutasIds = [$ruta_id]; // Fallback a la ruta original
    }

    // Precios activos para todas las rutas relacionadas
    $placeholders = str_repeat('?,', count($rutasIds) - 1) . '?';
    $sqlPrecios = "SELECT precio_id, ruta_id, categoria, precio, angulo_reclinacion 
                   FROM Precios 
                   WHERE ruta_id IN ($placeholders) AND activo = 1
                   ORDER BY CASE categoria 
                       WHEN 'Económico' THEN 1 
                       WHEN 'Comfort' THEN 2 
                       WHEN 'VIP' THEN 3 
                   END";
    $stmt2 = $conn->prepare($sqlPrecios);
    $stmt2->execute($rutasIds);
    $precios = $stmt2->fetchAll(PDO::FETCH_ASSOC);

    // Horarios activos para todas las rutas relacionadas
    $sqlHorarios = "SELECT h.horario_id, h.ruta_id, h.hora_salida, h.hora_llegada, 
                           b.bus_id, b.placa, b.categoria AS bus_categoria,
                           r.categoria_disponible
                    FROM Horarios h
                    INNER JOIN Buses b ON h.bus_id = b.bus_id
                    INNER JOIN Rutas r ON h.ruta_id = r.ruta_id
                    WHERE h.ruta_id IN ($placeholders) AND h.activo = 1
                    ORDER BY b.categoria, h.hora_salida";
    $stmt3 = $conn->prepare($sqlHorarios);
    $stmt3->execute($rutasIds);
    $horarios = $stmt3->fetchAll(PDO::FETCH_ASSOC);

    // Responder con los datos
    echo json_encode([
        'status' => 'success',
        'data' => [
            'ruta' => $ruta,
            'precios' => $precios,
            'horarios' => $horarios,
            'fecha' => $fecha
        ]
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Error al cargar la información: ' . $e->getMessage()
    ]);
}
?>