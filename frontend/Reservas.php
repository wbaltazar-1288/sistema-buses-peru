<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Reservas - ViaPerú</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css">
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
  <link rel="stylesheet" href="css/reservas.css">
</head>
<body class="p-4">
<div class="container-fluid" style="max-width: 1400px;">
  <h1 class="mb-3">Confirmar reserva</h1>
  
  <div id="loading" class="text-center my-5">
    <div class="spinner-border text-primary" role="status">
      <span class="visually-hidden">Cargando...</span>
    </div>
  </div>

  <div id="error-message" class="alert alert-danger" style="display:none;"></div>

  <div id="content" style="display:none;">
    <!-- Indicador de tipo de viaje -->
    <div class="alert alert-info border-start border-5 border-primary mb-3 d-flex justify-content-between align-items-center" id="tipo-viaje-indicator">
      <div class="d-flex align-items-center">
        <i class="bi bi-arrow-right-circle fs-3 me-3"></i>
        <div>
          <h5 class="alert-heading mb-1">
            <strong id="tipo-viaje-texto">VIAJE DE IDA</strong>
          </h5>
          <p class="mb-0 small text-muted" id="tipo-viaje-descripcion">
            Selecciona tus asientos y completa los datos de los pasajeros
          </p>
        </div>
      </div>
      <!-- Temporizador de reserva MOVIDO AQUÍ -->
      <div id="temporizador-container" style="display:none;">
        <span class="badge bg-warning text-dark" style="font-size:1.1rem;">
          <i class="bi bi-clock-history me-1"></i>
          Tiempo restante: <span id="temporizador-reserva">10:00</span>
        </span>
        <div class="small text-muted mt-1" id="temporizador-aviso" style="display:none;">¡Completa tu selección antes de que expire el tiempo!</div>
      </div>
    </div>

    <div class="row g-3 mb-3">
      <!-- Card de Ruta -->
      <div class="col-lg-6">
        <div class="card h-100">
          <div class="card-body">
            <h5 class="card-title" id="ruta-title"></h5>
            <p class="card-text mb-1">
              <strong>Fecha de salida:</strong> <span id="fecha-salida"></span>
              <span id="fecha-retorno-display" class="d-none ms-3">
                <strong class="text-success">| Retorno:</strong> <span class="text-success" id="fecha-retorno-valor"></span>
              </span>
            </p>
            <p class="card-text mb-0"><strong>Distancia (km):</strong> <span id="distancia"></span> &nbsp; <strong>Duración aprox. (h):</strong> <span id="duracion"></span></p>
            <input type="hidden" id="fecha_retorno_hidden" value="">
          </div>
        </div>
      </div>

      <!-- Card de Resumen de Selección -->
      <div class="col-lg-6">
        <div class="card border-primary">
          <div class="card-header bg-primary text-white py-1">
            <h6 class="mb-0 small"><i class="bi bi-cart-check me-1"></i>Resumen de tu compra</h6>
          </div>
          <div class="card-body p-2">
            <div class="row text-center g-0">
              <!-- Cantidad de asientos -->
              <div class="col-6 border-end">
                <div class="d-flex flex-column align-items-center">
                  <i class="bi bi-person-check fs-5 text-primary"></i>
                  <h4 class="mb-0 fw-bold text-primary" id="cantidad-asientos">0</h4>
                  <small class="text-muted" style="font-size: 0.75rem;">Asientos</small>
                </div>
              </div>
              <!-- Precio total -->
              <div class="col-6">
                <div class="d-flex flex-column align-items-center">
                  <i class="bi bi-cash-coin fs-5 text-success"></i>
                  <h4 class="mb-0 fw-bold text-success">S/ <span id="precio-total">0.00</span></h4>
                  <small class="text-muted" style="font-size: 0.75rem;">Total</small>
                </div>
              </div>
            </div>
            <!-- Precio por asiento (oculto inicialmente) -->
            <div class="mt-1 text-center d-none" id="precio-unitario-container">
              <small class="text-muted" style="font-size: 0.7rem;">
                <i class="bi bi-info-circle"></i> 
                S/ <span id="precio-unitario">0.00</span> por asiento
              </small>
            </div>
            <!-- Botones de acción -->
            <div class="mt-2">
              <button type="button" class="btn btn-primary btn-sm w-100 py-1" onclick="agregarSeleccionAlCarrito()" id="btn-agregar-carrito">
                <i class="bi bi-cart-plus me-1"></i> Agregar al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Carrito de Compras (Collapsible) -->
    <div class="card mb-3 border-success">
      <div class="card-header bg-success text-white py-2" style="cursor: pointer;" data-bs-toggle="collapse" data-bs-target="#collapseCarrito">
        <div class="d-flex justify-content-between align-items-center">
          <h6 class="mb-0">
            <i class="bi bi-cart3 me-2"></i>Mi Carrito de Compras
            <span class="badge bg-light text-success ms-2" id="badge-carrito" style="display: none;">0</span>
          </h6>
          <i class="bi bi-chevron-down"></i>
        </div>
      </div>
      <div class="collapse show" id="collapseCarrito">
        <div class="card-body" id="lista-carrito">
          <p class="text-muted text-center">No hay items en el carrito</p>
        </div>
        <div class="card-footer bg-light">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <button type="button" class="btn btn-sm btn-outline-danger" onclick="vaciarCarrito()">
              <i class="bi bi-trash"></i> Vaciar
            </button>
            <button type="button" class="btn btn-sm btn-warning" onclick="seleccionarVuelta()" id="btn-seleccionar-vuelta">
              <i class="bi bi-arrow-left-right"></i> Agregar Vuelta
            </button>
            <button type="button" class="btn btn-sm btn-success" onclick="procederAlPago()">
              <i class="bi bi-credit-card"></i> Pagar
            </button>
          </div>
        </div>
      </div>
    </div>

    <form id="reservaForm">

  <!-- Fila con Horarios (izquierda) y Bus (derecha) -->
  <div class="row mb-4">
    <!-- Columna izquierda: Horarios -->
    <div class="col-lg-4">
      <div class="card horarios-card-container">
        <div class="card-header bg-primary text-white">
          <h5 class="mb-0">Selecciona horario</h5>
        </div>
        <div class="card-body p-3">
          <!-- Filtros de turno -->
          <div class="turnos-filter mb-2" id="turnos-filter">
            <div class="d-flex gap-1 justify-content-center">
              <button type="button" class="btn btn-sm btn-outline-primary turno-btn active" data-turno="mañana" style="font-size: 0.8rem; padding: 4px 12px;">
                <i class="bi bi-sunrise"></i> Mañana
              </button>
              <button type="button" class="btn btn-sm btn-outline-primary turno-btn" data-turno="tarde" style="font-size: 0.8rem; padding: 4px 12px;">
                <i class="bi bi-sun"></i> Tarde
              </button>
              <button type="button" class="btn btn-sm btn-outline-primary turno-btn" data-turno="noche" style="font-size: 0.8rem; padding: 4px 12px;">
                <i class="bi bi-moon-stars"></i> Noche
              </button>
            </div>
          </div>
          <!-- Contenedor de horarios con scroll -->
          <div style="height: 280px; overflow-y: auto; overflow-x: hidden; border: 1px solid #dee2e6; border-radius: 6px; padding: 6px; background: #f8f9fa;">
            <div id="horarios-container">
              <!-- Los horarios se cargarán dinámicamente -->
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Columna derecha: Selector de asientos -->
    <div class="col-lg-8">
      <h5 class="mb-3">Selecciona tu asiento</h5>
      <div class="bus-layout-wrapper">
        <div class="bus-header mb-3">
          <div class="floor-selector">
            <button type="button" class="floor-btn active" id="floor1-btn">Piso 1 - 160°</button>
            <button type="button" class="floor-btn" id="floor2-btn">Piso 2 - 140°</button>
          </div>
        </div>
        <div class="bus-layout">
          <div class="seats-container" id="seatsContainer">
            <img src="img/bs-Photoroom.png" alt="Bus" class="bus-image">
            <!-- Los asientos se generarán dinámicamente sobre la imagen -->
          </div>
        </div>
        <div class="legend mt-3">
          <small>
            <span class="badge bg-secondary me-2">Disponible</span>
            <span class="badge bg-danger me-2">Ocupado</span>
            <span class="badge bg-primary">Seleccionado</span>
          </small>
        </div>
      </div>
      <input type="hidden" id="asiento_seleccionado" name="asiento_seleccionado">
    </div>
  </div>

  <input type="hidden" id="ruta_id" value="">
  <input type="hidden" id="fecha_salida" value="">
  <input type="hidden" name="pasajero_nombre" id="pasajero_nombre" value="">
  <input type="hidden" name="pasajero_dni" id="pasajero_dni" value="">
  <input type="hidden" name="pasajero_telefono" id="pasajero_telefono" value="">
  <input type="hidden" name="pasajero_email" id="pasajero_email" value="">

  </form>
  
  <div id="resultado" class="mt-4"></div>
  </div>

