<?php
// Mostrar todos los errores de PHP
error_reporting(E_ALL);
ini_set("display_errors", 1);
ini_set("display_startup_errors", 1);

header("Content-Type: application/json");

require_once("../config/db.php");

// Capturar los datos enviados
$origen = $_POST['origen'] ?? null;
$destino = $_POST['destino'] ?? null;
$fecha = $_POST['fecha'] ?? null;

// DEBUG: mostrar lo que llega
error_log("DEBUG validarRuta.php - Origen: $origen, Destino: $destino, Fecha: $fecha");

// Validar datos obligatorios
if (!$origen || !$destino || !$fecha) {
    echo json_encode([
        "status" => "error",
        "message" => "Faltan datos obligatorios.",
        "datos_recibidos" => $_POST
    ]);
    exit;
}

try {
    // 1) Validar existencia de la ruta
    $sql = "SELECT ruta_id FROM Rutas WHERE origen_id = ? AND destino_id = ? AND activo = 1";
    $stmt = $conn->prepare($sql);
    $stmt->execute([$origen, $destino]);
    $ruta = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$ruta) {
        echo json_encode([
            "status" => "ruta_no_existe",
            "message" => "La ruta seleccionada no existe en el sistema.",
            "datos_recibidos" => $_POST
        ]);
        exit;
    }

    $ruta_id = $ruta['ruta_id'];

    // 2) Verificar tickets vendidos (ahora cuenta estado 'Pagado')
    $sqlTickets = "SELECT COUNT(*) FROM Tickets WHERE ruta_id = ? AND fecha_salida = ? AND estado = 'Pagado'";
    $stmtTickets = $conn->prepare($sqlTickets);
    $stmtTickets->execute([$ruta_id, $fecha]);
    $ticketsVendidos = intval($stmtTickets->fetchColumn());

    // 2.b) Si no hay tickets vendidos para esa ruta y fecha, consideramos disponible
    // y devolvemos success para que el cliente redirija a la página de reservas.
    if ($ticketsVendidos === 0) {
        echo json_encode([
            "status" => "success",
            "message" => "No hay tickets vendidos para esta ruta y fecha. Proceda a reservas.",
            "ruta_id" => $ruta_id,
            "tickets_vendidos" => $ticketsVendidos
        ]);
        exit;
    }

    // 3) Obtener buses asignados
    $sqlHorarios = "SELECT bus_id FROM Horarios WHERE ruta_id = ? AND activo = 1";
    $stmtHorarios = $conn->prepare($sqlHorarios);
    $stmtHorarios->execute([$ruta_id]);
    $horarios = $stmtHorarios->fetchAll(PDO::FETCH_ASSOC);

    if (!$horarios) {
        echo json_encode([
            "status" => "warning",
            "message" => "La ruta existe pero no tiene buses asignados.",
            "ruta_id" => $ruta_id
        ]);
        exit;
    }

    // 4) Calcular capacidad total
    $capacidadTotal = 0;

    foreach ($horarios as $h) {
        $bus_id = $h["bus_id"];

        $sqlBus = "SELECT (asientos_primer_piso + ISNULL(asientos_segundo_piso,0)) AS capacidad
                   FROM Buses
                   WHERE bus_id = ?";
        $stmtBus = $conn->prepare($sqlBus);
        $stmtBus->execute([$bus_id]);
        $bus = $stmtBus->fetch(PDO::FETCH_ASSOC);

        if ($bus) {
            $capacidadTotal += intval($bus["capacidad"]);
        }
    }

    // 5) Validar disponibilidad
    if ($ticketsVendidos < $capacidadTotal) {
        echo json_encode([
            "status" => "success",
            "message" => "Hay disponibilidad para esta ruta y fecha.",
            "ruta_id" => $ruta_id,
            "tickets_vendidos" => $ticketsVendidos,
            "capacidad_total" => $capacidadTotal
        ]);
    } else {
        echo json_encode([
            "status" => "warning",
            "message" => "No hay asientos disponibles para esta ruta en la fecha seleccionada.",
            "ruta_id" => $ruta_id,
            "tickets_vendidos" => $ticketsVendidos,
            "capacidad_total" => $capacidadTotal
        ]);
    }

} catch (PDOException $e) {
    echo json_encode([
        "status" => "error",
        "message" => "Error en la base de datos: " . $e->getMessage(),
        "datos_recibidos" => $_POST
    ]);
}
?>
