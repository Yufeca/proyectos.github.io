<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Hoja de Vida</title>

<body>

<header>
    <div class="barra">
        <div class="logo">
            <img src="img/logo_univalle.png" alt="">
            <h2>Hoja de Vida</h2>
        </div>
        <nav>
            <a href="./index.php">Inicio</a>
            <a href="index.php#proyectos">Proyectos</a>
            <a href="include/registro.php">Contacto</a>
        </nav>
    </div>
    <style>
        /*  NAVBAR */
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
</header>