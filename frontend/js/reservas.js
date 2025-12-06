  // Log de depuración para ver cómo se asigna la letra de fila
 // console.log(`Asiento ${numero}: yPercent=${yPercent}, fila='${letraFila}', identificador='${identificadorAsiento}'`);
// Variables globales para el bus actual
let busActual = null;
window.busActual = null; // Hacer accesible desde otros scripts
let asientosOcupados = [];
let pisoActual = 2; // Por defecto mostrar piso 2

// Generar asientos del bus dinámicamente según la configuración del bus
function generarAsientos(numAsientos, asientosOcupados = [], esPrimerPiso = false) {
  const container = document.getElementById('seatsContainer');
  
  // Usar siempre la imagen del bus
  let imagenBus = 'img/bs-Photoroom.png';
  
  // Obtener el ángulo de reclinación del piso actual
  const anguloReclinacion = esPrimerPiso ? busActual?.angulo_reclinacion_primer_piso : busActual?.angulo_reclinacion_segundo_piso;
  
  console.log(`📊 Categoría: ${busActual?.categoria}, Asientos: ${numAsientos}, Piso: ${esPrimerPiso ? '1' : '2'}, Reclinación: ${anguloReclinacion}°, Imagen: ${imagenBus}`);
  
  container.innerHTML = `<img src="${imagenBus}" alt="Bus" class="bus-image">`;
  
  if (esPrimerPiso) {
    window.pisoActual = 1;
    // CONFIGURACIÓN ESPECIAL PARA PRIMER PISO
    generarAsientosPrimerPiso(container, numAsientos, asientosOcupados, anguloReclinacion);
  } else {
    window.pisoActual = 2;
    // CONFIGURACIÓN PARA SEGUNDO PISO
    generarAsientosSegundoPiso(container, numAsientos, asientosOcupados, anguloReclinacion);
  }
  
  // Restaurar visualmente los asientos seleccionados
  restaurarAsientosSeleccionados();
  
  console.log(`✓ ${numAsientos} asientos generados (${asientosOcupados.length} ocupados) - ${esPrimerPiso ? 'PISO 1' : 'PISO 2'}`);
}

