<?php include('./include/header.php'); ?>
<?php include('./include/body.php'); ?>
<?php include('./include/footer.php'); ?>

<style> *{
    margin:0;
    padding:0;
    box-sizing:border-box;
}
body{
    font-family: 'Segoe UI', sans-serif;
    background:#f8f8f8;
    scroll-behavior:smooth;
}

/* HOJA DE VIDA COMO TAL */
.hoja-vida{
    max-width:1000px;
    margin:150px auto 50px auto;
    background:white;
    display:flex;
    border-radius:12px;
    overflow:hidden;
    box-shadow:0 10px 25px rgba(0,0,0,0.1);
}
.lado{
    width:30%;
    background:#c40000;
    color:white;
    padding:30px;
    text-align:center;
}
.lado p{
    margin-top: 4px;
}
.foto{
    width:150px;
    height:180px;
    margin:auto;
    border-radius:8px;
    overflow:hidden;
    border:3px solid white;
}
.foto img{
    width:100%;
    height:100%;
    object-fit:cover;
}
.lateral h3{
    margin-top:25px;
    border-bottom:1px solid rgba(255,255,255,0.5);
    padding-bottom:5px;
}
.lateral p{
    margin:8px 0;
    font-size:14px;
}
.contenido{
    width:70%;
    padding:40px;
}
.contenido h1{
    color:#333;
}
.contenido strong{
    color:#c40000;
}
.contenido h2{
    margin-top:30px;
    margin-bottom:10px;
    border-left:5px solid #c40000;
    padding-left:10px;
}
.contenido p{
    margin:8px 0;
    color:#555;
}
/*  PROYECTOS  */
.proyectos{
    max-width:1100px;
    margin:80px auto;
    padding:20px;
}
.proyectos h2{
    text-align:center;
    margin-bottom:40px;
    color:#c40000;
}
.sombproyectos{
    display:grid;
    grid-template-columns:repeat(auto-fit, minmax(250px,1fr));
    gap:25px;
}
.cuatodas{
    background:white;
    border-radius:10px;
    overflow:hidden;
    box-shadow:0 8px 20px rgba(0,0,0,0.1);
    transition:0.3s;
}
.cuatodas:hover{
    transform:translateY(-5px);
}
.cuatodas img{
    width:100%;
    height:160px;
    object-fit:cover;
}
.cuatodas .info{
    padding:15px;
}
.cuatodas h4{
    margin-bottom:10px;
    color:#c40000;
}
/* FOOTER  */
footer{
    background:#c40000;
    color:white;
    text-align:center;
    padding:25px;
    margin-top:50px;
}
footer p{
    margin:5px 0;
}
/*  pa que cuando merme tamaño quede mela :) */
@media(max-width:768px){
    .hoja-vida{
        flex-direction:column;
    }
    .lateral, .contenido{
        width:100%;
    }
}

</style>
</head>
</body>
</html>
