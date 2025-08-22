<?php
session_start();
header('Content-Type: application/json');

require 'conexion.php';

$user = $_POST['username'];
$pass = $_POST['password'];

$stmt = $conn->prepare("SELECT id, password, rol FROM usuarios WHERE username = ?");
$stmt->bind_param("s", $user);
$stmt->execute();
$stmt->store_result();
$stmt->bind_result($id, $hashed_password_from_db, $rol);
$stmt->fetch();
$stmt->close();

if (password_verify($pass, $hashed_password_from_db)) {
    $_SESSION['loggedin'] = true;
    $_SESSION['username'] = $user;
    $_SESSION['rol'] = $rol;
    setcookie("username", urlencode($user), time() + 3600, "/");
    setcookie("rol", urlencode($rol), time() + 3600, "/");
    echo json_encode(["success" => true, "message" => "Inicio de sesión exitoso.", "rol" => $rol]);
} else {
    echo json_encode(["success" => false, "message" => "Usuario o contraseña incorrectos."]);
}

$conn->close();
?>