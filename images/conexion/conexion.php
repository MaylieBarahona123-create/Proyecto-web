<?php
// Los datos de tu hosting
$servername = "localhost";
$username = "el_nombre_completo_del_usuario_que_creaste";
$password = "la_contraseña_del_usuario_que_creaste";
$dbname = "u649514785_proyecto_web_db"; // Este es el nombre correcto

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "Error de conexión: " . $conn->connect_error]));
}
?>