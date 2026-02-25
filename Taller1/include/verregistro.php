
<?php
session_start();
session_destroy();


$clave_correcta = "univalle"; 


if(isset($_POST["clave"])) {
    if($_POST["clave"] === $clave_correcta) {
        $_SESSION["acceso"] = true;
    } else {
        $error = "Contraseña incorrecta";
    }
}

if(!isset($_SESSION["acceso"])) {
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Acceso restringido</title>
<style>
body{
    font-family: Arial;
    background:#f2f2f2;
    display:flex;
    justify-content:center;
    align-items:center;
    height:100vh;
}

.box{
    background:white;
    padding:30px;
    border-radius:10px;
    width:300px;
    box-shadow:0 5px 15px rgba(0,0,0,0.2);
    text-align:center;
}

input{
    width:100%;
    padding:10px;
    margin:10px 0;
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
}

.error{
    color:red;
    font-size:14px;
}
</style>
</head>
<body>

<div class="box">
    <h3>Acceso Administrador</h3>

    <?php if(isset($error)) echo "<div class='error'>$error</div>"; ?>

    <form method="POST">
        <input type="password" name="clave" placeholder="Ingrese contraseña" required>
        <button type="submit">Entrar</button>
    </form>
</div>

</body>
</html>

<?php
exit();
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Registros</title>
<style>

.container{
    background:white;
    padding:30px;
    border-radius:10px;
    max-width:800px;
    margin:auto;
    box-shadow:0 5px 15px rgba(0,0,0,0.2);
    margin-top:100px;
}

.registro{
    padding:10px;
    border-bottom:1px solid #ddd;
}
</style>
</head>
<body>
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
</header>

<div class="container">
    <h2>Lista de Registros</h2>

    <?php
    if(file_exists("datos.txt")){
        $lineas = file("datos.txt");
        foreach($lineas as $linea){
            echo "<div class='registro'>$linea</div>";
        }
    } else {
        echo "No hay registros aún.";
    }
    ?>
</div>

</body>
</html>