// Generar asientos del PRIMER PISO (más espaciados, centrados)
function generarAsientosPrimerPiso(container, numAsientos, asientosOcupados, anguloReclinacion) {
  // Verificar si el ángulo de reclinación es 140° (estilo económico)
  const esEstilo140 = parseInt(anguloReclinacion) === 140;
  
  console.log(`🎯 generarAsientosPrimerPiso - NumAsientos: ${numAsientos}, Reclinación: ${anguloReclinacion}° (${typeof anguloReclinacion}), Estilo140: ${esEstilo140}`);
  
  if (esEstilo140) {
    // DISTRIBUCIÓN DINÁMICA PARA ECONÓMICO (4 filas horizontales)
    // Numeración de atrás hacia adelante, columnas del fondo siempre completas
    const asientosPorColumna = 4;
    const columnasCompletas = Math.floor(numAsientos / asientosPorColumna);
    const asientosRestantes = numAsientos % asientosPorColumna;
    const totalColumnas = columnasCompletas + (asientosRestantes > 0 ? 1 : 0);
    
    // Posiciones verticales para las 4 filas (pegadas a bordes y con pasillo central)
    const filas = [18, 40, 60, 82]; // Fila 1 y 4 pegadas a bordes, más separación entre filas
    
    // Calcular distribución horizontal uniforme con más separación entre columnas
    const inicioX = 22;
    const finX = 88;
    const espacioHorizontal = (finX - inicioX) / (totalColumnas - 1);
    
    let asientoNum = 1;
    
    // Generar asientos por columna (de adelante hacia atrás)
    for (let col = 0; col < totalColumnas; col++) {
      const xPos = inicioX + (col * espacioHorizontal);
      
      // Si es la primera columna y hay asientos restantes, llenarlos desde abajo
      if (col === 0 && asientosRestantes > 0) {
        // Llenar desde las últimas filas (abajo) según asientos restantes
        const inicioFila = 4 - asientosRestantes; // Si son 2 restantes, empezar en fila 2 (índice 2)
        for (let fila = inicioFila; fila < 4; fila++) {
          crearAsiento(container, asientoNum++, xPos, filas[fila], asientosOcupados, anguloReclinacion);
        }
      } else {
        // Columnas completas con 4 asientos
        for (let fila = 0; fila < filas.length; fila++) {
          crearAsiento(container, asientoNum++, xPos, filas[fila], asientosOcupados, anguloReclinacion);
        }
      }
    }
    
    console.log(`✓ Estilo 140°: ${numAsientos} asientos - ${asientosRestantes} adelante + ${columnasCompletas} columnas completas atrás`);
  } else if (parseInt(anguloReclinacion) === 160) {
    // DISTRIBUCIÓN ESPECIAL PARA PISO 1 - 160° (con pasillo central marcado)
    const columnas = Math.ceil(numAsientos / 4);
    
    // Posiciones verticales con mayor separación y pasillo central
    const filaSuperior = [18, 38]; // Fila superior pegada a ventana, mayor separación
    const filaInferior = [62, 82]; // Fila inferior pegada a ventana, mayor separación
    
    // Más centrado horizontalmente, dejando espacio adelante para escalera
    const inicioX = 35; // Empieza más hacia el centro
    const espacioColumna = 14; // Más espacio entre columnas (asientos cama/semicama)
    
    let asientoNum = 1;
    
    for (let col = 0; col < columnas; col++) {
      const xPos = inicioX + (col * espacioColumna);
      
      // Crear 4 asientos por columna con pasillo central más amplio
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[1], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[1], asientosOcupados, anguloReclinacion);
      }
    }
    
    console.log(`✓ Piso 1 - 160°: ${numAsientos} asientos con pasillo central amplio`);
  } else if (parseInt(anguloReclinacion) === 180) {
    // DISTRIBUCIÓN ESPECIAL PARA PISO 1 - 180° (VIP - misma distribución que 160° pero con sillon_3)
    const columnas = Math.ceil(numAsientos / 4);
    
    // Posiciones verticales con mayor separación y pasillo central (igual que 160°)
    const filaSuperior = [18, 38]; // Fila superior pegada a ventana, mayor separación
    const filaInferior = [62, 82]; // Fila inferior pegada a ventana, mayor separación
    
    // Más centrado horizontalmente, dejando espacio adelante para escalera
    const inicioX = 35; // Empieza más hacia el centro
    const espacioColumna = 14; // Más espacio entre columnas (asientos cama VIP)
    
    let asientoNum = 1;
    
    for (let col = 0; col < columnas; col++) {
      const xPos = inicioX + (col * espacioColumna);
      
      // Crear 4 asientos por columna con pasillo central más amplio
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[1], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[1], asientosOcupados, anguloReclinacion);
      }
    }
    
    console.log(`✓ Piso 1 - 180° (VIP): ${numAsientos} asientos con pasillo central amplio`);
  } else {
    // DISTRIBUCIÓN NORMAL para otros ángulos
    const columnas = Math.ceil(numAsientos / 4);
    
    // Posiciones más centradas y espaciadas
    const filaSuperior = [30, 45]; // Más hacia el centro verticalmente
    const filaInferior = [55, 70];
    
    // Más centrado horizontalmente, dejando espacio adelante para escalera
    const inicioX = 35; // Empieza más hacia el centro
    const espacioColumna = 14; // Más espacio entre columnas (asientos cama/semicama)
    
    let asientoNum = 1;
    
    for (let col = 0; col < columnas; col++) {
      const xPos = inicioX + (col * espacioColumna);
      
      // Crear 4 asientos por columna
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[1], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[1], asientosOcupados, anguloReclinacion);
      }
    }
  }
  
  // Agregar ícono de escalera en la parte delantera
  agregarEscalera(container, anguloReclinacion);
  
  // Agregar volante del chofer
  agregarVolante(container);
  
  // Agregar baño solo si el bus tiene 2 pisos (primer piso)
  if (busActual && parseInt(busActual.pisos) === 2) {
    console.log('🚽 Agregando baño - Bus de 2 pisos detectado');
    agregarBano(container);
  }
}

