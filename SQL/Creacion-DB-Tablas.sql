	
------CREACION DEL USUARIO DE INICIO DE SECION--------
CREATE LOGIN adminbuses WITH PASSWORD = 'Buses1234!';
GO
------------------------------------------------------

-----------CREACION DE LA BD-------------------
CREATE DATABASE BusesDB;
GO
-----------------------------------------------

USE BusesDB;

-------CREA USUARIO PARA LA BASE DE DATOS--------
CREATE USER viaperu FOR LOGIN adminbuses;
GO
-------------------------------------------------

-------ASIGNAML EL ROL PARA EL CRUD AL USER---------
EXEC sp_addrolemember 'db_datareader', 'viaperu';
EXEC sp_addrolemember 'db_datawriter', 'viaperu';
EXEC sp_addrolemember 'db_owner', 'viaperu';
GO
----------------------------------------------------

-----------------------------------TESTEO-------------------------------------
SELECT name, type_desc FROM sys.database_principals WHERE name = 'viaperu';

SELECT rp.name AS role_name, mp.name AS member_name
FROM sys.database_role_members drm
JOIN sys.database_principals rp ON drm.role_principal_id = rp.principal_id
JOIN sys.database_principals mp ON drm.member_principal_id = mp.principal_id
WHERE mp.name = 'viaperu';

------------------------------------------------------------------------------

select * from Rutas
--drop table Rutas
CREATE TABLE Rutas (
    ruta_id INT IDENTITY(1,1) PRIMARY KEY,
    origen_id INT NOT NULL,          -- ciudad origen
    destino_id INT NOT NULL,         -- ciudad destino
    distancia_km INT NOT NULL,       -- distancia aproximada
    duracion_aprox_horas DECIMAL(5,2) NOT NULL,  -- tiempo estimado en horas
    categoria_disponible VARCHAR(50) NOT NULL,   -- Vip / Comfort / Economico 
    activo BIT NOT NULL DEFAULT 1    -- por si alguna ruta deja de usarse
);

CREATE TABLE Destinos (
    id_destino INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    departamento VARCHAR(255) NOT NULL,
    tiene_terminal BIT NOT NULL DEFAULT 1,
    nombre_terminal VARCHAR(255) NULL,
    direccion_terminal VARCHAR(255) NULL,
    estado BIT NOT NULL DEFAULT 1
);


select * from Buses
--drop table Buses
CREATE TABLE Buses (
    bus_id INT IDENTITY(1,1) PRIMARY KEY,
    placa VARCHAR(20) NOT NULL UNIQUE,        -- placa del bus
    categoria VARCHAR(20) NOT NULL,           -- Economico / Comfort / VIP
    pisos INT NOT NULL DEFAULT 1,             -- 1 o 2 pisos
    asientos_primer_piso INT NOT NULL,        -- número de asientos en el primer piso
    angulo_reclinacion_primer_piso INT NOT NULL, -- ángulo de reclinación en el primer piso
    asientos_segundo_piso INT NULL,           -- número de asientos en el segundo piso (NULL si 1 piso)
    angulo_reclinacion_segundo_piso INT NULL, -- ángulo de reclinación en el segundo piso
    modelo VARCHAR(50) NOT NULL,              -- modelo del bus
    activo BIT NOT NULL DEFAULT 1             -- si el bus está en servicio
);

select * from Precios
--drop table Horarios
CREATE TABLE Horarios (
    horario_id INT IDENTITY(1,1) PRIMARY KEY,
    ruta_id INT NOT NULL,
    bus_id INT NOT NULL,
    hora_salida TIME(0) NOT NULL,
    hora_llegada TIME(0) NOT NULL,
    activo BIT NOT NULL DEFAULT 1
);
--drop table Precios
CREATE TABLE Precios (
    precio_id INT IDENTITY(1,1) PRIMARY KEY,
    ruta_id INT NOT NULL,
    categoria VARCHAR(50) NOT NULL,         -- Económico, Confort, VIP
    angulo_reclinacion INT NOT NULL,        -- 140, 160, 180
    precio DECIMAL(10,2) NOT NULL,
    activo BIT NOT NULL DEFAULT 1
);

update Rutas
set categoria_disponible='Económico'
where categoria_disponible='Economico'
select categoria_disponible, count(*) as cantidad from Rutas
group by categoria_disponible

CREATE TABLE Tickets (
    ticket_id INT IDENTITY(1,1) PRIMARY KEY,
    ruta_id INT NOT NULL,
    bus_id INT NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    asiento VARCHAR(5) NOT NULL,
    terminal_origen VARCHAR(100) NOT NULL,
    terminal_destino VARCHAR(100) NOT NULL,
    fecha_salida DATE NOT NULL,
    hora_salida TIME(0) NOT NULL,
    fecha_llegada DATE NOT NULL,
    hora_llegada TIME(0) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    pasajero_nombre VARCHAR(100) NOT NULL,
    pasajero_dni VARCHAR(15) NOT NULL,
    pasajero_telefono VARCHAR(15) NOT NULL,
    pasajero_email VARCHAR(100) NOT NULL,
    estado VARCHAR(20) NOT NULL
);


