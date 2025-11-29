<?php
require_once "config/db.php";

try {
    // Intentar ejecutar una consulta simple
    $stmt = $conn->query("SELECT 1 AS resultado");
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    echo "<h2 style='color: green;'>✔ Conexión exitosa a la base de datos</h2>";
    echo "<p>Respuesta del servidor SQL: <strong>" . $row['resultado'] . "</strong></p>";
} 
catch (PDOException $e) {
    echo "<h2 style='color: red;'>✘ Error en la conexión</h2>";
    echo "<p>" . $e->getMessage() . "</p>";
}
?>