</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/loadReservaData.js?v=<?php echo time(); ?>"></script>
<script src="js/reservas.js"></script>
<script>
  // Actualizar ruta_id cuando se selecciona un horario
  document.addEventListener('change', function(e) {
    if (e.target.name === 'horario_id') {
      const rutaId = e.target.getAttribute('data-ruta-id');
      if (rutaId) {
        document.getElementById('ruta_id').value = rutaId;
      }
    }
  });
  
  // FORZAR CONFIGURACIÓN DE BOTONES DE TURNO (BACKUP)
  setTimeout(function() {
    console.log('\n🔧 CONFIGURACIÓN BACKUP DE BOTONES');
    
    const btnTarde = document.querySelector('[data-turno="tarde"]');
    const btnNoche = document.querySelector('[data-turno="noche"]');
    const btnManana = document.querySelector('[data-turno="mañana"]');
    
    if (btnTarde) {
      console.log('Configurando TARDE (backup)');
      btnTarde.onclick = function(e) {
        e.preventDefault();
        console.log('🟡 CLICK BACKUP: TARDE');
        document.querySelectorAll('.turno-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        if (typeof window.renderHorariosPorTurno === 'function') {
          window.renderHorariosPorTurno('tarde');
        } else {
          console.error('❌ Función renderHorariosPorTurno no existe');
        }
      };
    }
    
    if (btnNoche) {
      console.log('Configurando NOCHE (backup)');
      btnNoche.onclick = function(e) {
        e.preventDefault();
        console.log('🟣 CLICK BACKUP: NOCHE');
        document.querySelectorAll('.turno-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        if (typeof window.renderHorariosPorTurno === 'function') {
          window.renderHorariosPorTurno('noche');
        } else {
          console.error('❌ Función renderHorariosPorTurno no existe');
        }
      };
    }
    
    if (btnManana) {
      console.log('Configurando MAÑANA (backup)');
      btnManana.onclick = function(e) {
        e.preventDefault();
        console.log('🔵 CLICK BACKUP: MAÑANA');
        document.querySelectorAll('.turno-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        if (typeof window.renderHorariosPorTurno === 'function') {
          window.renderHorariosPorTurno('mañana');
        } else {
          console.error('❌ Función renderHorariosPorTurno no existe');
        }
      };
    }
    
    console.log('✅ Configuración backup completada');
  }, 2000);