// Generar asientos del SEGUNDO PISO
function generarAsientosSegundoPiso(container, numAsientos, asientosOcupados, anguloReclinacion) {
  // Verificar si el ángulo de reclinación es 140° (estilo económico)
  const esEstilo140 = parseInt(anguloReclinacion) === 140;
  
  console.log(`🎯 generarAsientosSegundoPiso - NumAsientos: ${numAsientos}, Reclinación: ${anguloReclinacion}° (${typeof anguloReclinacion}), Estilo140: ${esEstilo140}`);
  
  if (esEstilo140) {
    // DISTRIBUCIÓN DINÁMICA PARA 140° (4 filas horizontales)
    const asientosPorColumna = 4;
    const columnasCompletas = Math.floor(numAsientos / asientosPorColumna);
    const asientosRestantes = numAsientos % asientosPorColumna;
    const totalColumnas = columnasCompletas + (asientosRestantes > 0 ? 1 : 0);
    
    // Posiciones verticales para las 4 filas
    const filas = [18, 40, 60, 82];
    
    // Calcular distribución horizontal uniforme
    const inicioX = 22;
    const finX = 88;
    const espacioHorizontal = (finX - inicioX) / (totalColumnas - 1);
    
    let asientoNum = 1;
    
    // Generar asientos por columna (de adelante hacia atrás)
    for (let col = 0; col < totalColumnas; col++) {
      const xPos = inicioX + (col * espacioHorizontal);
      
      // Si es la primera columna y hay asientos restantes, llenarlos desde abajo
      if (col === 0 && asientosRestantes > 0) {
        const inicioFila = 4 - asientosRestantes;
        for (let fila = inicioFila; fila < 4; fila++) {
          crearAsiento(container, asientoNum++, xPos, filas[fila], asientosOcupados, anguloReclinacion);
        }
      } else {
        // Columnas completas con 4 asientos
        for (let fila = 0; fila < filas.length; fila++) {
          crearAsiento(container, asientoNum++, xPos, filas[fila], asientosOcupados, anguloReclinacion);
        }
      }
    }
    
    console.log(`✓ Piso 2 Estilo 140°: ${numAsientos} asientos - ${asientosRestantes} adelante + ${columnasCompletas} columnas completas atrás`);
    
    // Agregar escalera en piso 2
    agregarEscalera(container, anguloReclinacion);
  } else if (parseInt(anguloReclinacion) === 160) {
    // DISTRIBUCIÓN ESPECIAL PARA PISO 2 - 160° (más hacia atrás)
    const columnas = Math.ceil(numAsientos / 4);
    
    const filaSuperior = [20, 40];
    const filaInferior = [60, 80];
    const inicioX = 18; // Movido más hacia atrás (antes era 10)
    const espacioColumna = 75 / columnas; // Rango más corto para compensar
    
    let asientoNum = 1;
    
    for (let col = 0; col < columnas; col++) {
      const xPos = inicioX + (col * espacioColumna);
      
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[1], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[1], asientosOcupados, anguloReclinacion);
      }
    }
    
    console.log(`✓ Piso 2 - 160°: ${numAsientos} asientos distribuidos más hacia atrás`);
    
    // Agregar escalera en piso 2
    agregarEscalera(container, anguloReclinacion);
  } else {
    // DISTRIBUCIÓN NORMAL para otros ángulos (180° u otros)
    const columnas = Math.ceil(numAsientos / 4);
    
    const filaSuperior = [20, 40];
    const filaInferior = [60, 80];
    const inicioX = 10;
    const espacioColumna = 80 / columnas;
    
    let asientoNum = 1;
    
    for (let col = 0; col < columnas; col++) {
      const xPos = inicioX + (col * espacioColumna);
      
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaSuperior[1], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[0], asientosOcupados, anguloReclinacion);
      }
      if (asientoNum <= numAsientos) {
        crearAsiento(container, asientoNum++, xPos, filaInferior[1], asientosOcupados, anguloReclinacion);
      }
    }
    
    // Agregar escalera en piso 2
    agregarEscalera(container, anguloReclinacion);
  }
}

