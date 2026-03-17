// -------------------------------------
// Gestión de pestañas (NO MODIFICAR)
// -------------------------------------

const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".panel");

for (const button of tabButtons) {
    button.addEventListener("click", function () {
        const targetId = button.dataset.tab;

        for (const tabButton of tabButtons) {
            tabButton.classList.remove("active");
        }

        for (const panel of panels) {
            panel.classList.remove("active");
        }

        button.classList.add("active");
        document.getElementById(targetId).classList.add("active");
    });
}

// -------------------------------------
// 1. Adivina el número
// -------------------------------------

// TODO: Variables del juego
const inputNumero = document.querySelector("#inputNumero");
const btnComprobarNumero = document.querySelector("#btnComprobarNumero");
const btnReiniciarNumero = document.querySelector("#btnReiniciarNumero");
const intentosNumero = document.querySelector("#intentosNumero");
const mensajeNumero = document.querySelector("#mensajeNumero");

let numero = Math.round(Math.random()* 100);

let intentos = 0;

// TODO: Funciones del juego
function init (){
    btnComprobarNumero.addEventListener("click", comprobarNumero);
    btnReiniciarNumero.addEventListener("click", reiniciarJuego);


}
init();

function comprobarNumero(){
    const usuario = Number(inputNumero.value);

    if (usuario < 0 || usuario > 100){
        mensajeNumero.textContent = "El numero tiene que estar comprendido entre el 0 y el 100"
        return
    }

    if (usuario === "" || isNaN(usuario)) {
        mensajeNumero.textContent = "Tienes que intoducir un numero valido";
        return;
    }

    intentos++;
    intentosNumero.textContent = intentos;

 
    if (usuario > numero) {
        mensajeNumero.textContent = "El numero es menor";
    } else if (usuario < numero) {
        mensajeNumero.textContent = "El numero es mayor";
    } else {
        mensajeNumero.textContent = "Enhorabuena, adivinaste el numero";
    }

    if (usuario < (numero > 20)){
        mensajeNumero.textContent = "Frio, Frio, estas lejos"
    }else if ( usuario < (numero > 10 || numero < 20)){
        mensajeNumero.textContent = "Caliente, caliente, te estas acercando"
    }else if ( usuario < (numero < 10)){
        mensajeNumero.textContent = "TE QUEMAS!!!"
    }
        
}

function reiniciarJuego(){
    numero = Math.round (Math.random()* 100);
    intentos = 0;

    intentosNumero.textContent = "0";
    mensajeNumero.textContent = "";
    inputNumero.value = "";
}


// TODO: Eventos del juego


// -------------------------------------
// 2. Siete y medio
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego


// -------------------------------------
// 3. Piedra, papel o tijera
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego