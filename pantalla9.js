function actualizarCuenta(){

const destino = new Date("2027-02-06T00:00:00").getTime();

const ahora = new Date().getTime();

const diferencia = destino - ahora;

const dias = Math.floor(diferencia / (1000*60*60*24));

const horas = Math.floor((diferencia % (1000*60*60*24))/(1000*60*60));

const minutos = Math.floor((diferencia % (1000*60*60))/(1000*60));

const segundos = Math.floor((diferencia % (1000*60))/1000);

document.getElementById("dias").innerHTML=dias;

document.getElementById("horas").innerHTML=horas.toString().padStart(2,"0");

document.getElementById("minutos").innerHTML=minutos.toString().padStart(2,"0");

document.getElementById("segundos").innerHTML=segundos.toString().padStart(2,"0");

}

actualizarCuenta();

setInterval(actualizarCuenta,1000);