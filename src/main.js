import "./style.css";

document.querySelector("#app").innerHTML = `
<div id="intro" class="intro">

    <h3 class="subtitulo">
        Entre miles de millones de estrellas...
    </h3>

    <h1 class="titulo">
        Para mi Melo ❤️
    </h1>

    <img src="/gatito.gif" class="gatito">

    <button id="entrar">
        ✨ Entrar ✨
    </button>

    <audio id="music" loop>
        <source src="/those_eyes.mp3" type="audio/mpeg">
    </audio>

</div>

<div id="carta" class="carta">

    <h2>💖 Para mi universo 💖</h2>

    <p>
        Hola mi Melo ❤️

        Quería hacer algo diferente para ti.

        Algo que pudieras abrir cuando quisieras y que te recordara lo especial que eres para mí.

        Gracias por cada risa, cada conversación y cada momento bonito que hemos compartido.

        Tú has logrado convertir momentos simples en recuerdos que guardo con muchísimo cariño.
    </p>

    <div class="estrellita">
    ✨ ✨ ✨
</div>

<img
    src="/spider_man.png"
    class="spiderman"
/>

    <button id="siguiente">
        Abrir Sorpresa ✨
    </button>

</div>
`;

const intro = document.getElementById("intro");
const carta = document.getElementById("carta");
const btnEntrar = document.getElementById("entrar");
const btnSiguiente = document.getElementById("siguiente");
const music = document.getElementById("music");

carta.style.display = "none";

btnEntrar.addEventListener("click", () => {

    music.currentTime = 0;
    music.play();

    const titulo = document.querySelector(".titulo");
    const subtitulo = document.querySelector(".subtitulo");
    const gatito = document.querySelector(".gatito");

    titulo.style.transition = "1s";
    subtitulo.style.transition = "1s";
    gatito.style.transition = "1.5s";
    btnEntrar.style.transition = "0.5s";

    titulo.style.transform = "translateY(-150px)";
    titulo.style.opacity = "0";

    subtitulo.style.transform = "translateY(-100px)";
    subtitulo.style.opacity = "0";

    gatito.style.transform = "scale(2)";
    gatito.style.opacity = "0";

    btnEntrar.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";
        carta.style.display = "block";

    }, 1500);

});

btnSiguiente.addEventListener("click", () => {

    carta.style.opacity = "0";

    setTimeout(() => {

        sessionStorage.setItem(
            "musicTime",
            music.currentTime
        );

        window.location.href = "/tunel.html";

    }, 1000);

});

/* ===========================
   GALAXIA ROSADA DE FONDO
=========================== */

const canvas = document.createElement("canvas");

canvas.id = "galaxia";

document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.zIndex = "-1";

const estrellas = [];

for(let i = 0; i < 1800; i++){

    estrellas.push({

        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,

        size: Math.random() * 2 + 0.5,

        color:
        Math.random() > 0.5
        ? "#ff66cc"
        : "#ff99dd"

    });

}

let targetX = 0;
let targetY = 0;

let offsetX = 0;
let offsetY = 0;

window.addEventListener("mousemove",(e)=>{

    targetX =
    (e.clientX - window.innerWidth/2) * 0.03;

    targetY =
    (e.clientY - window.innerHeight/2) * 0.03;

});

function animar(){

    offsetX += (targetX - offsetX) * 0.03;
    offsetY += (targetY - offsetY) * 0.03;

    ctx.fillStyle = "black";
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    estrellas.forEach(star=>{

    // movimiento lento

    star.y += 0.2 + star.size * 0.1;

    if(star.y > canvas.height){

        star.y = -10;
        star.x = Math.random() * canvas.width;

    }

    ctx.fillStyle = star.color;

    ctx.shadowBlur = 15;
    ctx.shadowColor = star.color;

    ctx.beginPath();

    ctx.arc(

        star.x + offsetX,
        star.y + offsetY,

        star.size,

        0,
        Math.PI * 2

    );

    ctx.fill();

});
    requestAnimationFrame(
        animar
    );

}

animar();

window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});