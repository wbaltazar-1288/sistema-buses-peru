// Cargar datos de reserva desde el API
document.addEventListener('DOMContentLoaded', function() {
  const urlParams = new URLSearchParams(window.location.search);
  const rutaId = urlParams.get('ruta');
  const fecha = urlParams.get('fecha');

  if (!rutaId || !fecha) {
    document.getElementById('error-message').textContent = 'Parámetros faltantes: ruta y fecha son requeridos';
    document.getElementById('error-message').style.display = 'block';
    document.getElementById('loading').style.display = 'none';
    return;
  }

  // Cargar datos desde el API
  fetch(`../backend/api/getReservaData.php?ruta=${rutaId}&fecha=${fecha}`)
    .then(response => response.json())
    .then(data => {
      console.log('=== DATOS RECIBIDOS DEL API ===');
      console.log('Status:', data.status);
      console.log('Total horarios:', data.data?.horarios?.length || 0);
      console.log('Horarios completos:', data.data?.horarios);
      
      if (data.status === 'success') {
        renderReservaData(data.data);
        document.getElementById('loading').style.display = 'none';
        document.getElementById('content').style.display = 'block';
      } else {
        document.getElementById('error-message').textContent = data.message;
        document.getElementById('error-message').style.display = 'block';
        document.getElementById('loading').style.display = 'none';
      }
    })
    .catch(error => {
      console.error('ERROR AL CARGAR:', error);
      document.getElementById('error-message').textContent = 'Error al cargar los datos: ' + error.message;
      document.getElementById('error-message').style.display = 'block';
      document.getElementById('loading').style.display = 'none';
    });
});

