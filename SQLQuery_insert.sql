

-- INSERTS (asegurarse que las comillas están bien; no hay apóstrofes sin escapar)
INSERT INTO dbo.Destinos (nombre, departamento, nombre_terminal, direccion_terminal) VALUES
('Abancay', 'Apurímac', 'Terminal Terrestre Abancay', 'Av. Arenas 295'),
('Arequipa', 'Arequipa', 'Terminal Terrestre Arequipa', 'Av. Andrés Avelino Cáceres'),
('Ayacucho', 'Ayacucho', 'Terminal Terrestre Ayacucho', 'Av. 26 de Enero'),
('Bagua Capital', 'Amazonas', 'Terminal Terrestre Bagua', 'Av. Héroes del Cenepa'),
('Bagua Grande', 'Amazonas', 'Terminal Bagua Grande', 'Av. Chachapoyas'),
('Barranca', 'Lima', 'Terminal Terrestre Barranca', 'Av. Bolognesi'),
('Cajamarca', 'Cajamarca', 'Terminal Terrestre Cajamarca', 'Av. Hoyos Rubio'),
('Camaná', 'Arequipa', 'Terminal Terrestre Camaná', 'Av. 28 de Julio'),
('Chachapoyas', 'Amazonas', 'Terminal Terrestre Chachapoyas', 'Av. Evitamiento'),
('Chancay', 'Lima', 'Terminal de Buses Chancay', 'Panamericana Norte Km 79'),
('Chiclayo', 'Lambayeque', 'Terminal Ormeño', 'Av. Vicente de la Vega'),
('Chimbote', 'Áncash', 'Terminal Terrestre Chimbote', 'Av. Industrial'),
('Chulucanas', 'Piura', 'Terminal Terrestre Chulucanas', 'Av. Grau'),
('Cusco', 'Cusco', 'Terminal Terrestre Cusco', 'Av. 28 de Julio'),
('Desaguadero', 'Puno', 'Terminal Binacional Desaguadero', 'Av. Panamericana'),
('Huacho', 'Lima', 'Terminal Huacho', 'Av. Panamericana Norte Km 148'),
('Huancayo', 'Junín', 'Terminal Terrestre Huancayo', 'Av. Ferrocarril'),
('Huaraz', 'Áncash', 'Terminal Terrestre Huaraz', 'Av. Raymondi'),
('Huaura', 'Lima', 'Terminal Huaura', 'Av. Panamericana'),
('Ica', 'Ica', 'Terminal Ica', 'Av. Los Maestros'),
('Ilo', 'Moquegua', 'Terminal Ilo', 'Av. Mariano Lino'),
('Jaén', 'Cajamarca', 'Terminal Jaén', 'Av. Pakamuros'),
('Juliaca', 'Puno', 'Terminal Terrestre Juliaca', 'Av. Circunvalación'),
('La Matanza', 'Piura', 'Terminal La Matanza', 'Av. Principal'),
('La Merced', 'Junín', 'Terminal La Merced', 'Av. Julio S. Delgado'),
('Lambayeque', 'Lambayeque', 'Terminal Lambayeque', 'Av. Huamachuco'),
('Lima', 'Lima', 'Terminal Javier Prado', 'Av. Javier Prado 1150'),
('Máncora', 'Piura', 'Terminal Máncora', 'Av. Piura'),
('Marcona', 'Ica', 'Terminal Marcona', 'Av. San Martín'),
('Mazuko', 'Madre de Dios', 'Terminal Mazuko', 'Av. Interoceánica'),
('Mollendo', 'Arequipa', 'Terminal Mollendo', 'Av. Arequipa'),
('Moquegua', 'Moquegua', 'Terminal Moquegua', 'Av. Balta'),
('Morropon', 'Piura', 'Terminal Morropón', 'Av. Piura'),
('Motupe', 'Lambayeque', 'Terminal Motupe', 'Av. Túpac Amaru'),
('Moyobamba', 'San Martín', 'Terminal Moyobamba', 'Av. Jacinto Jiménez'),
('Nazca', 'Ica', 'Terminal Nazca', 'Av. Los Libertadores'),
('Nueva Cajamarca', 'San Martín', 'Terminal Nueva Cajamarca', 'Av. Cajamarca'),
('Olmos', 'Lambayeque', 'Terminal Olmos', 'Av. Panamericana Norte'),
('Oxapampa', 'Pasco', 'Terminal Oxapampa', 'Av. San Martín'),
('Pacasmayo', 'La Libertad', 'Terminal Pacasmayo', 'Av. Panamericana'),
('Paita', 'Piura', 'Terminal Paita', 'Av. Grau'),
('Pedro Ruiz', 'Amazonas', 'Terminal Pedro Ruiz', 'Av. Amazonas'),
('Piura', 'Piura', 'Terminal Piura', 'Av. Sánchez Cerro'),
('Pucará', 'Huancayo', 'Terminal Pucará', 'Av. Principal'),
('Puerto Maldonado', 'Madre de Dios', 'Terminal Puerto Maldonado', 'Av. 26 de Diciembre'),
('Puno', 'Puno', 'Terminal Terrestre Puno', 'Av. Simón Bolívar'),
('Rioja', 'San Martín', 'Terminal Rioja', 'Av. Perú'),
('Sullana', 'Piura', 'Terminal Sullana', 'Av. Panamericana Norte'),
('Tacna', 'Tacna', 'Terminal Terrestre Tacna', 'Av. Hipólito Unanue'),
('Talara', 'Piura', 'Terminal Talara', 'Av. Industrial'),
('Tarapoto', 'San Martín', 'Terminal Tarapoto', 'Av. Circunvalación'),
('Trujillo', 'La Libertad', 'Terminal Terrapuerto', 'Av. Industrial'),
('Tumbes', 'Tumbes', 'Terminal Tumbes', 'Av. Tumbes'),
('Zorritos', 'Tumbes', 'Terminal Zorritos', 'Av. Panamericana Norte');
GO

