<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Registros de Pasajeros - ViaPerú</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="css/reservas.css">
</head>
<body class="p-4">
<div class="container d-flex justify-content-center align-items-center min-vh-100">
  <div class="card shadow-lg border-4 border-primary w-100" style="max-width: 950px;">
    <div class="card-header bg-gradient bg-primary text-white d-flex align-items-center" style="border-radius: 0.5rem 0.5rem 0 0;">
      <i class="bi bi-person-badge fs-2 me-3"></i>
      <h2 class="mb-0 flex-grow-1">Registros de Pasajeros</h2>
      <span class="badge bg-success fs-6"><i class="bi bi-ticket-perforated me-1"></i> Tickets</span>
    </div>
    <div class="card-body bg-light" style="border-radius: 0 0 0.5rem 0.5rem;">
      <div class="row g-4">
        <div class="col-12 mb-4">
          <div class="card border-info shadow-sm">
            <div class="card-header bg-info text-white d-flex align-items-center">
              <i class="bi bi-person-plus fs-4 me-2"></i> <span>Ingresar datos de pasajero</span>
            </div>
            <div class="card-body">
              <form id="form-registro-pasajero">
                <div class="row g-2 align-items-end">
                  <div class="col-md-3">
                    <label class="form-label">Nombre completo</label>
                    <input type="text" class="form-control" id="nombre" required>
                  </div>
                  <div class="col-md-2">
                    <label class="form-label">DNI</label>
                    <input type="text" class="form-control" id="dni" required maxlength="15">
                  </div>
                  <div class="col-md-2">
                    <label class="form-label">Teléfono</label>
                    <input type="text" class="form-control" id="telefono" required maxlength="15">
                  </div>
                  <div class="col-md-3">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" id="email" required maxlength="100">
                  </div>
                  <div class="col-md-2 d-grid">
                    <button type="submit" class="btn btn-info" id="btn-agregar-pasajero">
                      <i class="bi bi-plus-circle me-1"></i> Agregar
                    </button>
                    <button type="button" class="btn btn-warning d-none mt-2" id="btn-guardar-edicion">
                      <i class="bi bi-pencil-square me-1"></i> Guardar cambios
                    </button>
                    <button type="button" class="btn btn-secondary d-none mt-2" id="btn-cancelar-edicion">
                      <i class="bi bi-x-circle me-1"></i> Cancelar
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div class="col-12">
          <div class="card border-success shadow-sm">
            <div class="card-header bg-success text-white d-flex align-items-center">
              <i class="bi bi-people fs-4 me-2"></i> <span>Lista de pasajeros registrados</span>
            </div>
            <div class="card-body" id="lista-pasajeros">
              <!-- Aquí se mostrará la lista editable de pasajeros -->
            </div>
            <div class="card-footer d-flex justify-content-end">
              <button type="button" class="btn btn-success btn-lg px-4 shadow" id="btn-continuar-pago" disabled>
                <i class="bi bi-credit-card-2-front me-2"></i>Continuar al Pago
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/registroPasajeros.js"></script>
</body>
</html>