function renderReservaData(data) {
  const { ruta, precios, horarios, fecha } = data;

  // Detectar tipo de viaje desde URL
  const urlParams = new URLSearchParams(window.location.search);
  const tipoViaje = urlParams.get('tipo') || 'ida';
  
  // Llenar información de ruta (invertir origen/destino si es VUELTA)
  let origenDisplay = ruta.origen_nombre;
  let destinoDisplay = ruta.destino_nombre;
  
  if (tipoViaje.toLowerCase() === 'vuelta') {
    // Invertir para mostrar correctamente la dirección de vuelta
    origenDisplay = ruta.destino_nombre;
    destinoDisplay = ruta.origen_nombre;
    console.log('🔄 Viaje de VUELTA: Invirtiendo origen/destino en display');
  }
  
  document.getElementById('ruta-title').textContent = `${origenDisplay} → ${destinoDisplay}`;
  document.getElementById('fecha-salida').textContent = fecha;
  document.getElementById('distancia').textContent = ruta.distancia_km;
  document.getElementById('duracion').textContent = ruta.duracion_aprox_horas;
  
  // Guardar origen/destino reales en atributos data para el carrito
  document.getElementById('ruta-title').setAttribute('data-origen', origenDisplay);
  document.getElementById('ruta-title').setAttribute('data-destino', destinoDisplay);

  // Mostrar fecha de retorno si existe
  let fechaRetorno = window.fechaRetornoGlobal || 
                     sessionStorage.getItem('fechaRetorno') || 
                     null;
  
  if (!fechaRetorno) {
    const datosReserva = localStorage.getItem('datosReserva');
    if (datosReserva) {
      try {
        const datos = JSON.parse(datosReserva);
        fechaRetorno = datos.fecha_retorno;
      } catch (e) {}
    }
  }
  
  if (fechaRetorno) {
    document.getElementById('fecha-retorno-display').classList.remove('d-none');
    document.getElementById('fecha-retorno-valor').textContent = fechaRetorno;
    document.getElementById('fecha_retorno_hidden').value = fechaRetorno;
    // Guardar en window para acceso global
    window.fechaRetornoGlobal = fechaRetorno;
    console.log('✅ Fecha de retorno mostrada:', fechaRetorno);
    
    // Mostrar botón "Agregar Vuelta" si existe fecha de retorno
    const btnVuelta = document.getElementById('btn-seleccionar-vuelta');
    if (btnVuelta) {
      btnVuelta.style.display = 'inline-block';
      console.log('✅ Botón "Agregar Vuelta" MOSTRADO desde loadReservaData');
    }
  }

  // Llenar inputs ocultos
  document.getElementById('ruta_id').value = ruta.ruta_id;
  document.getElementById('fecha_salida').value = fecha;

  // Renderizar horarios agrupados por categoría y turno
  const horariosContainer = document.getElementById('horarios-container');
  const turnosFilter = document.getElementById('turnos-filter');
  horariosContainer.innerHTML = '';
  
  // GUARDAR TODOS LOS HORARIOS GLOBALMENTE
  window.todosLosHorarios = horarios || [];
  
  console.log('=== INICIALIZANDO HORARIOS ===');
  console.log('Total horarios recibidos:', window.todosLosHorarios.length);
  window.todosLosHorarios.forEach(h => {
    console.log(`  - Horario ID: ${h.horario_id}, Ruta: ${h.ruta_id}, Salida: ${h.hora_salida}, Categoría: ${h.bus_categoria}`);
  });
  
  if (horarios && horarios.length > 0) {
    // Mostrar filtros siempre
    turnosFilter.classList.remove('d-none');
    turnosFilter.style.display = 'block';

    // FUNCIÓN GLOBAL PARA RENDERIZAR HORARIOS POR TURNO
    window.renderHorariosPorTurno = function(turnoSeleccionado) {
      console.log(`\n=== RENDERIZANDO TURNO: ${turnoSeleccionado.toUpperCase()} ===`);
      
      const container = document.getElementById('horarios-container');
      if (!container) {
        console.error('ERROR: No se encontró el contenedor de horarios');
        return;
      }
      
      container.innerHTML = '';
      
      // FILTRAR por turno según hora de salida
      // MAÑANA: 05:00-11:59 | TARDE: 12:00-17:59 | NOCHE: 18:00-04:59
      const horariosFiltrados = window.todosLosHorarios.filter(h => {
        const hora = parseInt(h.hora_salida.split(':')[0]);
        
        if (turnoSeleccionado === 'mañana') {
          return hora >= 5 && hora < 12;
        } else if (turnoSeleccionado === 'tarde') {
          return hora >= 12 && hora < 18;
        } else { // noche
          return hora >= 18 || hora < 5;
        }
      });
      
      console.log(`Horarios totales: ${window.todosLosHorarios.length}`);
      console.log(`Horarios filtrados para ${turnoSeleccionado}: ${horariosFiltrados.length}`);
      horariosFiltrados.forEach(h => {
        console.log(`  → ${h.hora_salida} - ${h.bus_categoria} (Ruta ${h.ruta_id})`);
      });
      
      if (horariosFiltrados.length === 0) {
        container.innerHTML = '<p class="text-muted p-3">No hay horarios disponibles para este turno.</p>';
        console.log('No hay horarios para mostrar');
        return;
      }
      
      // AGRUPAR por categoría
      const porCategoria = {
        'Económico': [],
        'Comfort': [],
        'VIP': []
      };
      
      horariosFiltrados.forEach(h => {
        if (porCategoria[h.bus_categoria]) {
          porCategoria[h.bus_categoria].push(h);
        }
      });
      
      // RENDERIZAR cada categoría
      let htmlTotal = '';
      const categorias = ['Económico', 'Comfort', 'VIP'];
      
      // Renderizar todos los horarios sin agrupar por categoría
      horariosFiltrados.forEach(h => {
        htmlTotal += `
          <div class="card mb-1" style="border: 1px solid #dee2e6; background: white;">
            <div class="card-body p-2">
              <div class="form-check mb-0">
                <input class="form-check-input" type="radio" name="horario_id" id="horario_${h.horario_id}" value="${h.horario_id}" data-categoria="${h.bus_categoria}" data-ruta-id="${h.ruta_id}" data-hora-salida="${h.hora_salida}" style="margin-top: 0.2rem;">
                <label class="form-check-label w-100" for="horario_${h.horario_id}">
                  <div class="d-flex justify-content-between align-items-center" style="margin-bottom: 3px;">
                    <div>
                      <div style="font-size: 0.9rem; font-weight: 600; line-height: 1.1;">${h.hora_salida}</div>
                      <small class="text-muted" style="font-size: 0.7rem; line-height: 1;">Salida</small>
                    </div>
                    <div class="text-center" style="padding: 0 8px;">
                      <i class="bi bi-arrow-right" style="font-size: 0.8rem;"></i>
                    </div>
                    <div>
                      <div style="font-size: 0.9rem; font-weight: 600; line-height: 1.1;">${h.hora_llegada}</div>
                      <small class="text-muted" style="font-size: 0.7rem; line-height: 1;">Llegada</small>
                    </div>
                  </div>
                  <div class="d-flex justify-content-center align-items-center" style="gap: 5px;">
                    <i class="bi bi-bus-front" style="font-size: 0.75rem;"></i>
                    <span style="font-size: 0.75rem;">${h.placa}</span>
                    <span class="badge bg-info text-white" style="font-size: 0.65rem; padding: 2px 6px;">${h.bus_categoria}</span>
                  </div>
                </label>
              </div>
            </div>
          </div>
        `;
      });
      
      container.innerHTML = htmlTotal;
      console.log('✓ Renderizado completado\n');

      // Agregar event listener para cargar bus al seleccionar horario
      setTimeout(() => {
        document.querySelectorAll('input[name="horario_id"]').forEach(radio => {
          radio.addEventListener('change', function() {
            const horarioId = this.value;
            const fecha = new URLSearchParams(window.location.search).get('fecha');
            if (window.cargarBusInfo && horarioId && fecha) {
              window.cargarBusInfo(horarioId, fecha);
            }
          });
        });
      }, 100);
    };

    // Renderizar MAÑANA por defecto al cargar
    console.log('Renderizando turno inicial: MAÑANA');
    window.renderHorariosPorTurno('mañana');
    
    // Marcar botón MAÑANA como activo
    document.querySelectorAll('.turno-btn').forEach(btn => {
      if (btn.getAttribute('data-turno') === 'mañana') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    
    // Función de prueba para ejecutar desde consola
    window.testTurno = function(turno) {
      console.log(`\n🧪 TEST MANUAL: ${turno}`);
      window.renderHorariosPorTurno(turno);
    };
    
    console.log('\n💡 Para probar manualmente desde consola:');
    console.log('   window.testTurno("tarde")');
    console.log('   window.testTurno("noche")');

    // CONFIGURAR EVENT LISTENERS
    console.log('\n=== CONFIGURANDO BOTONES DE TURNO ===');
    
    document.querySelectorAll('.turno-btn').forEach(btn => {
      const turno = btn.getAttribute('data-turno');
      console.log(`Configurando botón: ${turno}`);
      
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log(`\n🔘 CLICK EN BOTÓN: ${turno.toUpperCase()}`);
        
        // Remover active de todos los botones
        document.querySelectorAll('.turno-btn').forEach(b => b.classList.remove('active'));
        
        // Agregar active al botón clickeado
        this.classList.add('active');
        
        // Renderizar horarios filtrados
        window.renderHorariosPorTurno(turno);
      });
      
      console.log(`  ✓ Listener configurado para: ${turno}`);
    });
    
    console.log('=== TODOS LOS BOTONES CONFIGURADOS ===\n');

  } else {
    horariosContainer.innerHTML = '<p class="text-muted p-3">No hay horarios configurados para esta ruta.</p>';
  }

  // Mostrar precios en el div rojo, al costado del título
  const preciosListaDiv = document.getElementById('precios-lista');
  if (preciosListaDiv) {
    let html = '';
    if (precios && precios.length > 0) {
      html += '<div class="w-100 d-flex justify-content-center align-items-center flex-wrap gap-3">';
      precios.forEach(p => {
        html += `
          <div class="card border-danger precio-card" style="min-width: 130px; max-width: 160px;">
            <div class="card-body text-center p-2">
              <h6 class="mb-2">${p.categoria}</h6>
              <h4 class="text-danger mb-2">S/ ${parseFloat(p.precio).toFixed(2)}</h4>
              <div class="fw-bold text-muted" style="font-size:0.95rem;">${p.angulo_reclinacion}&deg;</div>
            </div>
          </div>
        `;
      });
      html += '</div>';
    } else {
      html = '<p class="text-muted">No hay tarifas configuradas para esta ruta.</p>';
    }
    preciosListaDiv.innerHTML = html;
  }
}
