<?php
header('Content-Type: text/plain; charset=utf-8');
require_once 'config/db.php';

echo "=== CATEGORÍAS EN BUSES ===\n";
$sql = "SELECT DISTINCT categoria FROM Buses ORDER BY categoria";
$stmt = sqlsrv_query($conn, $sql);
while($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
    echo "'" . $row['categoria'] . "' (length: " . strlen($row['categoria']) . ")\n";
}

echo "\n=== CATEGORÍAS EN PRECIOS ===\n";
$sql = "SELECT DISTINCT categoria FROM Precios ORDER BY categoria";
$stmt = sqlsrv_query($conn, $sql);
while($row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
    echo "'" . $row['categoria'] . "' (length: " . strlen($row['categoria']) . ")\n";
}

echo "\n=== EJEMPLO DE CONSULTA ===\n";
$ruta_id = 1;
$categoria = 'Económico';
echo "Buscando: ruta_id=$ruta_id, categoria='$categoria'\n";

$sql = "SELECT precio FROM Precios WHERE ruta_id = ? AND categoria = ? AND activo = 1";
$stmt = sqlsrv_prepare($conn, $sql, array(&$ruta_id, &$categoria));
if (!$stmt) {
    die("Error: " . print_r(sqlsrv_errors(), true));
}
sqlsrv_execute($stmt);
$row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
if ($row) {
    echo "Precio encontrado: S/ " . $row['precio'] . "\n";
} else {
    echo "NO SE ENCONTRÓ PRECIO\n";
}

echo "\n=== PROBANDO CON CATEGORIA DE BUSES ===\n";
$sql = "SELECT b.categoria, r.ruta_id FROM Buses b 
        INNER JOIN Horarios h ON b.bus_id = h.bus_id
        INNER JOIN Rutas r ON h.ruta_id = r.ruta_id
        WHERE b.bus_id = 1";
$stmt = sqlsrv_query($conn, $sql);
$row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
if ($row) {
    echo "Categoría del bus 1: '" . $row['categoria'] . "'\n";
    echo "Ruta ID: " . $row['ruta_id'] . "\n";
    
    $cat = $row['categoria'];
    $rid = $row['ruta_id'];
    
    $sql2 = "SELECT precio FROM Precios WHERE ruta_id = ? AND categoria = ? AND activo = 1";
    $stmt2 = sqlsrv_prepare($conn, $sql2, array(&$rid, &$cat));
    sqlsrv_execute($stmt2);
    $row2 = sqlsrv_fetch_array($stmt2, SQLSRV_FETCH_ASSOC);
    
    if ($row2) {
        echo "Precio encontrado: S/ " . $row2['precio'] . "\n";
    } else {
        echo "NO SE ENCONTRÓ PRECIO con esta combinación\n";
    }
}
?>
