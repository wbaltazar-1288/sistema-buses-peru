document.addEventListener("DOMContentLoaded", () => {
    
    const btnBuscar = document.getElementById("btnBuscar");

    btnBuscar.addEventListener("click", () => {
        validarRuta();
    });

});
// Helper: mostrar modal (usa Bootstrap) con mensaje y callback onOk
function showModal(title, message, onOk) {
    const modalEl = document.getElementById('appModal');
    if (!modalEl || typeof bootstrap === 'undefined') {
        // fallback simple modal (no Bootstrap)
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.left = 0;
        overlay.style.top = 0;
        overlay.style.right = 0;
        overlay.style.bottom = 0;
        overlay.style.background = 'rgba(0,0,0,0.6)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = 9999;

        const box = document.createElement('div');
        box.style.background = '#fff';
        box.style.padding = '20px';
        box.style.borderRadius = '6px';
        box.style.maxWidth = '90%';
        box.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';

        const t = document.createElement('h4');
        t.textContent = title || 'Mensaje';
        const m = document.createElement('div');
        m.style.margin = '10px 0';
        m.textContent = message || '';
        const ok = document.createElement('button');
        ok.textContent = 'Aceptar';
        ok.className = 'btn btn-primary';

        ok.addEventListener('click', function () {
            document.body.removeChild(overlay);
            if (onOk) onOk();
        });

        box.appendChild(t);
        box.appendChild(m);
        box.appendChild(ok);
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        return;
    }
    const titleEl = document.getElementById('appModalTitle');
    const bodyEl = document.getElementById('appModalBody');
    const okBtn = document.getElementById('appModalOk');

    titleEl.textContent = title || 'Mensaje';
    bodyEl.textContent = message || '';

    const modal = new bootstrap.Modal(modalEl);
    const handler = function () {
        okBtn.removeEventListener('click', handler);
        // El modal se cierra automáticamente con data-bs-dismiss
        if (onOk) onOk();
    };
    okBtn.addEventListener('click', handler);
    modal.show();
}
function validarRuta() {
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;
    const fecha = document.getElementById("fecha_salida").value;
    const retorno = document.getElementById("fecha_retorno").value; // AGREGADO

    console.log("Origen:", origen);
    console.log("Destino:", destino);
    console.log("Fecha:", fecha);
    console.log("Retorno:", retorno); // AGREGADO


    if (!origen || !destino) {
        showModal('Validación', 'Seleccione origen y destino.');
        return;
    }

    if (!fecha) {
        showModal('Validación', 'Seleccione una fecha de salida.');
        return;
    }

    const formData = new FormData();
    formData.append("origen", origen);
    formData.append("destino", destino);
    formData.append("fecha", fecha);

    // RASTREO DE TODOS LOS DATOS ENVIADOS
for (let pair of formData.entries()) {
    console.log(pair[0] + ': ' + pair[1]);
}
    fetch("../backend/api/validarRuta.php", {
        method: "POST",
        body: formData
    })
    .then(r => r.json())
    .then(data => {
        // mostrar mensaje en modal; si es success redirigir al aceptar
        if (data.status === "success") {
            // Guardar datos de la reserva en sessionStorage (incluyendo fecha_retorno)
            const datosReserva = {
                origen: origen,
                destino: destino,
                fecha_salida: fecha,
                fecha_retorno: retorno || null,
                ruta_id: data.ruta_id
            };
            
            // Guardar en AMBOS para compatibilidad
            localStorage.setItem('datosReserva', JSON.stringify(datosReserva));
            sessionStorage.setItem('datosReserva', JSON.stringify(datosReserva));
            
            // IMPORTANTE: Guardar fecha_retorno como variable global en window
            if (retorno) {
                window.fechaRetornoGlobal = retorno;
                sessionStorage.setItem('fechaRetorno', retorno);
            }
            
            console.log('✅ Datos guardados:', datosReserva);
            console.log('✅ Fecha retorno global:', window.fechaRetornoGlobal);
            
            showModal('Disponibilidad', data.message, function () {
                window.location.href = "reservas.php?ruta=" + data.ruta_id + "&fecha=" + fecha;
            });
        } else {
            showModal('Atención', data.message);
        }
    })
    .catch(e => {
        showModal('Error', 'Error en la comunicación con el servidor.');
    });
}