// Agregar ícono de escalera (puerta/entrada)
function agregarEscalera(container, anguloReclinacion = null) {
  const escalera = document.createElement('div');
  escalera.className = 'escalera-icon';
  escalera.title = 'Escalera/Entrada';
  escalera.style.position = 'absolute';
  
  // Si es VIP (180° o categoría VIP), mover la escalera más adelante para evitar que cubra asientos
  const angulo = parseInt(anguloReclinacion);
  const categoriaVIP = busActual && (busActual.categoria === 'VIP' || busActual.categoria === 'Vip');
  const esVIP = angulo === 180 || categoriaVIP;
  escalera.style.left = esVIP ? '12%' : '15%'; // Misma distancia que el volante para VIP
  escalera.style.top = '20%';
  
  escalera.style.transform = 'translate(-50%, -50%)';
  escalera.style.width = '35px';
  escalera.style.height = '35px';
  escalera.style.display = 'flex';
  escalera.style.alignItems = 'center';
  escalera.style.justifyContent = 'center';
  escalera.style.color = '#6c757d';
  escalera.style.backgroundColor = '#f8f9fa';
  escalera.style.border = '2px solid #6c757d';
  escalera.style.borderRadius = '5px';
  escalera.style.zIndex = '5';
  escalera.style.opacity = '0.8';
  
  const icon = document.createElement('span');
  icon.className = 'material-icons';
  icon.textContent = 'stairs';
  icon.style.fontSize = '28px';
  icon.style.lineHeight = '1';
  
  escalera.appendChild(icon);
  container.appendChild(escalera);
}

// Agregar volante del chofer
function agregarVolante(container) {
  const volante = document.createElement('div');
  volante.className = 'volante-icon';
  volante.title = 'Conductor';
  volante.style.position = 'absolute';
  volante.style.left = '12%';
  volante.style.top = '72%';
  volante.style.transform = 'translate(-50%, -50%)';
  volante.style.width = '35px';
  volante.style.height = '35px';
  volante.style.display = 'flex';
  volante.style.alignItems = 'center';
  volante.style.justifyContent = 'center';
  volante.style.borderRadius = '5px';
  volante.style.zIndex = '5';
  volante.style.overflow = 'hidden';
  
  const img = document.createElement('img');
  img.src = 'img/volante.png';
  img.alt = 'Volante';
  img.style.width = '100%';
  img.style.height = '100%';
  img.style.objectFit = 'contain';
  img.style.transform = 'rotate(-90deg)';
  
  volante.appendChild(img);
  container.appendChild(volante);
}

// Agregar ícono de baño (para buses de 2 pisos)
function agregarBano(container) {
  const bano = document.createElement('div');
  bano.className = 'bano-icon';
  bano.title = 'Baño';
  bano.style.position = 'absolute';
  bano.style.left = '88%'; // Al fondo del bus
  bano.style.top = '72%'; // Lado derecho, más separado del borde
  bano.style.transform = 'translate(-50%, -50%)';
  bano.style.width = '35px'; // Mismo tamaño que los asientos
  bano.style.height = '35px';
  bano.style.display = 'flex';
  bano.style.alignItems = 'center';
  bano.style.justifyContent = 'center';
  bano.style.backgroundColor = '#f8f9fa';
  bano.style.border = '2px solid #6c757d';
  bano.style.borderRadius = '5px';
  bano.style.zIndex = '5';
  bano.style.overflow = 'hidden';
  
  const img = document.createElement('img');
  img.src = 'img/toilet.png';
  img.alt = 'Baño';
  img.style.width = '80%';
  img.style.height = '80%';
  img.style.objectFit = 'contain';
  
  bano.appendChild(img);
  container.appendChild(bano);
}

