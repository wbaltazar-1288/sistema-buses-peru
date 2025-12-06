/**
 * Sistema de Carrito de Compras
 * Permite agregar múltiples selecciones de diferentes horarios/categorías
 */

// Carrito global: array de objetos con información de cada selección
let carritoCompras = [];

/**
 * Estructura de cada item del carrito:
 * {
 *   horario_id: int,
 *   ruta_id: int,
 *   bus_id: int,
 *   fecha: string,
 *   hora_salida: string,
 *   categoria: string,
 *   precio_unitario: float,
 *   asientos: [1, 2, 3...],
 *   origen: string,
 *   destino: string
 * }
 */

/**
 * Agrega la selección actual al carrito
 */
function agregarSeleccionAlCarrito() {
    console.log('\n🛒 ===== AGREGAR AL CARRITO =====');
    console.log('Variables globales:');
    console.log('   - window.asientosSeleccionados:', window.asientosSeleccionados);
    console.log('   - window.busActual:', window.busActual);
    console.log('   - window.precioUnitario:', window.precioUnitario);
    
    // Obtener las variables globales (están definidas en resumenCompra.js y reservas.js)
    const asientos = window.asientosSeleccionados || [];
    const bus = window.busActual || null;
    const precio = window.precioUnitario || 0;
    
    console.log('Variables obtenidas:');
    console.log('   - asientos:', asientos);
    console.log('   - bus:', bus);
    console.log('   - precio:', precio);
    
    // Validar que haya asientos seleccionados
    if (!asientos || asientos.length === 0) {
        alert('Por favor selecciona al menos un asiento');
        return false;
    }
    
    // Validar que tengamos toda la información necesaria
    if (!bus || !precio) {
        alert('Error: Información del bus no disponible. Por favor selecciona un horario primero.');
        console.error('Bus:', bus, 'Precio:', precio);
        return false;
    }
    
    // Obtener información de la ruta y horario desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    const rutaIdElement = document.getElementById('ruta_id');
    
    // Intentar obtener ruta_id del campo oculto o del bus actual
    let rutaId = rutaIdElement ? rutaIdElement.value : null;
    if (!rutaId && bus && bus.ruta_id) {
        rutaId = bus.ruta_id;
    }
    
    // Obtener fecha de la URL
    const fecha = urlParams.get('fecha');
    
    if (!rutaId || !fecha) {
        console.error('❌ Faltan datos de ruta:');
        console.log('   - rutaId:', rutaId);
        console.log('   - fecha:', fecha);
        alert('Error: Faltan datos de la ruta. Por favor recarga la página.');
        return false;
    }
    
    console.log('Datos de ruta:', { rutaId, fecha });
    
    // Obtener el horario seleccionado
    const horarioSeleccionado = document.querySelector('input[name="horario_id"]:checked');
    if (!horarioSeleccionado) {
        alert('Por favor selecciona un horario');
        return false;
    }
    
    const horarioId = horarioSeleccionado.value;
    
    // Obtener hora de salida directamente del atributo data-hora-salida
    const horaSalida = horarioSeleccionado.getAttribute('data-hora-salida') || 'N/A';
    
    // Obtener origen y destino de la tarjeta de ruta
    const rutaTitulo = document.getElementById('ruta-title')?.textContent || '';
    const [origen, destino] = rutaTitulo.includes('→') ? rutaTitulo.split('→').map(s => s.trim()) : ['N/A', 'N/A'];
    
    // Obtener el tipo de viaje actual (IDA o VUELTA)
    const tipoViaje = (window.getTipoViajeActual && window.getTipoViajeActual()) || 'IDA';
    
    // Crear el item del carrito
    const itemCarrito = {
        horario_id: horarioId,
        ruta_id: rutaId,
        bus_id: bus.bus_id,
        placa: bus.placa,
        fecha: fecha,
        hora_salida: horaSalida,
        categoria: bus.categoria,
        precio_unitario: precio,
        asientos: [...asientos], // Copia del array
        origen: origen,
        destino: destino,
        subtotal: precio * asientos.length,
        tipo: tipoViaje.toLowerCase() // 'ida' o 'vuelta'
    };
    
    console.log('🛒 Agregando al carrito:', itemCarrito);
    console.log('   Tipo de viaje:', tipoViaje);
    
    // Agregar al carrito
    carritoCompras.push(itemCarrito);
    
    // Guardar en localStorage
    localStorage.setItem('carritoViaPerú', JSON.stringify(carritoCompras));
    
    // Actualizar UI del carrito
    actualizarVisualizacionCarrito();
    
    // Limpiar selección actual
    limpiarSeleccionActual();
    
    // Mostrar confirmación
    mostrarNotificacion(`✓ ${itemCarrito.asientos.length} asiento(s) agregado(s) al carrito`);
    
    // Verificar si hay fecha de retorno y mostrar botón para continuar con vuelta
    verificarYMostrarBotonVuelta();
    
    return true;
}

