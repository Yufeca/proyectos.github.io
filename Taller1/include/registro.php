<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Registro</title>
<header>
    <div class="barra">
        <div class="logo">
            <img src="../img/logo_univalle.png" alt="">
            <h2>Hoja de Vida</h2>
        </div>
        <nav>
            <a href="../index.php">Inicio</a>
            <a href="../#proyectos">Proyectos</a>
            <a href="registro.php">Contacto</a>
        </nav>
    </div>
</header>

<?php

date_default_timezone_set("America/Bogota");

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $nombre = $_POST["nombre"];
    $email = $_POST["email"];
    $telefono = $_POST["telefono"];
    $ciudad = $_POST["ciudad"];

    $fecha = date("Y-m-d H:i:s");

    $registro = "$fecha | $nombre | $email | $telefono | $ciudad" . PHP_EOL;

    file_put_contents("datos.txt", $registro, FILE_APPEND);

    $mensaje = "Registro guardado correctamente";
}

session_start();

if(isset($_POST["clave"])) {
    if($_POST["clave"] === $clave_correcta) {
        $_SESSION["acceso"] = true;
    } else {
        $error = "Contraseña incorrecta";
    }
}
?>

<center>
<div class="form-box">

    <h2 style ="padding-top:12px; padding-bottom:12px;">Registro</h2>

    <?php if(isset($mensaje)) echo "<div class='mensaje'>$mensaje</div>"; ?>

    <form method="POST">
        <input type="text" name="nombre" placeholder="Nombre completo" required>
        <input type="email" name="email" placeholder="Correo" required>
        <input type="text" name="telefono" placeholder="Teléfono" required>
        <input type="text" name="ciudad" placeholder="Ciudad" required>

        <button type="submit">Guardar</button>
    </form>

    <a class ="ver" href="verregistro.php">Ver registros</a>

    <style>
    .form-box{
        background:white;
        padding:30px;
        width:350px;
        border-radius:10px;
        box-shadow:0 5px 15px rgba(0,0,0,0.2);
        margin-top: 150px;
    }

    input{
        width:100%;
        padding:10px;
        margin:8px 0;
        border-radius:6px;
        border:1px solid #ccc;
    }

    button{
        width:100%;
        padding:10px;
        background:black;
        color:white;
        border:none;
        border-radius:6px;
        cursor:pointer;
        margin-top:12px;
    }

    button:hover{
        background:#333;
    }

    .mensaje{
        color:green;
        text-align:center;
        margin-bottom:10px;
    }

    .ver{
        display:block;
        text-align:center;
        margin-top:15px;
        text-decoration:none;
    }
    </style>

</div>
</center>

<style>
header{
    position:fixed;
    top:0;
    width:100%;
    background:white;
    box-shadow:0 3px 10px rgba(0,0,0,0.1);
    z-index:1000;
}
.barra{
    max-width:1200px;
    margin:auto;
    display:flex;
    justify-content:space-between;
    align-items:center;
    padding:15px 20px;
}
.logo{
    display:flex;
    align-items:center;
    gap:10px;
}
.logo img{
    height:50px;
}
.logo h2{
    color:#c40000;
}
nav a{
    text-decoration:none;
    color:#333;
    margin-left:25px;
    font-weight:500;
    transition:0.3s;
}

nav a:hover{
    color:#c40000;
}

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}
body{
    font-family: 'Segoe UI', sans-serif;
    background:#f8f8f8;
    scroll-behavior:smooth;
}
</style>