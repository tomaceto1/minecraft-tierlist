const buscador = document.getElementById("search");

buscador.addEventListener("keyup", function(){

let texto = buscador.value.toLowerCase();

let jugadores = document.querySelectorAll(".player");

jugadores.forEach(function(jugador){

let nombre = jugador.querySelector("h2").innerText.toLowerCase();

if(nombre.includes(texto)){

jugador.style.display="block";

}else{

jugador.style.display="none";

}

});

});