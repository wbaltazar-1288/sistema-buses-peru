<?php
require_once __DIR__ . '/backend/config/db.php';

// Obtener parámetros
$ruta_id = isset($_GET['ruta']) ? intval($_GET['ruta']) : null;
$fecha = isset($_GET['fecha']) ? $_GET['fecha'] : null;

if (!$ruta_id || !$fecha) {
    http_response_code(400);
    echo "<p>Parámetros faltantes. <a href=\"frontend/index.html\">Volver</a></p>";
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
        echo "<p>Ruta no encontrada. <a href=\"frontend/index.html\">Volver</a></p>";
        exit;
    }

    // Precios activos
    $sqlPrecios = "SELECT precio_id, categoria, precio FROM Precios WHERE ruta_id = ? AND activo = 1";
    $stmt2 = $conn->prepare($sqlPrecios);
    $stmt2->execute([$ruta_id]);
    $precios = $stmt2->fetchAll(PDO::FETCH_ASSOC);

    // Horarios activos
    $sqlHorarios = "SELECT h.horario_id, h.hora_salida, h.hora_llegada, b.bus_id, b.placa, b.categoria AS bus_categoria
                    FROM Horarios h
                    INNER JOIN Buses b ON h.bus_id = b.bus_id
                    WHERE h.ruta_id = ? AND h.activo = 1";
    $stmt3 = $conn->prepare($sqlHorarios);
    $stmt3->execute([$ruta_id]);
    $horarios = $stmt3->fetchAll(PDO::FETCH_ASSOC);

} catch (Exception $e) {
    echo "<p>Error al cargar la información: " . htmlspecialchars($e->getMessage()) . "</p>";
    exit;
}
?>
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Reservas - ViaPerú</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="p-4">
<div class="container">
  <h1 class="mb-3">Confirmar reserva</h1>

  <div class="card mb-3">
    <div class="card-body">
      <h5 class="card-title"><?php echo htmlspecialchars($ruta['origen_nombre']) . ' → ' . htmlspecialchars($ruta['destino_nombre']); ?></h5>
      <p class="card-text"><strong>Fecha de salida:</strong> <?php echo htmlspecialchars($fecha); ?></p>
      <p class="card-text"><strong>Distancia (km):</strong> <?php echo htmlspecialchars($ruta['distancia_km']); ?> &nbsp; <strong>Duración aprox. (h):</strong> <?php echo htmlspecialchars($ruta['duracion_aprox_horas']); ?></p>
    </div>
  </div>

  <div class="row">
    <div class="col-md-6">
      <h5>Horarios disponibles</h5>
      <?php if ($horarios): ?>
        <form id="reservaForm">
          <div class="list-group mb-3">
            <?php foreach ($horarios as $h): ?>
              <label class="list-group-item">
                <input class="form-check-input me-1" type="radio" name="horario_id" value="<?php echo $h['horario_id']; ?>">
                <?php echo htmlspecialchars($h['hora_salida']) . ' - ' . htmlspecialchars($h['hora_llegada']); ?>
                <span class="text-muted"> (Bus: <?php echo htmlspecialchars($h['placa']); ?> - <?php echo htmlspecialchars($h['bus_categoria']); ?>)</span>
              </label>
            <?php endforeach; ?>
          </div>

          <h5>Categoria / Precio</h5>
          <div class="mb-3">
            <?php if ($precios): ?>
              <?php foreach ($precios as $p): ?>
                <div class="form-check">
                  <input class="form-check-input" type="radio" name="precio_id" id="precio_<?php echo $p['precio_id']; ?>" value="<?php echo $p['precio_id']; ?>">
                  <label class="form-check-label" for="precio_<?php echo $p['precio_id']; ?>"><?php echo htmlspecialchars($p['categoria']); ?> - S/ <?php echo number_format($p['precio'],2); ?></label>
                </div>
              <?php endforeach; ?>
            <?php else: ?>
              <p class="text-muted">No hay tarifas configuradas para esta ruta.</p>
            <?php endif; ?>
          </div>

    </div>

    <div class="col-md-6">
      <h5>Datos del pasajero</h5>
      <div class="mb-3">
        <label class="form-label">Nombre completo</label>
        <input type="text" name="pasajero_nombre" id="pasajero_nombre" class="form-control" required>
      </div>
      <div class="mb-3">
        <label class="form-label">DNI</label>
        <input type="text" name="pasajero_dni" id="pasajero_dni" class="form-control" required>
      </div>
      <div class="mb-3">
        <label class="form-label">Teléfono</label>
        <input type="text" name="pasajero_telefono" id="pasajero_telefono" class="form-control" required>
      </div>
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input type="email" name="pasajero_email" id="pasajero_email" class="form-control">
      </div>

      <input type="hidden" id="ruta_id" value="<?php echo $ruta_id; ?>">
      <input type="hidden" id="fecha_salida" value="<?php echo htmlspecialchars($fecha); ?>">

      <div class="d-grid gap-2">
        <button id="btnVerificar" type="button" class="btn btn-primary">Verificar disponibilidad y continuar</button>
        <a href="frontend/index.html" class="btn btn-secondary">Volver</a>
      </div>

    </div>
  </div>

  </form>

  <div id="resultado" class="mt-4"></div>

</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script>
document.getElementById('btnVerificar').addEventListener('click', function () {
    const rutaId = document.getElementById('ruta_id').value;
    const fecha = document.getElementById('fecha_salida').value;

    // Llamar al endpoint validarDisponibilidad.php (usa JSON)
    fetch('backend/api/validarDisponibilidad.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ruta_id: rutaId, fechaSalida: fecha })
    })
    .then(r => r.json())
    .then(data => {
        const resultado = document.getElementById('resultado');
        if (data.status === 'success') {
            resultado.innerHTML = `\n                <div class="alert alert-success">Hay disponibilidad: <strong>${data.asientos_disponibles}</strong> asientos disponibles en el bus seleccionado (horario ID: ${data.horario_id}).</div>
                <p>Puedes continuar y completar los datos. (Funcionalidad de creación de ticket aún no implementada)</p>
            `;

            // Aquí podríamos habilitar un envío real para crear el ticket
        } else {
            resultado.innerHTML = `<div class="alert alert-warning">${data.message || 'No hay disponibilidad'}</div>`;
        }
    })
    .catch(err => {
        document.getElementById('resultado').innerHTML = '<div class="alert alert-danger">Error al verificar disponibilidad.</div>';
    });
});
</script>
</body>
</html>
