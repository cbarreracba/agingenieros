<?php
// Configuración de errores (Log en archivo, no en pantalla)
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', 'smtp_errors.log');
error_reporting(E_ALL);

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

$input = json_decode(file_get_contents('php://input'), true);

if (!$input || empty($input['nombre']) || empty($input['email']) || empty($input['mensaje'])) {
    http_response_code(400);
    echo json_encode(["error" => "Faltan datos obligatorios"]);
    exit();
}

// --- CONFIGURACIÓN SMTP (DONWEB/FEROZO) ---
// Actualizado según panel de control
define('SMTP_HOST', 'l0070680.ferozo.com'); 
define('SMTP_PORT', 465); // Puerto SSL
define('SMTP_USER', 'info@agmas.com.ar');
define('SMTP_PASS', '@quq9ty2bQ'); 
define('SMTP_FROM', 'info@agmas.com.ar');
define('SMTP_FROM_NAME', 'AG+ Web');

// Destinatarios
$recipients = ["info@agmas.com.ar", "cbarreracba@gmail.com"];

// Datos del formulario
$nombre = strip_tags($input['nombre']);
$email_cliente = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
$mensaje_cliente = strip_tags($input['mensaje']);

// Asunto y Cuerpo
$subject = "Nuevo Contacto Web: $nombre";
$body = "Has recibido una nueva consulta desde la web.\n\n";
$body .= "Nombre: $nombre\n";
$body .= "Email: $email_cliente\n";
$body .= "Mensaje:\n$mensaje_cliente\n\n";
$body .= "Fecha: " . date("d/m/Y H:i:s");

// --- CLASE SMTP NATIVA SIMPLIFICADA ---
class SimpleSMTP {
    private $socket;

    public function send($to_array, $subject, $message, $replyTo) {
        $context = stream_context_create([
            'ssl' => [
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true
            ]
        ]);

        // 1. Conexión
        $this->socket = stream_socket_client("ssl://" . SMTP_HOST . ":" . SMTP_PORT, $errno, $errstr, 30, STREAM_CLIENT_CONNECT, $context);
        if (!$this->socket) throw new Exception("Error conexión SMTP: $errstr ($errno)");
        $this->read();

        // 2. Handshake
        $this->cmd("EHLO " . $_SERVER['SERVER_NAME']);
        
        // 3. Autenticación
        $this->cmd("AUTH LOGIN");
        $this->cmd(base64_encode(SMTP_USER));
        $this->cmd(base64_encode(SMTP_PASS));

        // 4. Remitente
        $this->cmd("MAIL FROM: <" . SMTP_USER . ">");

        // 5. Destinatarios
        foreach($to_array as $email) {
            $this->cmd("RCPT TO: <" . trim($email) . ">");
        }

        // 6. Data
        $this->cmd("DATA");

        // Construcción de Cabeceras
        $headers = "MIME-Version: 1.0\r\n";
        $headers .= "Date: " . date('r') . "\r\n";
        $headers .= "From: " . SMTP_FROM_NAME . " <" . SMTP_FROM . ">\r\n";
        $headers .= "Reply-To: " . $replyTo . "\r\n";
        $headers .= "To: " . implode(", ", $to_array) . "\r\n"; // Solo visual
        $headers .= "Subject: " . $subject . "\r\n";
        $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
        $headers .= "X-Mailer: PHP/SimpleSMTP\r\n";

        $data = $headers . "\r\n" . $message . "\r\n.";
        $this->cmd($data);

        // 7. Salir
        $this->cmd("QUIT");
        fclose($this->socket);
        
        return true;
    }

    private function cmd($command) {
        fwrite($this->socket, $command . "\r\n");
        $response = $this->read();
        // Códigos de error SMTP suelen empezar con 4 o 5
        if (substr($response, 0, 1) == '4' || substr($response, 0, 1) == '5') {
            throw new Exception("Error SMTP enviando comando '$command': $response");
        }
    }

    private function read() {
        $data = "";
        while ($str = fgets($this->socket, 515)) {
            $data .= $str;
            if (substr($str, 3, 1) == " ") { break; }
        }
        return $data;
    }
}

// --- EJECUCIÓN ---
try {
    $smtp = new SimpleSMTP();
    $smtp->send($recipients, $subject, $body, $email_cliente);
    echo json_encode(["success" => true, "message" => "Correo enviado correctamente vía SMTP."]);
} catch (Exception $e) {
    error_log($e->getMessage()); // Guardar error técnico en log
    http_response_code(500);
    echo json_encode([
        "error" => "Error de conexión SMTP.", 
        "debug" => "Revise smtp_errors.log. Posible credencial incorrecta o bloqueo de puerto 465."
    ]);
}
?>