/**
 * Gestión del resumen de compra (cantidad de asientos y precio total)
 */

// Variables globales accesibles desde otros scripts
window.precioUnitario = 0;
window.asientosSeleccionados = [];

/**
 * Obtiene el precio de la ruta actual desde el backend
 */
async function obtenerPrecioRuta(rutaId, categoria) {
    try {
        // Obtener el ángulo según el piso seleccionado
        let angulo = 0;
        if (window.busActual) {
            // Si tienes una variable global para el piso actual, úsala aquí
            if (window.pisoActual === 2) {
                angulo = parseInt(window.busActual.angulo_reclinacion_segundo_piso);
            } else {
                angulo = parseInt(window.busActual.angulo_reclinacion_primer_piso);
            }
        }
        const response = await fetch(`../backend/api/getPrecio.php?ruta_id=${rutaId}&categoria=${categoria}&angulo=${angulo}`);
        const data = await response.json();
        
        if (data.success) {
            precioUnitario = data.precio;
            window.precioUnitario = precioUnitario; // Sincronizar con global
            console.log(`💰 Precio obtenido: S/ ${precioUnitario} (${categoria})`);
            return precioUnitario;
        } else {
            console.error('❌ Error al obtener precio:', data.message);
            precioUnitario = 0;
            window.precioUnitario = 0; // Sincronizar con global
            return 0;
        }
    } catch (error) {
        console.error('❌ Error en obtenerPrecioRuta:', error);
        precioUnitario = 0;
        window.precioUnitario = 0; // Sincronizar con global
        return 0;
    }
}

/**
 * Actualiza el resumen visual (cantidad y precio total)
 */