function crearAsiento(container, numero, xPercent, yPercent, asientosOcupados = [], anguloReclinacion = null) {
  const seat = document.createElement('div');
  seat.className = 'seat';
  // Identificador estándar: P1-01, P2-01, etc.
  let piso = 2;
  if (typeof window.pisoActual !== 'undefined') {
    piso = window.pisoActual;
  } else if (container && container.dataset && container.dataset.piso) {
    piso = parseInt(container.dataset.piso) || 2;
  }
  const numAsientoStr = numero.toString().padStart(2, '0');
  const identificadorAsiento = `P${piso}-${numAsientoStr}`;
  seat.textContent = numero; // Visualmente sigue mostrando el número
  seat.dataset.asiento = identificadorAsiento; // Para selección y guardado
  seat.style.left = xPercent + '%';
  seat.style.top = yPercent + '%';
  seat.style.transform = 'translate(-50%, -50%)';
  
  const angulo = parseInt(anguloReclinacion);
  
  // Aplicar estilo según el ángulo de reclinación
  if (angulo === 140) {
    // Estilo para 140° - Económico
    seat.style.border = 'none';
    seat.style.background = 'transparent';
    seat.style.backgroundImage = 'url(img/sillon_1.png)';
    seat.style.backgroundSize = '80% 80%';
    seat.style.backgroundRepeat = 'no-repeat';
    seat.style.backgroundPosition = 'center';
    seat.style.color = '#000';
    seat.style.fontWeight = 'bold';
    seat.style.fontSize = '11px';
    seat.style.textAlign = 'left';
    seat.style.paddingLeft = '3px';
  } else if (angulo === 160) {
    // Estilo para 160° - Semicama/Comfort
    seat.style.border = 'none';
    seat.style.background = 'transparent';
    seat.style.backgroundImage = 'url(img/sillon_2.png)';
    seat.style.backgroundSize = '80% 80%';
    seat.style.backgroundRepeat = 'no-repeat';
    seat.style.backgroundPosition = 'center';
    seat.style.color = '#000';
    seat.style.fontWeight = 'bold';
    seat.style.fontSize = '11px';
    seat.style.textAlign = 'left';
    seat.style.paddingLeft = '3px';
  } else if (angulo === 180) {
    // Estilo para 180° - VIP/Cama
    seat.style.border = 'none';
    seat.style.background = 'transparent';
    seat.style.backgroundImage = 'url(img/sillon_3.png)';
    seat.style.backgroundSize = '80% 80%';
    seat.style.backgroundRepeat = 'no-repeat';
    seat.style.backgroundPosition = 'center';
    seat.style.color = '#000';
    seat.style.fontWeight = 'bold';
    seat.style.fontSize = '11px';
    seat.style.textAlign = 'left';
    seat.style.paddingLeft = '3px';
  }
  
  // Marcar asientos ocupados desde la base de datos
  if (asientosOcupados.includes(numero.toString()) || asientosOcupados.includes(numero)) {
    seat.classList.add('ocupado');
    // Aplicar color rojo transparente para ocupados
    if (angulo === 140 || angulo === 160 || angulo === 180) {
      seat.style.backgroundColor = 'rgba(220, 53, 69, 0.35)'; // Rojo transparente
    }
  }
  
  seat.addEventListener('click', function() {
    if (this.classList.contains('ocupado')) return;
    
    const tieneImagen = angulo === 140 || angulo === 160 || angulo === 180;
    const numeroAsiento = this.dataset.asiento;
    
    // Alternar selección (permitir múltiples asientos)
    if (this.classList.contains('seleccionado')) {
      this.classList.remove('seleccionado');
      // Volver a transparente (disponible)
      if (tieneImagen) {
        this.style.backgroundColor = 'transparent';
      }
      // Quitar del resumen
      if (typeof quitarAsientoSeleccionado === 'function') {
        quitarAsientoSeleccionado(numeroAsiento);
      }
    } else {
      this.classList.add('seleccionado');
      // Aplicar color azul transparente (seleccionado)
      if (tieneImagen) {
        this.style.backgroundColor = 'rgba(13, 110, 253, 0.38)';
      }
      // Agregar al resumen
      if (typeof agregarAsientoSeleccionado === 'function') {
        agregarAsientoSeleccionado(numeroAsiento);
      }
    }
    
    // Actualizar campo con todos los asientos seleccionados
    const asientosSeleccionados = Array.from(document.querySelectorAll('.seat.seleccionado'))
      .map(s => s.dataset.asiento)
      .join(',');
    document.getElementById('asiento_seleccionado').value = asientosSeleccionados;
    
    // Iniciar o reiniciar temporizador al seleccionar/quitar asientos
    iniciarTemporizadorReserva();
  });
  
  container.appendChild(seat);
}

