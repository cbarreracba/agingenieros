<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Método no permitido"]);
    exit();
}

$target_dir = "uploads/";
if (!file_exists($target_dir)) {
    mkdir($target_dir, 0777, true);
}

if (!isset($_FILES["file"])) {
    http_response_code(400);
    echo json_encode(["error" => "No se envió ningún archivo"]);
    exit();
}

$file = $_FILES["file"];
$imageFileType = strtolower(pathinfo($file["name"], PATHINFO_EXTENSION));
$allowed_types = array("jpg", "jpeg", "png", "gif", "webp");

if (!in_array($imageFileType, $allowed_types)) {
    http_response_code(400);
    echo json_encode(["error" => "Solo se permiten archivos JPG, JPEG, PNG, GIF y WEBP."]);
    exit();
}

// Generar nombre único
$new_filename = uniqid() . '.' . $imageFileType;
$target_file = $target_dir . $new_filename;

if (move_uploaded_file($file["tmp_name"], $target_file)) {
    // Devolver la URL relativa o absoluta
    $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http";
    $host = $_SERVER['HTTP_HOST'];
    $url = $protocol . "://" . $host . "/" . $target_file;
    
    echo json_encode(["success" => true, "url" => $url]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Hubo un error al subir el archivo."]);
}
?>
