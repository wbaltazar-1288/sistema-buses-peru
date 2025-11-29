-- ============================================
-- PRECIOS CORRECTOS - 476 Rutas
-- Base de datos: BusesDB
-- Un precio por ruta según su categoría
-- ============================================

USE BusesDB;
GO

-- Limpiar precios existentes
DELETE FROM Precios;
GO

-- Insertar 476 precios (uno por ruta según su categoría)
INSERT INTO Precios (ruta_id, categoria, precio) 
SELECT 
    ruta_id,
    categoria_disponible,
    CASE 
        WHEN categoria_disponible IN ('Económico', 'Economico') THEN 
            CEILING((55 + (distancia_km * 0.088)) / 5) * 5
        WHEN categoria_disponible IN ('Comfort', 'Confort') THEN 
            CEILING((75 + (distancia_km * 0.120)) / 5) * 5
        WHEN categoria_disponible = 'VIP' THEN 
            CEILING((95 + (distancia_km * 0.150)) / 5) * 5
    END
FROM Rutas
ORDER BY ruta_id;
GO

-- Verificación
SELECT COUNT(*) as total_precios FROM Precios;
SELECT categoria, COUNT(*) as cantidad, MIN(precio) as min_precio, MAX(precio) as max_precio 
FROM Precios 
GROUP BY categoria;
GO