// === TEMPORIZADOR DE RESERVA ===
let temporizadorInterval = null;
let tiempoRestante = 600; // 10 minutos en segundos

function iniciarTemporizadorReserva() {
  clearInterval(temporizadorInterval);
  tiempoRestante = 600;
  document.getElementById('temporizador-container').style.display = 'block';
  actualizarTemporizadorVisual();
  temporizadorInterval = setInterval(() => {
    tiempoRestante--;
    actualizarTemporizadorVisual();
    if (tiempoRestante === 120) {
      document.getElementById('temporizador-aviso').style.display = 'block';
      document.getElementById('temporizador-aviso').textContent = '¡Quedan solo 2 minutos para completar tu selección!';
    }
    if (tiempoRestante <= 0) {
      clearInterval(temporizadorInterval);
      document.getElementById('temporizador-reserva').textContent = '00:00';
      document.getElementById('temporizador-aviso').style.display = 'block';
      document.getElementById('temporizador-aviso').textContent = '⏰ Tiempo agotado. Tus asientos han sido liberados.';
      // Aquí puedes llamar a la API para liberar asientos
      // liberarMisSelecciones();
    }
  }, 1000);
}

function actualizarTemporizadorVisual() {
  const min = Math.floor(tiempoRestante / 60).toString().padStart(2, '0');
  const seg = (tiempoRestante % 60).toString().padStart(2, '0');
  document.getElementById('temporizador-reserva').textContent = `${min}:${seg}`;
  if (tiempoRestante > 120) {
    document.getElementById('temporizador-aviso').style.display = 'none';
  }
}

// Eliminar cualquier llamada a iniciarTemporizadorReserva() en el onload o al cargar la página
// Solo debe llamarse desde agregarAsientoSeleccionado/quitarAsientoSeleccionado

// Cargar información del bus cuando se selecciona un horario
window.cargarBusInfo = function(horarioId, fecha) {
  console.log(`\n🚌 Cargando información del bus para horario ${horarioId}...`);
  console.log(`   URL: ../backend/api/getBusAsientos.php?horario_id=${horarioId}&fecha=${fecha}`);
  
  fetch(`../backend/api/getBusAsientos.php?horario_id=${horarioId}&fecha=${fecha}`)
    .then(response => {
      console.log('Response status:', response.status);
      return response.json();
    })
    .then(data => {
      console.log('Datos recibidos:', data);
      
      if (data.status === 'success') {
        busActual = data.data.bus;
        window.busActual = busActual; // Sincronizar con variable global
        asientosOcupados = data.data.asientos_ocupados;
        
        console.log('✓ Bus cargado:', busActual);
        console.log('✓ Asientos ocupados:', asientosOcupados);
        
        // Actualizar información del bus (esto también actualiza los botones)
        mostrarInfoBus(busActual);
        
        // Inicializar el resumen de compra con el precio de esta ruta y categoría
        const rutaId = document.getElementById('ruta_id').value;
        if (typeof inicializarResumenCompra === 'function' && rutaId && busActual.categoria) {
          console.log(`💰 Inicializando precio: Ruta ${rutaId}, Categoría ${busActual.categoria}`);
          inicializarResumenCompra(rutaId, busActual.categoria);
        }
        
        // SIEMPRE cargar el Piso 1 por defecto al seleccionar un horario
        const pisoAMostrar = 1;
        window.pisoActual = pisoAMostrar; // <--- Asegura que el piso actual se inicializa correctamente
        console.log(`\n🎯 Cargando AUTOMÁTICAMENTE piso ${pisoAMostrar} (Piso 1 por defecto)`);
        // Cargar asientos del piso 1 inmediatamente (con layout especial para primer piso)
        generarAsientos(busActual.asientos_primer_piso, asientosOcupados, true);
      // Listeners para los botones de piso
      document.addEventListener('DOMContentLoaded', function() {
        const btnPiso1 = document.getElementById('floor1-btn');
        const btnPiso2 = document.getElementById('floor2-btn');
        if (btnPiso1) {
          btnPiso1.addEventListener('click', function() {
            window.pisoActual = 1;
            console.log('Piso actual cambiado a 1');
          });
        }
        if (btnPiso2) {
          btnPiso2.addEventListener('click', function() {
            window.pisoActual = 2;
            console.log('Piso actual cambiado a 2');
          });
        }
      });
      } else {
        console.error('❌ Error en respuesta:', data.message);
      }
    })
    .catch(error => {
      console.error('❌ Error al cargar bus:', error);
    });
}

