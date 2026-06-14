let total = 0;

function plantar(){

total++;

document.getElementById("contador").innerHTML = total;

}

let tamanhoFonte = 16;

function aumentarFonte(){

tamanhoFonte += 2;

document.body.style.fontSize =
tamanhoFonte + "px";

}

function diminuirFonte(){

tamanhoFonte -= 2;

if(tamanhoFonte < 12){
tamanhoFonte = 12;
}

document.body.style.fontSize =
tamanhoFonte + "px";

}

function modoEscuro(){

document.body.classList.toggle("dark");

}