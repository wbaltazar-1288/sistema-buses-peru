/**
 * Gestión del resumen de compra (cantidad de asientos y precio total)
 */

// Variables globales accesibles desde otros scripts
window.precioUnitario = 0;
window.asientosSeleccionados = [];

// Referencias locales
let precioUnitario = window.precioUnitario;
let asientosSeleccionados = window.asientosSeleccionados;

/**
 * Obtiene el precio de la ruta actual desde el backend
 */
async function obtenerPrecioRuta(rutaId, categoria) {
    try {
        const response = await fetch(`../backend/api/getPrecio.php?ruta_id=${rutaId}&categoria=${categoria}`);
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
    console.log('📊 actualizarResumenCompra() llamada');
    console.log('   - Precio unitario: S/', precioUnitario);
    console.log('   - Asientos seleccionados:', asientosSeleccionados);
    
    const cantidadElement = document.getElementById('cantidad-asientos');
    const precioTotalElement = document.getElementById('precio-total');
    const precioUnitarioElement = document.getElementById('precio-unitario');
    const precioUnitarioContainer = document.getElementById('precio-unitario-container');
    
    if (!cantidadElement || !precioTotalElement) {
        console.error('❌ Elementos DOM no encontrados');
        return;
    }
    
    const cantidad = asientosSeleccionados.length;
    const precioTotal = precioUnitario * cantidad;
    
    console.log(`   ✓ Cálculo: ${cantidad} × S/ ${precioUnitario} = S/ ${precioTotal.toFixed(2)}`);
    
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
    if (!window.asientosSeleccionados.includes(numeroAsiento)) {
        window.asientosSeleccionados.push(numeroAsiento);
        asientosSeleccionados = window.asientosSeleccionados;
        // Sincronizar precio unitario antes de actualizar resumen
        precioUnitario = window.precioUnitario;
        actualizarResumenCompra();
        if (typeof iniciarTemporizadorReserva === 'function') {
            iniciarTemporizadorReserva();
        }
    }
}

function quitarAsientoSeleccionado(numeroAsiento) {
    window.asientosSeleccionados = window.asientosSeleccionados.filter(a => a !== numeroAsiento);
    asientosSeleccionados = window.asientosSeleccionados;
    // Sincronizar precio unitario antes de actualizar resumen
    precioUnitario = window.precioUnitario;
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
    console.log(`   🔗 URL: ../backend/api/getPrecio.php?ruta_id=${rutaId}&categoria=${encodeURIComponent(categoria)}`);
    
    // NO limpiar selección previa - permitir múltiples selecciones
    // Solo limpiar el precio anterior
    
    // Obtener precio de la ruta
    const precio = await obtenerPrecioRuta(rutaId, categoria);
    console.log(`   💰 Precio recibido: S/ ${precio}`);
    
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