// Mostrar información del bus
function mostrarInfoBus(bus) {
  console.log(`\n📋 Bus ${bus.placa}:`);
  console.log(`   - Categoría: ${bus.categoria}`);
  console.log(`   - Modelo: ${bus.modelo}`);
  console.log(`   - Pisos: ${bus.pisos}`);
  console.log(`   - Piso 1: ${bus.asientos_primer_piso} asientos (${bus.angulo_reclinacion_primer_piso}°)`);
  if (bus.pisos === 2) {
    console.log(`   - Piso 2: ${bus.asientos_segundo_piso} asientos (${bus.angulo_reclinacion_segundo_piso}°)`);
  }
  console.log(`   - Capacidad total: ${bus.capacidad_total} asientos`);
  
  // Actualizar botones de piso con los grados de reclinación
  actualizarBotonesPiso(bus);
}

// Actualizar los botones de piso según la categoría y cantidad de pisos
function actualizarBotonesPiso(bus) {
  const floor1Btn = document.getElementById('floor1-btn');
  const floor2Btn = document.getElementById('floor2-btn');
  
  if (!floor1Btn || !floor2Btn) {
    console.error('❌ Botones de piso no encontrados');
    return;
  }
  
  console.log(`\n🔧 Actualizando botones de piso:`);
  console.log(`   - Bus completo:`, bus);
  console.log(`   - Pisos del bus: ${bus.pisos} (tipo: ${typeof bus.pisos})`);
  console.log(`   - Asientos piso 1: ${bus.asientos_primer_piso}`);
  console.log(`   - Asientos piso 2: ${bus.asientos_segundo_piso}`);
  
  // Actualizar texto del botón de piso 1 (siempre visible y activo por defecto)
  floor1Btn.textContent = `Piso 1 - ${bus.angulo_reclinacion_primer_piso}°`;
  floor1Btn.style.display = 'inline-block';
  floor1Btn.classList.add('active');
  
  // Convertir a número para comparación
  const numPisos = parseInt(bus.pisos);
  
  console.log(`   - Número de pisos convertido: ${numPisos}`);
  console.log(`   - Condición (numPisos === 2): ${numPisos === 2}`);
  console.log(`   - Condición (bus.asientos_segundo_piso > 0): ${bus.asientos_segundo_piso > 0}`);
  
  // Mostrar u ocultar botón de piso 2 según cantidad de pisos
  if (numPisos === 2 && bus.asientos_segundo_piso > 0) {
    floor2Btn.textContent = `Piso 2 - ${bus.angulo_reclinacion_segundo_piso}°`;
    floor2Btn.style.display = 'inline-block';
    floor2Btn.style.visibility = 'visible';
    floor2Btn.style.opacity = '1';
    floor2Btn.classList.remove('active'); // Piso 2 NO activo por defecto
    
    console.log(`   ✅ Botón Piso 2 MOSTRADO (${bus.angulo_reclinacion_segundo_piso}°)`);
  } else {
    // Si es de 1 piso (Económico), ocultar botón de piso 2
    floor2Btn.style.display = 'none';
    floor2Btn.classList.remove('active');
    
    console.log(`   ⚠️ Botón Piso 2 OCULTO - Razón: ${numPisos !== 2 ? 'Bus de 1 piso' : 'Sin asientos en piso 2'}`);
  }
  
  console.log(`   ✓ Piso 1 ACTIVO por defecto`);
}