-----------------------------------------------------

-----------------------------------------------------

-- ================================
-- BLOQUE NORTE COMPLETO (Zona Norte)
-- ================================
INSERT INTO [Rutas] (origen_id, destino_id, distancia_km, duracion_aprox_horas, categoria_disponible)
VALUES
-- Rutas Lima ↔ Norte (largas, >600 km → VIP)
(27, 4, 1155, 22.5, 'VIP'),   -- Lima → Bagua Capital
(4, 27, 1155, 22.5, 'VIP'),   -- Bagua Capital → Lima
(27, 5, 1150, 22.5, 'VIP'),   -- Lima → Bagua Grande
(5, 27, 1150, 22.5, 'VIP'),   -- Bagua Grande → Lima
(27, 7, 860, 14.5, 'VIP'),    -- Lima → Cajamarca
(7, 27, 860, 14.5, 'VIP'),    -- Cajamarca → Lima
(27, 9, 950, 16.0, 'VIP'),    -- Lima → Chachapoyas
(9, 27, 950, 16.0, 'VIP'),    -- Chachapoyas → Lima
(27, 11, 770, 13.0, 'VIP'),   -- Lima → Chiclayo
(11, 27, 770, 13.0, 'VIP'),   -- Chiclayo → Lima
(27, 13, 900, 15.0, 'VIP'),   -- Lima → Chulucanas
(13, 27, 900, 15.0, 'VIP'),   -- Chulucanas → Lima
(27, 26, 780, 13.2, 'VIP'),   -- Lima → Lambayeque
(26, 27, 780, 13.2, 'VIP'),   -- Lambayeque → Lima
(27, 28, 1040, 17.5, 'VIP'),  -- Lima → Máncora
(28, 27, 1040, 17.5, 'VIP'),  -- Máncora → Lima
(27, 33, 920, 15.5, 'VIP'),   -- Lima → Morropón
(33, 27, 920, 15.5, 'VIP'),   -- Morropón → Lima
(27, 41, 960, 16.0, 'VIP'),   -- Lima → Paita
(41, 27, 960, 16.0, 'VIP'),   -- Paita → Lima
(27, 48, 1018, 23.5, 'VIP'),  -- Lima → Sullana
(48, 27, 1018, 23.5, 'VIP'),  -- Sullana → Lima
(27, 50, 1000, 17.0, 'VIP'),  -- Lima → Talara
(50, 27, 1000, 17.0, 'VIP'),  -- Talara → Lima
(27, 38, 800, 13.5, 'VIP'),   -- Lima → Olmos
(38, 27, 800, 13.5, 'VIP'),   -- Olmos → Lima
(27, 37, 1050, 20.0, 'VIP'),  -- Lima → Nueva Cajamarca
(37, 27, 1050, 20.0, 'VIP'),  -- Nueva Cajamarca → Lima
(27, 47, 1100, 21.0, 'VIP'),  -- Lima → Rioja
(47, 27, 1100, 21.0, 'VIP'),  -- Rioja → Lima
(27, 52, 560, 9.0, 'Economico'), -- Lima → Trujillo (media)
(27, 52, 560, 9.0, 'Comfort'),
(27, 52, 560, 9.0, 'VIP'),
(52, 27, 560, 9.0, 'Economico'), -- Trujillo → Lima
(52, 27, 560, 9.0, 'Comfort'),
(52, 27, 560, 9.0, 'VIP'),
(27, 40, 600, 10.0, 'Economico'), -- Lima → Pacasmayo (media)
(27, 40, 600, 10.0, 'Comfort'),
(27, 40, 600, 10.0, 'VIP'),
(40, 27, 600, 10.0, 'Economico'),
(40, 27, 600, 10.0, 'Comfort'),
(40, 27, 600, 10.0, 'VIP'),
(27, 53, 1220, 20.0, 'VIP'),  -- Lima → Tumbes
(53, 27, 1220, 20.0, 'VIP'),  -- Tumbes → Lima
(27, 54, 1210, 20.0, 'VIP'),  -- Lima → Zorritos
(54, 27, 1210, 20.0, 'VIP'),
(11, 26, 50, 1.0, 'Economico'), -- Chiclayo → Lambayeque
(26, 11, 50, 1.0, 'Economico'), -- Lambayeque → Chiclayo
(5, 4, 45, 1.0, 'Economico'),   -- Bagua Grande → Bagua Capital
(4, 5, 45, 1.0, 'Economico'),   -- Bagua Capital → Bagua Grande
(41, 50, 110, 2.0, 'Economico'),-- Paita → Talara
(50, 41, 110, 2.0, 'Economico'),-- Talara → Paita
(33, 28, 130, 2.5, 'Economico'),-- Morropón → Máncora
(28, 33, 130, 2.5, 'Economico'),-- Máncora → Morropón
(38, 26, 200, 3.5, 'Economico'),-- Olmos → Lambayeque
(26, 38, 200, 3.5, 'Economico'),-- Lambayeque → Olmos
(11, 9, 500, 10.0, 'Economico'), -- Chiclayo → Chachapoyas
(11, 9, 500, 10.0, 'Comfort'),
(11, 9, 500, 10.0, 'VIP'),
(9, 11, 500, 10.0, 'Economico'),
(9, 11, 500, 10.0, 'Comfort'),
(9, 11, 500, 10.0, 'VIP'),
(26, 9, 480, 9.5, 'Economico'), -- Lambayeque → Chachapoyas
(26, 9, 480, 9.5, 'Comfort'),
(26, 9, 480, 9.5, 'VIP'),
(9, 26, 480, 9.5, 'Economico'),
(9, 26, 480, 9.5, 'Comfort'),
(9, 26, 480, 9.5, 'VIP'),
(4, 9, 300, 6.0, 'Economico'), -- Bagua Capital → Chachapoyas
(4, 9, 300, 6.0, 'Comfort'),
(4, 9, 300, 6.0, 'VIP'),
(9, 4, 300, 6.0, 'Economico'),
(9, 4, 300, 6.0, 'Comfort'),
(9, 4, 300, 6.0, 'VIP');

-- ================================
-- BLOQUE CENTRO COMPLETO (Zona Centro)
-- ================================

-- Rutas Lima ↔ Centro (largas o medias según distancia)
INSERT INTO [Rutas] (origen_id, destino_id, distancia_km, duracion_aprox_horas, categoria_disponible)
VALUES
-- Lima → Huacho (corta 150 km → Economico)
(27, 16, 150, 3.0, 'Economico'), -- Lima → Huacho
(16, 27, 150, 3.0, 'Economico'), -- Huacho → Lima
-- Lima → Barranca (corta 200 km → Economico)
(27, 6, 200, 3.5, 'Economico'), -- Lima → Barranca
(6, 27, 200, 3.5, 'Economico'), -- Barranca → Lima
-- Lima → Huancayo (media 300 km → Economico, Comfort, VIP)
(27, 17, 300, 6.0, 'Economico'), -- Lima → Huancayo
(27, 17, 300, 6.0, 'Comfort'),
(27, 17, 300, 6.0, 'VIP'),
(17, 27, 300, 6.0, 'Economico'), -- Huancayo → Lima
(17, 27, 300, 6.0, 'Comfort'),
(17, 27, 300, 6.0, 'VIP'),
-- Lima → La Merced (media 350 km → Economico, Comfort, VIP)
(27, 25, 350, 7.0, 'Economico'), -- Lima → La Merced
(27, 25, 350, 7.0, 'Comfort'),
(27, 25, 350, 7.0, 'VIP'),
(25, 27, 350, 7.0, 'Economico'), -- La Merced → Lima
(25, 27, 350, 7.0, 'Comfort'),
(25, 27, 350, 7.0, 'VIP'),
-- Lima → Oxapampa (media 400 km → Economico, Comfort, VIP)
(27, 39, 400, 8.0, 'Economico'), -- Lima → Oxapampa
(27, 39, 400, 8.0, 'Comfort'),
(27, 39, 400, 8.0, 'VIP'),
(39, 27, 400, 8.0, 'Economico'), -- Oxapampa → Lima
(39, 27, 400, 8.0, 'Comfort'),
(39, 27, 400, 8.0, 'VIP'),
-- Lima → Pucará (media 200 km → Economico, Comfort, VIP)
(27, 44, 200, 4.5, 'Economico'),
(27, 44, 200, 4.5, 'Comfort'),
(27, 44, 200, 4.5, 'VIP'),
(44, 27, 200, 4.5, 'Economico'),
(44, 27, 200, 4.5, 'Comfort'),
(44, 27, 200, 4.5, 'VIP'),
(16, 6, 100, 2.0, 'Economico'), -- Huacho → Barranca
(6, 16, 100, 2.0, 'Economico'), -- Barranca → Huacho
(17, 25, 80, 1.5, 'Economico'), -- Huancayo → La Merced
(25, 17, 80, 1.5, 'Economico'), -- La Merced → Huancayo
(17, 39, 200, 4.5, 'Economico'), -- Huancayo → Oxapampa
(39, 17, 200, 4.5, 'Economico'), -- Oxapampa → Huancayo
(25, 39, 250, 5.0, 'Economico'), -- La Merced → Oxapampa
(25, 39, 250, 5.0, 'Comfort'),
(25, 39, 250, 5.0, 'VIP'),
(39, 25, 250, 5.0, 'Economico'), -- Oxapampa → La Merced
(39, 25, 250, 5.0, 'Comfort'),
(39, 25, 250, 5.0, 'VIP'),
(44, 17, 220, 4.5, 'Economico'), -- Pucará → Huancayo
(44, 17, 220, 4.5, 'Comfort'),
(44, 17, 220, 4.5, 'VIP'),
(17, 44, 220, 4.5, 'Economico'), -- Huancayo → Pucará
(17, 44, 220, 4.5, 'Comfort'),
(17, 44, 220, 4.5, 'VIP'),
(44, 25, 300, 6.0, 'Economico'), -- Pucará → La Merced
(44, 25, 300, 6.0, 'Comfort'),
(44, 25, 300, 6.0, 'VIP'),
(25, 44, 300, 6.0, 'Economico'), -- La Merced → Pucará
(25, 44, 300, 6.0, 'Comfort'),
(25, 44, 300, 6.0, 'VIP');



-- ================================
-- BLOQUE SUR COMPLETO (Zona Sur)
-- ================================

-- Rutas Lima ↔ Sur (largas y medias)
INSERT INTO [Rutas] (origen_id, destino_id, distancia_km, duracion_aprox_horas, categoria_disponible)
VALUES
(27, 2, 1000, 18.0, 'VIP'),   -- Lima → Arequipa
(2, 27, 1000, 18.0, 'VIP'),   -- Arequipa → Lima
(27, 20, 300, 5.5, 'Economico'), -- Lima → Ica
(27, 20, 300, 5.5, 'Comfort'),
(27, 20, 300, 5.5, 'VIP'),
(20, 27, 300, 5.5, 'Economico'), -- Ica → Lima
(20, 27, 300, 5.5, 'Comfort'),
(20, 27, 300, 5.5, 'VIP'),
(27, 32, 1200, 22.0, 'VIP'), -- Lima → Moquegua
(32, 27, 1200, 22.0, 'VIP'),
(27, 49, 1350, 24.0, 'VIP'), -- Lima → Tacna
(49, 27, 1350, 24.0, 'VIP'),
(27, 45, 950, 18.0, 'VIP'), -- Lima → Puerto Maldonado
(45, 27, 950, 18.0, 'VIP'),
(27, 14, 1100, 21.0, 'VIP'), -- Lima → Cusco
(14, 27, 1100, 21.0, 'VIP'),
(27, 21, 1100, 21.0, 'VIP'), -- Lima → Ilo
(21, 27, 1100, 21.0, 'VIP'),
(27, 29, 1050, 20.0, 'VIP'), -- Lima → Marcona
(29, 27, 1050, 20.0, 'VIP'),
(27, 36, 450, 8.0, 'Economico'), -- Lima → Nazca
(27, 36, 450, 8.0, 'Comfort'),
(27, 36, 450, 8.0, 'VIP'),
(36, 27, 450, 8.0, 'Economico'), -- Nazca → Lima
(36, 27, 450, 8.0, 'Comfort'),
(36, 27, 450, 8.0, 'VIP'),
(27, 31, 1000, 18.0, 'VIP'), -- Lima → Mollendo
(31, 27, 1000, 18.0, 'VIP'),
(2, 8, 160, 3.0, 'Economico'), -- Arequipa → Camaná
(8, 2, 160, 3.0, 'Economico'), -- Camaná → Arequipa
(20, 29, 150, 2.5, 'Economico'), -- Ica → Marcona
(29, 20, 150, 2.5, 'Economico'), -- Marcona → Ica
(21, 32, 180, 3.5, 'Economico'), -- Ilo → Moquegua
(32, 21, 180, 3.5, 'Economico'), -- Moquegua → Ilo
(31, 2, 170, 3.0, 'Economico'), -- Mollendo → Arequipa
(2, 31, 170, 3.0, 'Economico'), -- Arequipa → Mollendo
(14, 45, 560, 10.0, 'Economico'), -- Cusco → Puerto Maldonado
(14, 45, 560, 10.0, 'Comfort'),
(14, 45, 560, 10.0, 'VIP'),
(45, 14, 560, 10.0, 'Economico'), -- Puerto Maldonado → Cusco
(45, 14, 560, 10.0, 'Comfort'),
(45, 14, 560, 10.0, 'VIP'),
(14, 21, 580, 10.5, 'Economico'), -- Cusco → Ilo
(14, 21, 580, 10.5, 'Comfort'),
(14, 21, 580, 10.5, 'VIP'),
(21, 14, 580, 10.5, 'Economico'), -- Ilo → Cusco
(21, 14, 580, 10.5, 'Comfort'),
(21, 14, 580, 10.5, 'VIP'),
(31, 21, 250, 5.0, 'Economico'), -- Mollendo → Ilo
(31, 21, 250, 5.0, 'Comfort'),
(31, 21, 250, 5.0, 'VIP'),
(21, 31, 250, 5.0, 'Economico'), -- Ilo → Mollendo
(21, 31, 250, 5.0, 'Comfort'),
(21, 31, 250, 5.0, 'VIP');


