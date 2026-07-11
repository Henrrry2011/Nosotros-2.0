const mensaje = `No siempre hacen falta grandes ocasiones para recordarte lo importante que eres para mí.

Desde que llegaste a mi vida entendí que los mejores momentos no dependen del lugar, sino de la persona con quien los compartes.

Hoy quiero regalarte algo más que un viaje.

Quiero regalarte nuevos recuerdos, nuevas risas y una aventura que viviremos juntos.

Espero que este sea solo el primero de muchos destinos que descubriremos de la mano.

Con todo mi amor... ❤️`;

const texto = document.getElementById("texto");
const firma = document.querySelector(".firma");
const boton = document.getElementById("continuar");

let i = 0;

boton.style.opacity = "0";
firma.style.opacity = "0";

function escribir() {

    if (i < mensaje.length) {

        texto.innerHTML += mensaje.charAt(i);

        i++;

        setTimeout(escribir, 25);

    } else {

        firma.style.opacity = "1";
boton.style.opacity = "1";

boton.style.display = "inline-block";
boton.style.opacity = "1";

    }

}

window.onload = escribir;

boton.onclick = function () {

    window.location.href = "pantalla3.html";

};