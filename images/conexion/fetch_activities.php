<?php
header('Content-Type: application/json');

require 'conexion.php';

$sql = "SELECT id, actividad, fecha FROM actividades";
$result = $conn->query($sql);

$data = [];
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}

echo json_encode(["success" => true, "data" => $data]);

$conn->close();
?>