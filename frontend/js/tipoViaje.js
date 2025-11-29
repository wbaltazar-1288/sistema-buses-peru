// Gestión del indicador de tipo de viaje (IDA/VUELTA)

const TipoViaje = {
    IDA: 'IDA',
    VUELTA: 'VUELTA'
};

let tipoViajeActual = TipoViaje.IDA;

/**
 * Actualiza el indicador visual del tipo de viaje
 * @param {string} tipo - 'IDA' o 'VUELTA'
 * @param {object} infoRuta - Información de la ruta (origen, destino, fecha)
 */
function actualizarIndicadorViaje(tipo, infoRuta = {}) {
    const indicator = document.getElementById('tipo-viaje-indicator');
    const textoElement = document.getElementById('tipo-viaje-texto');
    const descripcionElement = document.getElementById('tipo-viaje-descripcion');
    const iconElement = indicator.querySelector('i');
    
    tipoViajeActual = tipo;
    
    if (tipo === TipoViaje.VUELTA) {
        // Estilo para VUELTA
        indicator.classList.add('viaje-vuelta');
        iconElement.className = 'bi bi-arrow-left-circle fs-3 me-3';
        textoElement.textContent = 'VIAJE DE VUELTA';
        descripcionElement.textContent = infoRuta.descripcion || 
            'Ahora selecciona tus asientos para el viaje de regreso';
        
    } else {
        // Estilo para IDA
        indicator.classList.remove('viaje-vuelta');
        iconElement.className = 'bi bi-arrow-right-circle fs-3 me-3';
        textoElement.textContent = 'VIAJE DE IDA';
        descripcionElement.textContent = infoRuta.descripcion || 
            'Selecciona tus asientos y completa los datos de los pasajeros';
    }
    
    // Animar el cambio
    indicator.style.animation = 'none';
    setTimeout(() => {
        indicator.style.animation = 'slideInDown 0.5s ease-out';
    }, 10);
}

/**
 * Obtiene el tipo de viaje actual
 * @returns {string} 'IDA' o 'VUELTA'
 */
function getTipoViajeActual() {
    return tipoViajeActual;
}

// Hacer la función global
window.getTipoViajeActual = getTipoViajeActual;

/**
 * Verifica si hay fecha de retorno en la URL
 * @returns {boolean}
 */
function tieneViajeDeVuelta() {
    const urlParams = new URLSearchParams(window.location.search);
    const fechaRetorno = urlParams.get('fecha_retorno');
    return fechaRetorno !== null && fechaRetorno !== '';
}

window.tieneViajeDeVuelta = tieneViajeDeVuelta;

/**
 * Inicializa el indicador basándose en los parámetros de la URL
 */
function inicializarIndicadorViaje() {
    const urlParams = new URLSearchParams(window.location.search);
    const origen = urlParams.get('origen') || '';
    const destino = urlParams.get('destino') || '';
    const tipo = urlParams.get('tipo') || 'ida'; // 'ida' o 'vuelta'
    
    const infoRuta = {
        descripcion: `${origen} → ${destino} | Selecciona tus asientos`
    };
    
    // Si el tipo es 'vuelta', inicializar como VUELTA
    if (tipo.toLowerCase() === 'vuelta') {
        actualizarIndicadorViaje(TipoViaje.VUELTA, infoRuta);
    } else {
        actualizarIndicadorViaje(TipoViaje.IDA, infoRuta);
    }
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', inicializarIndicadorViaje);
