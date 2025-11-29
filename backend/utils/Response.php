<?php
class Response {
    public static function success($data = []) {
        echo json_encode([
            "status" => "success",
            "data" => $data
        ]);
        exit;
    }

    public static function error($message, $details = null) {
        echo json_encode([
            "status" => "error",
            "message" => $message,
            "details" => $details
        ]);
        exit;
    }
}
?>