select * from Rutas;
--delete from Rutas;

-- Buses VIP: 60 unidades, 2 pisos, primer piso 180°, segundo piso 160°
INSERT INTO [Buses] (placa, categoria, pisos, asientos_primer_piso, angulo_reclinacion_primer_piso,
                    asientos_segundo_piso, angulo_reclinacion_segundo_piso, modelo)
VALUES
('VIP001','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP002','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP003','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP004','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP005','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP006','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP007','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP008','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP009','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP010','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP011','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP012','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP013','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP014','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP015','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP016','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP017','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP018','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP019','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP020','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP021','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP022','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP023','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP024','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP025','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP026','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP027','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP028','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP029','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP030','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP031','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP032','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP033','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP034','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP035','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP036','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP037','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP038','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP039','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP040','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP041','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP042','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP043','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP044','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP045','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP046','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP047','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP048','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP049','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP050','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP051','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP052','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP053','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP054','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP055','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP056','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP057','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP058','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP059','VIP',2,30,180,35,160,'Mercedes 2020'),
('VIP060','VIP',2,30,180,35,160,'Mercedes 2020'),
('COM001','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM002','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM003','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM004','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM005','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM006','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM007','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM008','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM009','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM010','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM011','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM012','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM013','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM014','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM015','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM016','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM017','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM018','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM019','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM020','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM021','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM022','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM023','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM024','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM025','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM026','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM027','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM028','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM029','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM030','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM031','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM032','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM033','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM034','Comfort',2,40,160,45,140,'Mercedes 2019'),
('COM035','Comfort',2,40,160,45,140,'Mercedes 2019');

-- Buses Económico: 40 unidades, 1 piso, 50 asientos, reclinación 140°
INSERT INTO Buses (placa, categoria, pisos, asientos_primer_piso, angulo_reclinacion_primer_piso, modelo)
VALUES
('ECO001','Economico',1,50,140,'Volvo 2018'),
('ECO002','Economico',1,50,140,'Volvo 2018'),
('ECO003','Economico',1,50,140,'Volvo 2018'),
('ECO004','Economico',1,50,140,'Volvo 2018'),
('ECO005','Economico',1,50,140,'Volvo 2018'),
('ECO006','Economico',1,50,140,'Volvo 2018'),
('ECO007','Economico',1,50,140,'Volvo 2018'),
('ECO008','Economico',1,50,140,'Volvo 2018'),
('ECO009','Economico',1,50,140,'Volvo 2018'),
('ECO010','Economico',1,50,140,'Volvo 2018'),
('ECO011','Economico',1,50,140,'Volvo 2018'),
('ECO012','Economico',1,50,140,'Volvo 2018'),
('ECO013','Economico',1,50,140,'Volvo 2018'),
('ECO014','Economico',1,50,140,'Volvo 2018'),
('ECO015','Economico',1,50,140,'Volvo 2018'),
('ECO016','Economico',1,50,140,'Volvo 2018'),
('ECO017','Economico',1,50,140,'Volvo 2018'),
('ECO018','Economico',1,50,140,'Volvo 2018'),
('ECO019','Economico',1,50,140,'Volvo 2018'),
('ECO020','Economico',1,50,140,'Volvo 2018'),
('ECO021','Economico',1,50,140,'Volvo 2018'),
('ECO022','Economico',1,50,140,'Volvo 2018'),
('ECO023','Economico',1,50,140,'Volvo 2018'),
('ECO024','Economico',1,50,140,'Volvo 2018'),
('ECO025','Economico',1,50,140,'Volvo 2018'),
('ECO026','Economico',1,50,140,'Volvo 2018'),
('ECO027','Economico',1,50,140,'Volvo 2018'),
('ECO028','Economico',1,50,140,'Volvo 2018'),
('ECO029','Economico',1,50,140,'Volvo 2018'),
('ECO030','Economico',1,50,140,'Volvo 2018'),
('ECO031','Economico',1,50,140,'Volvo 2018'),
('ECO032','Economico',1,50,140,'Volvo 2018'),
('ECO033','Economico',1,50,140,'Volvo 2018'),
('ECO034','Economico',1,50,140,'Volvo 2018'),
('ECO035','Economico',1,50,140,'Volvo 2018'),
('ECO036','Economico',1,50,140,'Volvo 2018'),
('ECO037','Economico',1,50,140,'Volvo 2018'),
('ECO038','Economico',1,50,140,'Volvo 2018'),
('ECO039','Economico',1,50,140,'Volvo 2018'),
('ECO040','Economico',1,50,140,'Volvo 2018');

