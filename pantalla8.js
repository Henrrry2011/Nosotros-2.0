window.onload = function(){

const botones = document.querySelectorAll(".canjear");

botones.forEach(function(boton){

boton.onclick = function(){

let texto = boton.innerHTML;

if(texto.includes("Café")){

boton.innerHTML="☕ Café reservado ❤️";

}

else if(texto.includes("Gustito")){

boton.innerHTML="🍰 Gustito reservado ❤️";

}

else if(texto.includes("Película")){

boton.innerHTML="🎬 Película reservada ❤️";

}

else{

boton.innerHTML="🎁 Sorpresa reservada ❤️";

}

boton.style.background="#27ae60";

boton.disabled=true;

};

});

};