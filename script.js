window.onload = function () {

    const titulo = document.querySelector("h1");
    const subtitulo = document.querySelector("h2");
    const frase = document.querySelector("p");
    const boton = document.querySelector("button");

    titulo.classList.add("mostrar");

    setTimeout(() => {
        subtitulo.classList.add("mostrar");
    }, 400);

    setTimeout(() => {
        frase.classList.add("mostrar");
    }, 900);

    setTimeout(() => {
        boton.classList.add("mostrar");
    }, 1400);

    document.getElementById("comenzar").addEventListener("click", function () {

        document.body.classList.add("fadeOut");

        setTimeout(() => {
    window.location.href = "carta.html";
}, 900);

    });

};