function actualizarResumenCompra() {
    const todos = window.asientosSeleccionados;
    console.log('📊 actualizarResumenCompra() llamada');
    console.log('   - Asientos seleccionados:', todos);
    const cantidadElement = document.getElementById('cantidad-asientos');
    const precioTotalElement = document.getElementById('precio-total');
    const precioUnitarioElement = document.getElementById('precio-unitario');
    const precioUnitarioContainer = document.getElementById('precio-unitario-container');
    if (!cantidadElement || !precioTotalElement) {
        console.error('❌ Elementos DOM no encontrados');
        return;
    }
    const cantidad = todos.length;
    const precioTotal = todos.reduce((sum, a) => sum + (a.precioUnitario || 0), 0);
    console.log(`   ✓ Cálculo: ${cantidad} asientos, total = S/ ${precioTotal.toFixed(2)}`);
    
    // Actualizar cantidad con animación
    if (cantidadElement) {
        cantidadElement.style.transform = 'scale(1.2)';
        cantidadElement.textContent = cantidad;
        setTimeout(() => {
            cantidadElement.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Actualizar precio total con animación
    if (precioTotalElement) {
        precioTotalElement.style.transform = 'scale(1.2)';
        precioTotalElement.textContent = precioTotal.toFixed(2);
        setTimeout(() => {
            precioTotalElement.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Mostrar precio unitario si hay asientos seleccionados
    if (precioUnitarioContainer && precioUnitarioElement) {
        if (cantidad > 0) {
            precioUnitarioContainer.classList.remove('d-none');
            precioUnitarioElement.textContent = precioUnitario.toFixed(2);
        } else {
            precioUnitarioContainer.classList.add('d-none');
        }
    }
    
    console.log(`📊 Resumen actualizado: ${cantidad} asiento(s) x S/ ${precioUnitario} = S/ ${precioTotal.toFixed(2)}`);
}

/**
 * Agrega un asiento a la selección
 */
function agregarAsientoSeleccionado(numeroAsiento) {
    // Determina el piso actual basado en el botón activo
    const activeBtn = document.querySelector('.floor-btn.active');
    const activeBtnId = activeBtn ? activeBtn.id : null;
    let piso = 1; // Default
    
    if (activeBtnId === "floor1-btn") {
        piso = 1;
    } else if (activeBtnId === "floor2-btn") {
        piso = 2;
    }
    
    // Verifica si el asiento ya está en la lista considerando número y piso
    if (!window.asientosSeleccionados.some(a => a.numero === numeroAsiento && a.piso === piso)) {
        // Obtener datos del bus actual
        let categoria = window.busActual ? window.busActual.categoria : '';
        let angulo = piso === 2 ? parseInt(window.busActual.angulo_reclinacion_segundo_piso) : parseInt(window.busActual.angulo_reclinacion_primer_piso);
        let rutaId = document.getElementById('ruta_id') ? document.getElementById('ruta_id').value : '';
        // Consultar el precio unitario exacto desde el backend

console.log('estoy en el piso '+piso);
        console.log('datos'  + ' c:'+categoria+' a:'+angulo)
        fetch(`../backend/api/getPrecio.php?ruta_id=${rutaId}&categoria=${encodeURIComponent(categoria)}&angulo=${angulo}`)
            .then(response => response.json())
            .then(data => {
                let precioUnitarioAsiento = (data.success && data.precio) ? data.precio : 0;
                let asientoObj = { numero: numeroAsiento, piso, categoria, angulo, precioUnitario: precioUnitarioAsiento };
                window.asientosSeleccionados.push(asientoObj);
                asientosSeleccionados = window.asientosSeleccionados;
                actualizarResumenCompra();
                if (typeof iniciarTemporizadorReserva === 'function') {
                    iniciarTemporizadorReserva();
                }
            });
    }
}

function quitarAsientoSeleccionado(numeroAsiento) {
    // Determina el piso actual basado en el botón activo
    const activeBtn = document.querySelector('.floor-btn.active');
    const activeBtnId = activeBtn ? activeBtn.id : null;
    let piso = 1; // Default
    
    if (activeBtnId === "floor1-btn") {
        piso = 1;
    } else if (activeBtnId === "floor2-btn") {
        piso = 2;
    }
    
    window.asientosSeleccionados = window.asientosSeleccionados.filter(a => !(a.numero === numeroAsiento && a.piso === piso));
    asientosSeleccionados = window.asientosSeleccionados;
    actualizarResumenCompra();
    if (typeof iniciarTemporizadorReserva === 'function') {
        iniciarTemporizadorReserva();
    }
}

/**
 * Limpia todos los asientos seleccionados
 */
function limpiarSeleccion() {
    asientosSeleccionados = [];
    window.asientosSeleccionados = []; // Sincronizar con global
    actualizarResumenCompra();
}

/**
 * Obtiene la lista de asientos seleccionados
 */
function getAsientosSeleccionados() {
    return asientosSeleccionados;
}

/**
 * Obtiene el precio total actual
 */
function getPrecioTotal() {
    return precioUnitario * asientosSeleccionados.length;
}

/**
 * Inicializa el resumen cuando se carga un bus
 */
async function inicializarResumenCompra(rutaId, categoria) {
    console.log('\n🔄 ===== INICIALIZANDO RESUMEN DE COMPRA =====');
    console.log(`   📍 Ruta ID: ${rutaId}`);
    console.log(`   🎫 Categoría: "${categoria}"`);
    // Determinar el ángulo correcto según el piso seleccionado
    let angulo = 0;
    if (window.busActual) {
        if (window.pisoActual === 2) {
            angulo = parseInt(window.busActual.angulo_reclinacion_segundo_piso);
        } else {
            angulo = parseInt(window.busActual.angulo_reclinacion_primer_piso);
        }
    }
    console.log(`   🔗 URL: ../backend/api/getPrecio.php?ruta_id=${rutaId}&categoria=${encodeURIComponent(categoria)}&angulo=${angulo}`);
    // Obtener precio de la ruta con el ángulo correcto
    const response = await fetch(`../backend/api/getPrecio.php?ruta_id=${rutaId}&categoria=${encodeURIComponent(categoria)}&angulo=${angulo}`);
    const data = await response.json();
    let precio = 0;
    if (data.success) {
        precio = data.precio;
        window.precioUnitario = precio;
        console.log(`   💰 Precio recibido: S/ ${precio}`);
    } else {
        window.precioUnitario = 0;
        console.error('❌ Error al obtener precio:', data.message);
    }
    // Actualizar visual
    actualizarResumenCompra();
    console.log('✅ Inicialización completada\n');
}

// Agregar transiciones suaves a los números
document.addEventListener('DOMContentLoaded', function() {
    const cantidadElement = document.getElementById('cantidad-asientos');
    const precioTotalElement = document.getElementById('precio-total');
    
    if (cantidadElement) {
        cantidadElement.style.transition = 'transform 0.2s ease';
    }
    
    if (precioTotalElement) {
        precioTotalElement.parentElement.style.transition = 'transform 0.2s ease';
    }
});