/**
 * Verifica si hay viaje de vuelta pendiente y muestra el botón
 */
function verificarYMostrarBotonVuelta() {
    const tipoViajeActual = (window.getTipoViajeActual && window.getTipoViajeActual()) || 'IDA';
    
    // Buscar fecha de retorno en MÚLTIPLES fuentes
    let fechaRetorno = null;
    
    // 1. Variable global de window
    if (window.fechaRetornoGlobal) {
        fechaRetorno = window.fechaRetornoGlobal;
        console.log('✅ Fecha retorno de window.fechaRetornoGlobal:', fechaRetorno);
    }
    
    // 2. sessionStorage directo
    if (!fechaRetorno) {
        fechaRetorno = sessionStorage.getItem('fechaRetorno');
        if (fechaRetorno) console.log('✅ Fecha retorno de sessionStorage:', fechaRetorno);
    }
    
    // 3. localStorage datosReserva
    if (!fechaRetorno) {
        const datosReserva = localStorage.getItem('datosReserva');
        if (datosReserva) {
            try {
                const datos = JSON.parse(datosReserva);
                fechaRetorno = datos.fecha_retorno;
                if (fechaRetorno) console.log('✅ Fecha retorno de localStorage:', fechaRetorno);
            } catch (e) {}
        }
    }
    
    // 4. URL params
    if (!fechaRetorno) {
        const urlParams = new URLSearchParams(window.location.search);
        fechaRetorno = urlParams.get('fecha_retorno');
        if (fechaRetorno) console.log('✅ Fecha retorno de URL:', fechaRetorno);
    }
    
    console.log('🔍 Verificando vuelta:');
    console.log('   - Fecha retorno FINAL:', fechaRetorno);
    console.log('   - Tipo viaje actual:', tipoViajeActual);
    console.log('   - Items en carrito:', carritoCompras.length);
    
    const btnContainer = document.getElementById('btn-continuar-vuelta-container');
    console.log('   - Botón container encontrado:', !!btnContainer);
    
    // Verificar si ya hay items de IDA en el carrito
    const hayItemsIda = carritoCompras.some(item => {
        // Verificar si es un item de IDA (no tiene tipo o es 'ida')
        return !item.tipo || item.tipo === 'ida';
    });
    
    // Verificar si ya hay items de VUELTA en el carrito
    const hayItemsVuelta = carritoCompras.some(item => {
        return item.tipo === 'vuelta';
    });
    
    console.log('Estado del carrito:', {
        hayItemsIda,
        hayItemsVuelta,
        tipoViajeActual,
        fechaRetorno
    });
    
    // Mostrar botón "Agregar Vuelta" si:
    // 1. Hay fecha de retorno guardada
    // 2. Estamos en la fase de IDA
    // 3. Ya hay items de IDA en el carrito
    // 4. AÚN NO hay items de vuelta
    if (fechaRetorno && tipoViajeActual === 'IDA' && hayItemsIda && !hayItemsVuelta) {
        // Mostrar botón dentro del resumen
        if (btnContainer) {
            btnContainer.classList.remove('d-none');
            console.log('✅ Botón resumen de vuelta MOSTRADO');
        }
        
        // Mostrar alerta grande también
        const alertaVuelta = document.getElementById('alerta-vuelta-pendiente');
        if (alertaVuelta) {
            alertaVuelta.classList.remove('d-none');
            console.log('✅ Alerta de vuelta MOSTRADA');
        }
        
        // Mostrar botón amarillo en el footer del carrito
        const btnSeleccionarVuelta = document.getElementById('btn-seleccionar-vuelta');
        if (btnSeleccionarVuelta) {
            btnSeleccionarVuelta.style.display = 'inline-block';
            console.log('✅ Botón amarillo "Agregar Vuelta" MOSTRADO');
        }
        
        console.log('✅ VUELTA DISPONIBLE - Mostrar botones');
    } else {
        // Ocultar todos los botones de vuelta
        if (btnContainer) {
            btnContainer.classList.add('d-none');
        }
        const alertaVuelta = document.getElementById('alerta-vuelta-pendiente');
        if (alertaVuelta) {
            alertaVuelta.classList.add('d-none');
        }
        const btnSeleccionarVuelta = document.getElementById('btn-seleccionar-vuelta');
        if (btnSeleccionarVuelta) {
            btnSeleccionarVuelta.style.display = 'none';
            console.log('❌ Botón amarillo "Agregar Vuelta" OCULTADO');
        }
        
        console.log('⚠️ No se muestran botones de vuelta porque:');
        if (!fechaRetorno) console.log('   - No hay fecha de retorno guardada');
        if (tipoViajeActual !== 'IDA') console.log('   - No estamos en fase IDA (actual: ' + tipoViajeActual + ')');
        if (!hayItemsIda) console.log('   - No hay items de IDA en carrito');
        if (hayItemsVuelta) console.log('   - Ya hay items de VUELTA en carrito');
    }
}

