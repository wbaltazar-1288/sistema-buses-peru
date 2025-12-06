// js/registroPasajeros.js
// Este script genera los formularios de registro de pasajeros según la cantidad de tickets en el carrito

document.addEventListener('DOMContentLoaded', function() {
  // Recuperar carrito y cantidad de pasajes
  let carrito = JSON.parse(localStorage.getItem('carritoViaPerú') || '[]');
  // Si el carrito es un objeto con propiedad 'items', usar ese array
  if (carrito && typeof carrito === 'object' && !Array.isArray(carrito) && carrito.items) {
    carrito = carrito.items;
  }
  // Generar lista de todos los tickets (cada asiento es un ticket)
  let tickets = [];
  carrito.forEach(item => {
    item.asientos.forEach(asiento => {
      let asientoLabel = typeof asiento === 'object' ? (asiento.numero || asiento.id || JSON.stringify(asiento)) : asiento;
      tickets.push({
        origen: item.origen,
        destino: item.destino,
        fecha: item.fecha,
        horario: item.hora_salida,
        categoria: item.categoria,
        precio: item.precio_unitario,
        asiento: asientoLabel
      });
    });
  });
  const totalPasajes = tickets.length;

  // Elementos
  const form = document.getElementById('form-registro-pasajero');
  const listaPasajerosDiv = document.getElementById('lista-pasajeros');
  const btnAgregar = document.getElementById('btn-agregar-pasajero');
  const btnGuardar = document.getElementById('btn-guardar-edicion');
  const btnCancelar = document.getElementById('btn-cancelar-edicion');
  const btnContinuar = document.getElementById('btn-continuar-pago');
  // Mostrar el bloque de información del ticket arriba del formulario
  const ticketInfoDiv = document.createElement('div');
  ticketInfoDiv.className = 'mb-3';
  form.parentNode.insertBefore(ticketInfoDiv, form);

  let pasajeros = [];
  let editIndex = null;
  let ticketIndex = 0;

  function renderTicketInfo(idx) {
    if (tickets[idx]) {
      const t = tickets[idx];
      ticketInfoDiv.innerHTML = `<div class='d-flex flex-row flex-wrap gap-3 align-items-center border rounded p-2 bg-light'>
        <span><i class='bi bi-geo-alt'></i> <b>${t.origen}</b> → <b>${t.destino}</b></span>
        <span><i class='bi bi-calendar'></i> <b>${t.fecha}</b></span>
        <span><i class='bi bi-clock'></i> <b>${t.horario}</b></span>
        <span><i class='bi bi-bus-front'></i> <b>${t.categoria}</b></span>
        <span><i class='bi bi-person-badge'></i> <b>Asiento: ${t.asiento}</b></span>
        <span><i class='bi bi-cash-coin'></i> <b>S/ ${t.precio}</b></span>
      </div>`;
    }
  }

  function renderLista() {
    let html = '';
    if (pasajeros.length === 0) {
      html = '<div class="alert alert-info">Aún no has registrado pasajeros. Ingresa los datos y haz clic en <b>Agregar pasajero</b>.</div>';
    } else {
      html = '<ul class="list-group mb-3">';
      pasajeros.forEach((p, idx) => {
        const t = tickets[idx];
        html += `<li class="list-group-item">
          <div class="d-flex flex-row flex-wrap gap-3 align-items-center border-bottom pb-2 mb-2">
            <span><i class='bi bi-geo-alt'></i> <b>${t.origen}</b> → <b>${t.destino}</b></span>
            <span><i class='bi bi-calendar'></i> <b>${t.fecha}</b></span>
            <span><i class='bi bi-clock'></i> <b>${t.horario}</b></span>
            <span><i class='bi bi-bus-front'></i> <b>${t.categoria}</b></span>
            <span><i class='bi bi-person-badge'></i> <b>Asiento: ${t.asiento}</b></span>
            <span><i class='bi bi-cash-coin'></i> <b>S/ ${t.precio}</b></span>
          </div>
          <div class="d-flex flex-row flex-wrap gap-3 align-items-center">
            <span><i class="bi bi-person-circle text-primary me-2 fs-5"></i> <strong>${p.nombre}</strong></span>
            <span class="text-muted">DNI: ${p.dni}</span>
            <span class="text-muted">Tel: ${p.telefono}</span>
            <span class="text-muted">Email: ${p.email}</span>
            <button class="btn btn-sm btn-outline-primary rounded-circle d-flex align-items-center justify-content-center me-2" style="width:2.2em;height:2.2em;background:#fff;" title="Editar pasajero" onclick="editarPasajero(${idx})">
              <i class="bi bi-pencil-fill" style="font-size:1.3em;color:#0d6efd;"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger rounded-circle d-flex align-items-center justify-content-center" style="width:2.2em;height:2.2em;background:#fff;" title="Eliminar pasajero" onclick="eliminarPasajero(${idx})">
              <i class="bi bi-trash-fill" style="font-size:1.3em;color:#dc3545;"></i>
            </button>
          </div>
        </li>`;
      });
      html += '</ul>';
      html += `<div class="text-end small text-muted">Registrados: <b>${pasajeros.length}</b> / <b>${totalPasajes}</b> pasajes</div>`;
    }
    listaPasajerosDiv.innerHTML = html;
    btnContinuar.disabled = pasajeros.length !== totalPasajes;
    // Deshabilitar el botón Agregar si ya se registraron todos los pasajeros
    btnAgregar.disabled = pasajeros.length >= totalPasajes;
    renderTicketInfo(ticketIndex);
  }

  // Agregar pasajero
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = form.nombre.value.trim();
    const dni = form.dni.value.trim();
    const telefono = form.telefono.value.trim();
    const email = form.email.value.trim();
    if (!nombre || !dni || !telefono || !email) {
      alert('Completa todos los campos.');
      return;
    }
    if (pasajeros.length >= totalPasajes) {
      alert('Ya has registrado todos los pasajeros.');
      return;
    }
    pasajeros.push({ nombre, dni, telefono, email });
    form.reset();
    ticketIndex = pasajeros.length;
    renderLista();
  });

  // Editar pasajero
  window.editarPasajero = function(idx) {
    const p = pasajeros[idx];
    form.nombre.value = p.nombre;
    form.dni.value = p.dni;
    form.telefono.value = p.telefono;
    form.email.value = p.email;
    editIndex = idx;
    ticketIndex = idx;
    btnAgregar.classList.add('d-none');
    btnGuardar.classList.remove('d-none');
    btnCancelar.classList.remove('d-none');
    renderTicketInfo(ticketIndex);
  };

  // Guardar edición
  btnGuardar.addEventListener('click', function() {
    if (editIndex === null) return;
    const nombre = form.nombre.value.trim();
    const dni = form.dni.value.trim();
    const telefono = form.telefono.value.trim();
    const email = form.email.value.trim();
    if (!nombre || !dni || !telefono || !email) {
      alert('Completa todos los campos.');
      return;
    }
    pasajeros[editIndex] = { nombre, dni, telefono, email };
    editIndex = null;
    form.reset();
    ticketIndex = pasajeros.length;
    btnAgregar.classList.remove('d-none');
    btnGuardar.classList.add('d-none');
    btnCancelar.classList.add('d-none');
    renderLista();
  });

  // Cancelar edición
  btnCancelar.addEventListener('click', function() {
    editIndex = null;
    form.reset();
    ticketIndex = pasajeros.length;
    btnAgregar.classList.remove('d-none');
    btnGuardar.classList.add('d-none');
    btnCancelar.classList.add('d-none');
    renderTicketInfo(ticketIndex);
  });

  // Eliminar pasajero
  window.eliminarPasajero = function(idx) {
    if (confirm('¿Eliminar este registro?')) {
      pasajeros.splice(idx, 1);
      ticketIndex = pasajeros.length;
      renderLista();
    }
  };

  // Continuar al pago
  btnContinuar.addEventListener('click', function() {
    if (pasajeros.length !== totalPasajes) {
      alert('Debes registrar todos los pasajeros antes de continuar.');
      return;
    }
    // Guardar todos los datos, incluyendo los tickets
    const registros = pasajeros.map((p, idx) => ({ ...p, ...tickets[idx] }));
    localStorage.setItem('pasajerosViaPeru', JSON.stringify(registros));
    alert('Datos registrados correctamente. Continúa al pago.');
    // window.location.href = 'Pago.php'; // Redirigir si existe página de pago
  });

  renderLista();
});