select * from buses;

----------------------------------------

-----------INSERT PARA HORARIOS---------
CREATE TABLE #SalidasFijas (hora_salida TIME);
INSERT INTO #SalidasFijas VALUES ('06:00:00'), ('12:00:00'), ('18:00:00');

-- Tabla final Horarios
CREATE TABLE HorariosTemp (
    ruta_id INT,
    bus_id INT,
    hora_salida TIME,
    hora_llegada TIME,
    activo BIT
);

DECLARE @bus_id INT = 1;

-- Cursor para recorrer todas las rutas
DECLARE ruta_cursor CURSOR FOR
SELECT ruta_id, distancia_km, categoria_disponible
FROM Rutas
WHERE activo = 1
ORDER BY ruta_id;

DECLARE @ruta_id INT, @distancia_km INT, @categoria VARCHAR(20), @velocidad FLOAT, @hora_salida TIME, @hora_llegada TIME;

OPEN ruta_cursor;
FETCH NEXT FROM ruta_cursor INTO @ruta_id, @distancia_km, @categoria;

WHILE @@FETCH_STATUS = 0
BEGIN
    -- Asignar velocidad según categoría
    IF @categoria = 'Economico'
        SET @velocidad = 70;
    ELSE IF @categoria = 'Confort'
        SET @velocidad = 80;
    ELSE IF @categoria = 'VIP'
        SET @velocidad = 90;
    ELSE
        SET @velocidad = 70; -- Por defecto

    -- Recorrer las 3 horas de salida fijas
    DECLARE salida_cursor CURSOR FOR
    SELECT hora_salida FROM #SalidasFijas;
    
    OPEN salida_cursor;
    FETCH NEXT FROM salida_cursor INTO @hora_salida;

    WHILE @@FETCH_STATUS = 0
    BEGIN
        -- Calcular hora de llegada
        SET @hora_llegada = DATEADD(MINUTE, (@distancia_km / @velocidad) * 60, @hora_salida);

        -- Insertar en tabla temporal
        INSERT INTO HorariosTemp (ruta_id, bus_id, hora_salida, hora_llegada, activo)
        VALUES (@ruta_id, @bus_id, @hora_salida, @hora_llegada, 1);

        SET @bus_id = @bus_id + 1;

        FETCH NEXT FROM salida_cursor INTO @hora_salida;
    END
    CLOSE salida_cursor;
    DEALLOCATE salida_cursor;

    FETCH NEXT FROM ruta_cursor INTO @ruta_id, @distancia_km, @categoria;
END

CLOSE ruta_cursor;
DEALLOCATE ruta_cursor;

-- Insert final en tabla Horarios
INSERT INTO Horarios (ruta_id, bus_id, hora_salida, hora_llegada, activo)
SELECT * FROM HorariosTemp;

DROP TABLE #SalidasFijas;
DROP TABLE HorariosTemp;


select * from Horarios;

----------------------------------------

-----------INSERT PARA PRECIOS----------
DECLARE @ruta_id INT = 1;
DECLARE @max_ruta INT;
DECLARE @distancia INT;
DECLARE @categoria VARCHAR(50);
DECLARE @horario VARCHAR(10);
DECLARE @precio DECIMAL(10,2);

-- Obtenemos el máximo ruta_id de la tabla Rutas
SELECT @max_ruta = MAX(ruta_id) FROM Rutas;

WHILE @ruta_id <= @max_ruta
BEGIN
    -- Obtenemos la distancia de la ruta
    SELECT @distancia = distancia_km FROM Rutas WHERE ruta_id = @ruta_id;

    -- Insertamos Económico (1 piso, asiento 140°)
    INSERT INTO Precios(ruta_id, categoria, precio, activo)
    VALUES (
        @ruta_id,
        'Economico',
        CASE WHEN @distancia*0.6 > 200 THEN 200 ELSE @distancia*0.6 END,
        1
    );

    -- Insertamos Confort (2 pisos, piso 1: 160°, piso 2: 140°)
    INSERT INTO Precios(ruta_id, categoria, precio, activo)
    VALUES (
        @ruta_id,
        'Confort',
        CASE WHEN @distancia*0.9 > 300 THEN 300 ELSE @distancia*0.9 END,
        1
    );

    INSERT INTO Precios(ruta_id, categoria, precio, activo)
    VALUES (
        @ruta_id,
        'Confort',
        CASE WHEN @distancia*0.85 > 300 THEN 300 ELSE @distancia*0.85 END,
        1
    );

    -- Insertamos VIP (2 pisos, piso 1: 180°, piso 2: 160°)
    INSERT INTO Precios(ruta_id, categoria, precio, activo)
    VALUES (
        @ruta_id,
        'VIP',
        CASE WHEN @distancia*1.3 > 300 THEN 300 ELSE @distancia*1.3 END,
        1
    );

    INSERT INTO Precios(ruta_id, categoria, precio, activo)
    VALUES (
        @ruta_id,
        'VIP',
        CASE WHEN @distancia*1.2 > 300 THEN 300 ELSE @distancia*1.2 END,
        1
    );

    -- Pasamos a la siguiente ruta
    SET @ruta_id = @ruta_id + 1;