/**
 * Continúa con la selección del viaje de vuelta
 */
function continuarConVuelta() {
    console.log('🔄 Continuando con selección de VUELTA');
    
    const urlParams = new URLSearchParams(window.location.search);
    let fechaRetorno = urlParams.get('fecha_retorno');
    // Si no está en la URL, buscar en el input oculto
    if (!fechaRetorno) {
        const fechaRetornoInput = document.getElementById('fecha_retorno_hidden');
        if (fechaRetornoInput && fechaRetornoInput.value) {
            fechaRetorno = fechaRetornoInput.value;
        }
    }
    const origen = urlParams.get('origen');
    const destino = urlParams.get('destino');
    // Obtener ruta_id del input oculto
    const rutaIdInput = document.getElementById('ruta_id');
    const rutaId = rutaIdInput ? rutaIdInput.value : '';
    
    if (!fechaRetorno) {
        alert('No hay fecha de retorno configurada');
        return;
    }
    
    // Ocultar el botón de continuar vuelta
    const btnContainer = document.getElementById('btn-continuar-vuelta-container');
    if (btnContainer) {
        btnContainer.classList.add('d-none');
    }
    
    // Cambiar indicador a VUELTA
    if (typeof actualizarIndicadorViaje === 'function') {
        actualizarIndicadorViaje('VUELTA', {
            origen: destino, // Invertir origen y destino para la vuelta
            destino: origen,
            fecha: fechaRetorno
        });
    }
    
    // Recargar la página con los parámetros invertidos para la vuelta
    // Usar fechaRetorno como la nueva fecha
    const nuevaUrl = `Reservas.php?origen=${destino}&destino=${origen}&fecha=${fechaRetorno}&ruta=${rutaId}&tipo=vuelta`;
    
    // Mostrar mensaje
    mostrarNotificacion('Cargando opciones de vuelta...');
    
    // Recargar después de 1 segundo
    setTimeout(() => {
        window.location.href = nuevaUrl;
    }, 1000);
}

/**
 * Limpia la selección actual (asientos marcados en el bus)
 */
function limpiarSeleccionActual() {
    // Limpiar asientos visuales
    document.querySelectorAll('.seat.seleccionado').forEach(seat => {
        seat.classList.remove('seleccionado');
        seat.style.backgroundColor = 'transparent';
    });
    
    // Limpiar array de resumenCompra.js
    if (typeof limpiarSeleccion === 'function') {
        limpiarSeleccion();
    }
    
    // Actualizar resumen
    if (typeof actualizarResumenCompra === 'function') {
        actualizarResumenCompra();
    }
}

/**
 * Actualiza la visualización del carrito completo
 */
function actualizarVisualizacionCarrito() {
    console.log('\n📊 actualizarVisualizacionCarrito()');
    console.log('   - carritoCompras:', carritoCompras);
    
    const totalAsientos = carritoCompras.reduce((sum, item) => sum + item.asientos.length, 0);
    const totalPrecio = carritoCompras.reduce((sum, item) => sum + item.subtotal, 0);
    
    console.log(`   - Total: ${carritoCompras.length} items, ${totalAsientos} asientos, S/ ${totalPrecio.toFixed(2)}`);
    
    // Actualizar badge del carrito (si existe)
    const badgeCarrito = document.getElementById('badge-carrito');
    console.log('   - Badge encontrado:', !!badgeCarrito);
    if (badgeCarrito) {
        badgeCarrito.textContent = totalAsientos;
        badgeCarrito.style.display = totalAsientos > 0 ? 'inline-block' : 'none';
        console.log('   - Badge actualizado:', badgeCarrito.textContent);
    }
    
    // Actualizar lista del carrito (si existe)
    actualizarListaCarrito();
}