// Cambiar de piso
function cambiarPiso(numPiso) {
  if (!busActual) {
    console.warn('No hay bus cargado');
    return;
  }
  
  pisoActual = numPiso;
  const numAsientos = numPiso === 1 ? busActual.asientos_primer_piso : busActual.asientos_segundo_piso;
  const esPrimerPiso = numPiso === 1;
  
  console.log(`\n🔄 Cambiando a piso ${numPiso} (${numAsientos} asientos)`);
  
  // Generar asientos del piso seleccionado (con layout específico según piso)
  generarAsientos(numAsientos, asientosOcupados, esPrimerPiso);
}

// Funcionalidad para botones de piso
document.addEventListener('DOMContentLoaded', function() {
  const floor1Btn = document.getElementById('floor1-btn');
  const floor2Btn = document.getElementById('floor2-btn');
  if (!floor1Btn || !floor2Btn) {
    console.warn('Botones de piso no encontrados en el DOM. Se omite la funcionalidad de cambio de piso.');
  } else {
    floor1Btn.addEventListener('click', function() {
      floor1Btn.classList.add('active');
      floor2Btn.classList.remove('active');
      cambiarPiso(1);
    });
    floor2Btn.addEventListener('click', function() {
      floor2Btn.classList.add('active');
      floor1Btn.classList.remove('active');
      cambiarPiso(2);
    });
  }
  
  // Escuchar cuando se selecciona un horario
  document.addEventListener('change', function(e) {
    console.log('Evento change detectado en:', e.target.name);
    
    if (e.target.name === 'horario_id') {
      const horarioId = e.target.value;
      const fecha = document.getElementById('fecha_salida').value;
      
      console.log(`\n✅ HORARIO SELECCIONADO:`);
      console.log(`   Horario ID: ${horarioId}`);
      console.log(`   Fecha: ${fecha}`);
      
      if (horarioId && fecha) {
        cargarBusInfo(horarioId, fecha);
      } else {
        console.error('❌ Faltan datos:', { horarioId, fecha });
      }
    }
  });
  
  if (typeof iniciarTemporizadorReserva === 'function') {
    iniciarTemporizadorReserva();
  }
});

// Validar disponibilidad y confirmar reserva
document.addEventListener('DOMContentLoaded', function() {
  const btnVerificar = document.getElementById('btnVerificar');
  if (btnVerificar) {
    btnVerificar.addEventListener('click', function () {
      const rutaId = document.getElementById('ruta_id').value;
      const fecha = document.getElementById('fecha_salida').value;

      // Llamar al endpoint validarDisponibilidad.php (ruta relativa desde frontend/Reservas.php)
      fetch('../backend/api/validarDisponibilidad.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ruta_id: rutaId, fechaSalida: fecha })
      })
      .then(r => r.json())
      .then(data => {
          const resultado = document.getElementById('resultado');
          if (data.status === 'success') {
              resultado.innerHTML = `
                  <div class="alert alert-success">Hay disponibilidad: <strong>${data.asientos_disponibles}</strong> asientos disponibles en el bus seleccionado (horario ID: ${data.horario_id}).</div>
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
  }
});

// Restaurar asientos seleccionados
function restaurarAsientosSeleccionados() {
  if (!window.asientosSeleccionados || window.asientosSeleccionados.length === 0) return;
  window.asientosSeleccionados.forEach(idAsiento => {
    const seatElement = document.querySelector(`.seat[data-asiento="${idAsiento}"]`);
    if (seatElement && !seatElement.classList.contains('ocupado')) {
      seatElement.classList.add('seleccionado');
      // Aplicar color azul transparente
      const angulo = busActual ? (pisoActual === 1 ? busActual.angulo_reclinacion_primer_piso : busActual.angulo_reclinacion_segundo_piso) : null;
      if (angulo === 140 || angulo === 160 || angulo === 180) {
        seatElement.style.backgroundColor = 'rgba(13, 110, 253, 0.38)';
      }
    }
  });
}