// Cargar destinos desde el backend
function cargarDestinos() {
    fetch("../backend/api/getDestinos.php")
        .then(response => response.json())
        .then(data => {
            if (data.status === "success") {
                let destinos = data.data;

                let origenSelect = document.getElementById("origen");
                let destinoSelect = document.getElementById("destino");

                // Limpiar combos
                origenSelect.innerHTML = "<option value=''>Seleccione origen</option>";
                destinoSelect.innerHTML = "<option value=''>Seleccione destino</option>";

                destinos.forEach(dest => {
                    let option1 = document.createElement("option");
                    option1.value = dest.id_destino;
                    option1.textContent = dest.nombre;

                    let option2 = document.createElement("option");
                    option2.value = dest.id_destino;
                    option2.textContent = dest.nombre;

                    origenSelect.appendChild(option1);
                    destinoSelect.appendChild(option2);
                });
            } else {
                console.error("Error al cargar destinos");
            }
        })
        .catch(error => console.error("Error en fetch:", error));
}

// Evitar origen = destino
document.addEventListener("DOMContentLoaded", () => {
    cargarDestinos();

    const origen = document.getElementById("origen");
    const destino = document.getElementById("destino");

    origen.addEventListener("change", () => {
        let valor = origen.value;
        [...destino.options].forEach(opt => {
            opt.disabled = (opt.value === valor && valor !== "");
        });
    });

    destino.addEventListener("change", () => {
        let valor = destino.value;
        [...origen.options].forEach(opt => {
            opt.disabled = (opt.value === valor && valor !== "");
        });
    });
});

//-----------------------------------------------------

//--PARA BLOQUER FECHAS PASADAS EN EL CALENDAR---

document.addEventListener("DOMContentLoaded", () => {
    const hoy = new Date().toISOString().split("T")[0];

    let salida = document.getElementById("fecha_salida");
    let retorno = document.getElementById("fecha_retorno");

    if (salida) salida.min = hoy;
    if (retorno) retorno.min = hoy;
});
