window.onload = function () {

    const titulo = document.querySelector("h1");
    const frase = document.querySelector(".frase");
    const tarjeta = document.querySelector(".tarjeta");
    const mensaje = document.querySelector(".mensaje");
    const boton = document.getElementById("continuar");

    titulo.style.opacity = "0";
    frase.style.opacity = "0";
    tarjeta.style.opacity = "0";
    mensaje.style.opacity = "0";
    boton.style.opacity = "0";

    setTimeout(() => {
        titulo.style.opacity = "1";
    }, 300);

    setTimeout(() => {
        frase.style.opacity = "1";
    }, 900);

    setTimeout(() => {
        tarjeta.style.opacity = "1";
    }, 1500);

    setTimeout(() => {
        mensaje.style.opacity = "1";
    }, 2200);

    setTimeout(() => {
        boton.style.opacity = "1";
    }, 2800);

    boton.onclick = function () {

        window.location.href = "pantalla7.html";

    };

};