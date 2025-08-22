<?php
header('Content-Type: application/json');

require 'conexion.php';

$user = $_POST['username'];
$pass = $_POST['password'];
$rol = $_POST['rol'];

$hashed_password = password_hash($pass, PASSWORD_DEFAULT);

$stmt = $conn->prepare("INSERT INTO usuarios (username, password, rol) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $user, $hashed_password, $rol);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "¡Usuario registrado con éxito!"]);
} else {
    echo json_encode(["success" => false, "message" => "Error al registrar: " . $stmt->error]);
}

$stmt->close();
$conn->close();
?>