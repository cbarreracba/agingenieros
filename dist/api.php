<?php
// CONFIGURACIÓN DE BASE DE DATOS
$host = "localhost";
$user = "l0070680_agplus";
$password = "mewaweGO81";
$dbname = "l0070680_agplus";

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Manejo de preflight request para CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Conexión
$conn = new mysqli($host, $user, $password, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    die(json_encode(["error" => "Conexión fallida a la base de datos: " . $conn->connect_error]));
}

// Asegurar UTF-8
$conn->set_charset("utf8");

// Crear tabla si no existe (Automático)
$table_sql = "CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(255) PRIMARY KEY,
    content LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";
if (!$conn->query($table_sql)) {
    die(json_encode(["error" => "Error inicializando tabla: " . $conn->error]));
}

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $sql = "SELECT content FROM projects ORDER BY created_at DESC";
        $result = $conn->query($sql);
        $projects = [];
        if ($result && $result->num_rows > 0) {
            while($row = $result->fetch_assoc()) {
                // Decodificamos el JSON guardado en la base de datos
                $decoded = json_decode($row['content'], true);
                if ($decoded) {
                    $projects[] = $decoded;
                }
            }
        }
        echo json_encode($projects);
        break;

    case 'POST':
        // Leer el JSON enviado por React
        $inputJSON = file_get_contents('php://input');
        $input = json_decode($inputJSON, true);
        
        if (!$input || !isset($input['id'])) {
            http_response_code(400);
            echo json_encode(["error" => "Datos inválidos o faltantes"]);
            exit();
        }

        $id = $conn->real_escape_string($input['id']);
        // Guardamos todo el objeto JSON crudo en la columna content
        $content = $conn->real_escape_string($inputJSON);

        // Insertar o Actualizar (Upsert)
        $sql = "INSERT INTO projects (id, content) VALUES ('$id', '$content') 
                ON DUPLICATE KEY UPDATE content='$content'";

        if ($conn->query($sql) === TRUE) {
            echo json_encode(["message" => "Proyecto guardado correctamente", "id" => $id]);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Error al guardar en BD: " . $conn->error]);
        }
        break;

    case 'DELETE':
        if (isset($_GET['id'])) {
            $id = $conn->real_escape_string($_GET['id']);
            $sql = "DELETE FROM projects WHERE id='$id'";
            if ($conn->query($sql) === TRUE) {
                echo json_encode(["message" => "Proyecto eliminado"]);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Error al eliminar de BD"]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["error" => "ID no proporcionado"]);
        }
        break;
        
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
        break;
}

$conn->close();
?>