CREATE TABLE Clientes (
    cliente_id INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    dni VARCHAR(15) NOT NULL,                -- Documento de identidad
    fecha_nacimiento DATE NOT NULL,
    correo VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    direccion VARCHAR(255) NULL,
    fecha_registro DATETIME NOT NULL DEFAULT GETDATE(),
    estado BIT NOT NULL DEFAULT 1            -- 1: activo, 0: inactivo
);

SELECT * FROM Clientes;

CREATE TABLE Pagos (
    pago_id INT IDENTITY(1,1) PRIMARY KEY,       -- ID del pago
    ticket_id INT NOT NULL,                        -- Relaciona el pago con el ticket
    fecha_pago DATE NOT NULL,                      -- Fecha del pago
    hora_pago TIME(0) NOT NULL,                    -- Hora del pago
    metodo_pago VARCHAR(50) NOT NULL,             -- Ej: Tarjeta, Efectivo, Yape, Plin, etc.
    monto DECIMAL(10,2) NOT NULL,                 -- Monto pagado en soles
    estado_pago VARCHAR(20) NOT NULL DEFAULT 'Pagado' -- Pagado, Pendiente, Cancelado
);

-- =============================================
-- Tabla: Selecciones_Temporales
-- Propósito: Reservar asientos temporalmente (10 minutos)
-- para evitar doble reserva entre múltiples usuarios
-- =============================================

CREATE TABLE Selecciones_Temporales (
    seleccion_id INT PRIMARY KEY IDENTITY(1,1),
    horario_id INT NOT NULL,
    asiento_numero INT NOT NULL,
    fecha_viaje DATE NOT NULL,
    session_id VARCHAR(100) NOT NULL,           -- ID único del navegador del usuario
    fecha_seleccion DATETIME DEFAULT GETDATE(), -- Cuándo se seleccionó
    expira_en DATETIME NOT NULL,                -- Cuándo expira (10 minutos después)
    
    -- Relación con Horarios
    FOREIGN KEY (horario_id) REFERENCES Horarios(horario_id),
    
    -- Evitar duplicados: mismo asiento en mismo horario/fecha
    CONSTRAINT UQ_Asiento_Temporal UNIQUE (horario_id, asiento_numero, fecha_viaje)
);

-- Índices para mejorar rendimiento
CREATE INDEX idx_horario_fecha ON Selecciones_Temporales(horario_id, fecha_viaje);
CREATE INDEX idx_expiracion ON Selecciones_Temporales(expira_en);
CREATE INDEX idx_session ON Selecciones_Temporales(session_id);


----------------
--PARA LOS KEY---

-- 1. Relacionar Rutas con Destinos
ALTER TABLE Rutas
ADD CONSTRAINT FK_Rutas_Origen
FOREIGN KEY (origen_id) REFERENCES Destinos(id_destino);

ALTER TABLE Rutas
ADD CONSTRAINT FK_Rutas_Destino
FOREIGN KEY (destino_id) REFERENCES Destinos(id_destino);

-- 2. Relacionar Horarios con Rutas y Buses
ALTER TABLE Horarios
ADD CONSTRAINT FK_Horarios_Ruta
FOREIGN KEY (ruta_id) REFERENCES Rutas(ruta_id);

ALTER TABLE Horarios
ADD CONSTRAINT FK_Horarios_Bus
FOREIGN KEY (bus_id) REFERENCES Buses(bus_id);

-- 3. Relacionar Precios con Rutas y Horarios
ALTER TABLE Precios
ADD CONSTRAINT FK_Precios_Ruta
FOREIGN KEY (ruta_id) REFERENCES Rutas(ruta_id);

ALTER TABLE Precios
ADD CONSTRAINT FK_Precios_Horario
FOREIGN KEY (horario_id) REFERENCES Horarios(horario_id);

-- 4. Relacionar Tickets con Clientes
ALTER TABLE Tickets
ADD CONSTRAINT FK_Tickets_Cliente
FOREIGN KEY (cliente_id) REFERENCES Clientes(cliente_id);

-- 5. Relacionar Tickets con Rutas, Buses y Precios
ALTER TABLE Tickets
ADD CONSTRAINT FK_Tickets_Ruta
FOREIGN KEY (ruta_id) REFERENCES Rutas(ruta_id);

ALTER TABLE Tickets
ADD CONSTRAINT FK_Tickets_Bus
FOREIGN KEY (bus_id) REFERENCES Buses(bus_id);

ALTER TABLE Tickets
ADD CONSTRAINT FK_Tickets_Precio
FOREIGN KEY (precio_id) REFERENCES Precios(precio_id);

-- 6. Relacionar Pagos con Tickets
ALTER TABLE Pagos
ADD CONSTRAINT FK_Pagos_Ticket
FOREIGN KEY (ticket_id) REFERENCES Tickets(ticket_id);