END

SELECT * FROM Precios

-----------------------------
-----EJEMPLO DE TICKETS-------

INSERT INTO Tickets (
    ruta_id, bus_id, categoria, asiento, terminal_origen, terminal_destino, 
    fecha_salida, hora_salida, fecha_llegada, hora_llegada, precio, 
    pasajero_nombre, pasajero_dni, pasajero_telefono, pasajero_email, estado
)
VALUES
(1, 1, 'VIP', 'A01', 'Terminal Lima', 'Terminal Arequipa', '2025-12-01', '06:00:00', '2025-12-01', '22:00:00', 280.00, 'Juan Perez', '12345678', '987654321', 'juan.perez@mail.com', 'Pagado'),
(2, 2, 'VIP', 'A02', 'Terminal Arequipa', 'Terminal Lima', '2025-12-01', '06:30:00', '2025-12-01', '22:30:00', 280.00, 'Maria Lopez', '87654321', '987123456', 'maria.lopez@mail.com', 'Pagado'),
(3, 3, 'Comfort', 'B05', 'Terminal Lima', 'Terminal Cusco', '2025-12-02', '07:00:00', '2025-12-02', '21:00:00', 180.00, 'Carlos Gomez', '11223344', '987111222', 'carlos.gomez@mail.com', 'Pagado'),
(4, 4, 'Comfort', 'B06', 'Terminal Cusco', 'Terminal Lima', '2025-12-02', '08:00:00', '2025-12-02', '22:00:00', 180.00, 'Ana Rojas', '44332211', '987222333', 'ana.rojas@mail.com', 'Pagado'),
(5, 5, 'Economico', 'C10', 'Terminal Lima', 'Terminal Piura', '2025-12-03', '05:30:00', '2025-12-03', '15:30:00', 120.00, 'Luis Torres', '55667788', '987333444', 'luis.torres@mail.com', 'Pagado'),
(6, 6, 'Economico', 'C11', 'Terminal Piura', 'Terminal Lima', '2025-12-03', '06:00:00', '2025-12-03', '16:00:00', 120.00, 'Sofia Diaz', '88776655', '987444555', 'sofia.diaz@mail.com', 'Pagado'),
(7, 7, 'VIP', 'A03', 'Terminal Lima', 'Terminal Arequipa', '2025-12-04', '09:00:00', '2025-12-04', '23:00:00', 280.00, 'Miguel Chavez', '33445566', '987555666', 'miguel.chavez@mail.com', 'Pagado'),
(8, 8, 'VIP', 'A04', 'Terminal Arequipa', 'Terminal Lima', '2025-12-04', '10:00:00', '2025-12-04', '00:00:00', 280.00, 'Paola Vargas', '66554433', '987666777', 'paola.vargas@mail.com', 'Pagado'),
(9, 9, 'Comfort', 'B07', 'Terminal Lima', 'Terminal Trujillo', '2025-12-05', '06:00:00', '2025-12-05', '14:00:00', 150.00, 'Javier Castro', '77889900', '987777888', 'javier.castro@mail.com', 'Pagado'),
(10, 10, 'Comfort', 'B08', 'Terminal Trujillo', 'Terminal Lima', '2025-12-05', '07:00:00', '2025-12-05', '15:00:00', 150.00, 'Lucia Mendoza', '00998877', '987888999', 'lucia.mendoza@mail.com', 'Pagado'),
(11, 11, 'Economico', 'C12', 'Terminal Lima', 'Terminal Cajamarca', '2025-12-06', '05:00:00', '2025-12-06', '12:00:00', 110.00, 'Fernando Paredes', '22334455', '987999000', 'fernando.paredes@mail.com', 'Pagado'),
(12, 12, 'Economico', 'C13', 'Terminal Cajamarca', 'Terminal Lima', '2025-12-06', '06:00:00', '2025-12-06', '13:00:00', 110.00, 'Valeria Solis', '55443322', '987000111', 'valeria.solis@mail.com', 'Pagado'),
(13, 13, 'VIP', 'A05', 'Terminal Lima', 'Terminal Ica', '2025-12-07', '08:00:00', '2025-12-07', '16:00:00', 220.00, 'Diego Alvarado', '11224455', '987111333', 'diego.alvarado@mail.com', 'Pagado'),
(14, 14, 'VIP', 'A06', 'Terminal Ica', 'Terminal Lima', '2025-12-07', '09:00:00', '2025-12-07', '17:00:00', 220.00, 'Camila Huaman', '55441122', '987222444', 'camila.huaman@mail.com', 'Pagado'),
(15, 15, 'Comfort', 'B09', 'Terminal Lima', 'Terminal Huancayo', '2025-12-08', '06:30:00', '2025-12-08', '13:30:00', 160.00, 'Alberto Quispe', '66778899', '987333555', 'alberto.quispe@mail.com', 'Pagado');

