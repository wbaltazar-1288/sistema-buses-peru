<?php
require_once("../config/db.php");


class RutasService {

    public static function validarRuta($origen, $destino) {
        global $conn;

        $sql = "SELECT COUNT(*) AS total
                FROM Rutas
                WHERE origen_id = ? AND destino_id = ? AND activo = 1";

        $params = [$origen, $destino];
        $stmt = sqlsrv_query($conn, $sql, $params);

        if ($stmt === false) return false;

        $data = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
        return $data["total"] > 0;
    }

}
?>
