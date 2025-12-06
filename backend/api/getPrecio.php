<?php
header('Content-Type: application/json');
require_once '../config/db.php';

// Log de debug
error_log("=== getPrecio.php ===");
error_log("GET params: " . print_r($_GET, true));

try {
    // Obtener parámetros
    $ruta_id = isset($_GET['ruta_id']) ? intval($_GET['ruta_id']) : 0;
    $categoria = isset($_GET['categoria']) ? trim($_GET['categoria']) : '';
    $angulo = isset($_GET['angulo']) ? intval($_GET['angulo']) : 0;

    error_log("Parsed - ruta_id: $ruta_id, categoria: '$categoria', angulo: $angulo");

    if ($ruta_id === 0 || empty($categoria) || $angulo === 0) {
        error_log("ERROR: Parámetros inválidos");
        echo json_encode([
            'success' => false,
            'message' => 'Parámetros inválidos',
            'debug' => [
                'ruta_id' => $ruta_id,
                'categoria' => $categoria,
                'angulo' => $angulo
            ]
        ]);
        exit;
    }

    // Consultar el precio (usando COLLATE para ignorar acentos)
    $sql = "SELECT precio 
            FROM Precios 
            WHERE ruta_id = ? 
            AND categoria COLLATE Latin1_General_CI_AI = ? COLLATE Latin1_General_CI_AI
            AND angulo_reclinacion = ?
            AND activo = 1";

    $stmt = $conn->prepare($sql);
    $stmt->execute([$ruta_id, $categoria, $angulo]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($row) {
        error_log("SUCCESS: Precio encontrado: " . $row['precio']);
        echo json_encode([
            'success' => true,
            'precio' => floatval($row['precio']),
            'debug' => [
                'ruta_id' => $ruta_id,
                'categoria' => $categoria
            ]
        ]);
    } else {
        error_log("ERROR: Precio NO encontrado");
        echo json_encode([
            'success' => false,
            'message' => 'Precio no encontrado para esta ruta y categoría',
            'precio' => 0,
            'debug' => [
                'ruta_id' => $ruta_id,
                'categoria' => $categoria,
                'sql' => $sql
            ]
        ]);
    }
    
} catch (PDOException $e) {
    error_log("EXCEPTION: " . $e->getMessage());
    echo json_encode([
        'success' => false,
        'message' => 'Error en el servidor: ' . $e->getMessage(),
        'precio' => 0,
        'debug' => [
            'error' => $e->getMessage()
        ]
    ]);
}
?>