SELECT * FROM Tickets

-----------------------------
-----EJEMPLO DE CLIENTE-------

INSERT INTO Clientes (nombre, apellido, dni, fecha_nacimiento, correo, telefono, direccion, fecha_registro, estado)
VALUES
('Juan', 'Pérez', '45123678', '1985-03-15', 'juan.perez@email.com', '987654321', 'Av. Los Olivos 123, Lima', GETDATE(), 1),
('María', 'Gonzales', '47896521', '1990-07-22', 'maria.gonzales@email.com', '987654322', 'Av. Arequipa 456, Lima', GETDATE(), 1),
('Carlos', 'Ramirez', '45217896', '1982-11-05', 'carlos.ramirez@email.com', '987654323', 'Jr. Lima 789, Cusco', GETDATE(), 1),
('Ana', 'Lopez', '47568912', '1995-01-30', 'ana.lopez@email.com', '987654324', 'Av. La Merced 234, Ayacucho', GETDATE(), 1),
('Luis', 'Fernandez', '46981235', '1988-09-10', 'luis.fernandez@email.com', '987654325', 'Av. Cajamarca 345, Cajamarca', GETDATE(), 1),
('Sofía', 'Torres', '45896321', '1992-04-18', 'sofia.torres@email.com', '987654326', 'Av. Amazonas 567, Bagua', GETDATE(), 1),
('Miguel', 'Castro', '46548923', '1987-12-03', 'miguel.castro@email.com', '987654327', 'Av. Industrial 678, Chimbote', GETDATE(), 1),
('Lucía', 'Rojas', '47215896', '1993-08-12', 'lucia.rojas@email.com', '987654328', 'Av. Grau 890, Piura', GETDATE(), 1),
('Jorge', 'Vargas', '48123654', '1980-06-25', 'jorge.vargas@email.com', '987654329', 'Av. Panamericana 123, Trujillo', GETDATE(), 1),
('Camila', 'Mendoza', '47986512', '1996-02-14', 'camila.mendoza@email.com', '987654330', 'Av. Juliaca 456, Puno', GETDATE(), 1),
('Diego', 'Salazar', '45478963', '1984-10-20', 'diego.salazar@email.com', '987654331', 'Av. Arequipa 789, Arequipa', GETDATE(), 1),
('Valentina', 'Cruz', '46781234', '1991-05-06', 'valentina.cruz@email.com', '987654332', 'Jr. Tacna 234, Tacna', GETDATE(), 1),
('Fernando', 'Ramos', '45236987', '1989-03-17', 'fernando.ramos@email.com', '987654333', 'Av. Balta 345, Moquegua', GETDATE(), 1),
('Paula', 'Santos', '47896543', '1994-11-11', 'paula.santos@email.com', '987654334', 'Av. Panamericana Norte 567, Sullana', GETDATE(), 1),
('Ricardo', 'Alvarado', '46981247', '1986-07-29', 'ricardo.alvarado@email.com', '987654335', 'Av. Javier Prado 678, Lima', GETDATE(), 1);

-----------------------------
-----EJEMPLO DE PAGOS-------
INSERT INTO Pagos (ticket_id, fecha_pago, hora_pago, metodo_pago, monto, estado_pago)
VALUES
(1, '2025-12-01', '10:00:00', 'Tarjeta', 120.00, 'Pagado'),
(2, '2025-12-01', '10:05:00', 'Tarjeta', 150.00, 'Pagado'),
(3, '2025-12-02', '11:15:00', 'Yape', 180.00, 'Pagado'),
(4, '2025-12-02', '11:20:00', 'Yape', 200.00, 'Pagado'),
(5, '2025-12-03', '09:30:00', 'Efectivo', 90.00, 'Pagado'),
(6, '2025-12-03', '09:35:00', 'Efectivo', 110.00, 'Pagado'),
(7, '2025-12-04', '14:00:00', 'Plin', 160.00, 'Pagado'),
(8, '2025-12-04', '14:05:00', 'Plin', 140.00, 'Pagado'),
(9, '2025-12-05', '12:45:00', 'Tarjeta', 130.00, 'Pagado'),
(10,'2025-12-05', '12:50:00', 'Tarjeta', 170.00, 'Pagado'),
(11,'2025-12-06', '15:00:00', 'Yape', 190.00, 'Pagado'),
(12,'2025-12-06', '15:05:00', 'Yape', 210.00, 'Pagado'),
(13,'2025-12-07', '08:00:00', 'Efectivo', 100.00, 'Pagado'),
(14,'2025-12-07', '08:05:00', 'Efectivo', 120.00, 'Pagado'),
(15,'2025-12-08', '16:30:00', 'Plin', 220.00, 'Pagado');

SELECT * FROM Pagos