</script>

<!-- Script para indicador de tipo de viaje -->
<script src="js/tipoViaje.js"></script>

<!-- Script para resumen de compra en tiempo real -->
<script src="js/resumenCompra.js"></script>

<!-- Script para carrito de compras -->
<script src="js/carritoCompra.js"></script>

<script>
// Función para proceder al pago
function procederAlPago() {
  const carrito = obtenerCarritoParaPago();
  
  if (!carrito) return;
  
  console.log('💳 Procediendo al pago:', carrito);
  
  // Mostrar resumen
  const totalAsientos = carrito.total_asientos;
  const totalPrecio = carrito.total_precio.toFixed(2);
  
  if (confirm(`¿Proceder con la compra?\n\nTotal asientos: ${totalAsientos}\nTotal a pagar: S/ ${totalPrecio}`)) {
    // Aquí redirigir a página de datos de pasajeros
    // Por ahora solo mostrar info
    alert('Función de pago en desarrollo.\n\nDatos del carrito guardados en localStorage como "carritoViaPerú"');
    console.log('Carrito completo:', JSON.stringify(carrito, null, 2));
  }
}

// Función para seleccionar viaje de vuelta manualmente
function seleccionarVuelta() {
  console.log('🔄 Seleccionar vuelta manualmente');
  
  // Verificar si hay items en el carrito
  if (typeof carritoCompras === 'undefined' || carritoCompras.length === 0) {
    alert('Primero debes agregar asientos de ida al carrito');
    return;
  }
  
  // Obtener fecha de retorno directamente del DOM
  const inputFechaRetorno = document.getElementById('fecha_retorno_hidden');
  let fechaRetorno = inputFechaRetorno ? inputFechaRetorno.value : '';
  
  console.log('✅ Fecha retorno obtenida desde DOM:', fechaRetorno);
  
  // Si aún no hay fecha de retorno, preguntar
  if (!fechaRetorno) {
    fechaRetorno = prompt('Ingresa la fecha de retorno (YYYY-MM-DD):', '');
    if (!fechaRetorno) return;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaRetorno)) {
      alert('Formato de fecha inválido. Usa: YYYY-MM-DD');
      return;
    }
  }
  
  // Obtener datos del primer item del carrito
  const primerItem = carritoCompras[0];
  const rutaId = primerItem.ruta_id;
  
  console.log('Redirigiendo a vuelta:', { ruta_id: rutaId, fecha: fechaRetorno });
  
  // Redirigir a la página de vuelta usando ruta_id (igual que IDA)
  const nuevaUrl = `Reservas.php?ruta=${rutaId}&fecha=${fechaRetorno}&tipo=vuelta`;
  
  if (typeof mostrarNotificacion === 'function') {
    mostrarNotificacion('Cargando opciones de vuelta...');
  }
  
  setTimeout(() => {
    window.location.href = nuevaUrl;
  }, 500);
}