/**
 * Actualiza la lista visual del carrito
 */
function actualizarListaCarrito() {
    console.log('📝 actualizarListaCarrito()');
    const contenedorCarrito = document.getElementById('lista-carrito');
    console.log('   - Contenedor encontrado:', !!contenedorCarrito);
    
    if (!contenedorCarrito) {
        console.error('   ❌ No se encontró el elemento con id "lista-carrito"');
        return;
    }
    
    if (carritoCompras.length === 0) {
        contenedorCarrito.innerHTML = '<p class="text-muted text-center">No hay items en el carrito</p>';
        console.log('   - Carrito vacío, mostrando mensaje');
        return;
    }
    
    let html = '';
    carritoCompras.forEach((item, index) => {
        html += `
            <div class="card mb-2" data-index="${index}">
                <div class="card-body p-2">
                    <div class="d-flex justify-content-between align-items-start">
                        <div class="flex-grow-1">
                            <small class="text-muted">${item.fecha} - ${item.hora_salida}</small>
                            <div><strong>${item.origen} → ${item.destino}</strong></div>
                            <small>Bus: ${item.placa} (${item.categoria})</small><br>
                            <small>Asientos: ${item.asientos.map(a => a.numero || a.id || a).join(', ')}</small>
                            <div class="mt-1">
                                <strong class="text-success">S/ ${item.subtotal.toFixed(2)}</strong>
                                <small class="text-muted">(${item.asientos.length} × S/ ${item.precio_unitario.toFixed(2)})</small>
                            </div>
                        </div>
                        <button class="btn btn-sm btn-danger" onclick="eliminarItemCarrito(${index})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    contenedorCarrito.innerHTML = html;
}

/**
 * Elimina un item del carrito
 */
function eliminarItemCarrito(index) {
    if (confirm('¿Eliminar esta selección del carrito?')) {
        console.log(`🗑️ Eliminando item ${index} del carrito`);
        carritoCompras.splice(index, 1);
        localStorage.setItem('carritoViaPerú', JSON.stringify(carritoCompras));
        actualizarVisualizacionCarrito();
        mostrarNotificacion('Item eliminado del carrito');
        
        // Verificar si se debe mostrar/ocultar botón de vuelta
        verificarYMostrarBotonVuelta();
    }
}

/**
 * Vacía todo el carrito
 */
function vaciarCarrito() {
    if (carritoCompras.length === 0) return;
    
    if (confirm('¿Vaciar todo el carrito?')) {
        console.log('🗑️ Vaciando carrito completo');
        carritoCompras = [];
        localStorage.removeItem('carritoViaPerú');
        actualizarVisualizacionCarrito();
        mostrarNotificacion('Carrito vaciado');
        
        // Verificar si se debe mostrar botón de vuelta
        verificarYMostrarBotonVuelta();
    }
}

/**
 * Obtiene el carrito completo para proceder al pago
 */
function obtenerCarritoParaPago() {
    if (carritoCompras.length === 0) {
        alert('El carrito está vacío');
        return null;
    }
    
    return {
        items: carritoCompras,
        total_asientos: carritoCompras.reduce((sum, item) => sum + item.asientos.length, 0),
        total_precio: carritoCompras.reduce((sum, item) => sum + item.subtotal, 0)
    };
}

/**
 * Muestra una notificación temporal
 */
function mostrarNotificacion(mensaje) {
    // Crear notificación
    const notif = document.createElement('div');
    notif.className = 'alert alert-success position-fixed top-0 start-50 translate-middle-x mt-3';
    notif.style.zIndex = '9999';
    notif.style.minWidth = '300px';
    notif.textContent = mensaje;
    
    document.body.appendChild(notif);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notif.remove();
    }, 3000);
}

/**
 * Restaura el carrito desde localStorage al cargar la página
 */
function restaurarCarrito() {
    const carritoGuardado = localStorage.getItem('carritoViaPerú');
    if (carritoGuardado) {
        try {
            carritoCompras = JSON.parse(carritoGuardado);
            console.log(`🛒 Carrito restaurado: ${carritoCompras.length} items`);
            actualizarVisualizacionCarrito();
            
            // Verificar si debe mostrar el botón de vuelta
            verificarYMostrarBotonVuelta();
        } catch (e) {
            console.error('Error al restaurar carrito:', e);
            localStorage.removeItem('carritoViaPerú');
        }
    }
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    restaurarCarrito();
    
    // También verificar al cargar (en caso de que no haya carrito guardado)
    setTimeout(() => {
        verificarYMostrarBotonVuelta();
    }, 500);
});
