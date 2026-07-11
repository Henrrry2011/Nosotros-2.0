const botones = document.querySelectorAll(".opcion");

botones.forEach(boton => {

    boton.onclick = function(){

        alert("😊 Buena elección... pero déjame mostrarte la respuesta correcta ❤️");

        window.location.href = "pantalla5.html";

    }

});