// Ocultar/mostrar botón de "Agregar Vuelta" según si hay fecha de retorno
document.addEventListener('DOMContentLoaded', function() {
  console.log('🔍 Verificando fecha de retorno desde DOM...');
  
  // Leer directamente del input hidden que se llena en loadReservaData.js
  const inputFechaRetorno = document.getElementById('fecha_retorno_hidden');
  const fechaRetorno = inputFechaRetorno ? inputFechaRetorno.value : '';
  const tieneFechaRetorno = !!fechaRetorno;
  
  console.log('Fecha de retorno en DOM:', fechaRetorno);
  console.log('✅ RESULTADO: ¿Tiene fecha de retorno?', tieneFechaRetorno);
  
  // Buscar botón
  const btnVuelta = document.getElementById('btn-seleccionar-vuelta');
  console.log('Botón encontrado:', !!btnVuelta);
  
  if (btnVuelta) {
    if (tieneFechaRetorno) {
      btnVuelta.style.display = 'inline-block';
      console.log('✅ Botón "Agregar Vuelta" MOSTRADO');
    } else {
      btnVuelta.style.display = 'none';
      console.log('⚠️ Botón "Agregar Vuelta" OCULTADO (no hay fecha de retorno)');
    }
  } else {
    console.error('❌ No se encontró el botón con id "btn-seleccionar-vuelta"');
  }
});
</script>

</body>
</html>
