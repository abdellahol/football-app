let jugadores = [];
let eventos = [];


// ========================
// JUGADORES
// ========================

function aniadirJugador() {

    let nombreJugador = document.getElementById("nombreJugador").value;
    let dorsal = document.getElementById("dorsal").value;
    let posicion = document.getElementById("posicion").value;


    // Validaciones

    if (nombreJugador.trim() === "") {

        window.alert("Introduzca un nombre!");

    }
    else if (dorsal.trim() === "") {

        window.alert("Introduzca el dorsal!");

    }
    else if (jugadores.some(jugador => jugador.dorsal === dorsal)) {

        window.alert("Este dorsal ya está asignado!");

    }
    else if (posicion.trim() === "") {

        window.alert("Introduzca la posición!");

    }
    else {

        let jugador = {
            nombre: nombreJugador,
            dorsal: dorsal,
            posicion: posicion
        };


        jugadores.push(jugador);

        guardarJugadores();
        mostrarJugadores();


        // Limpiar formulario

        document.getElementById("nombreJugador").value = "";
        document.getElementById("dorsal").value = "";
        document.getElementById("posicion").value = "";

        document.getElementById("nombreJugador").focus();
    }
}


function guardarJugadores() {

    localStorage.setItem(
        "jugadores",
        JSON.stringify(jugadores)
    );
}


function cargarJugadores() {

    let jugadoresGuardados =
        localStorage.getItem("jugadores");


    if (jugadoresGuardados !== null) {

        jugadores = JSON.parse(jugadoresGuardados);
    }
}


function mostrarJugadores() {

    let listaJugadores =
        document.getElementById("listaJugadores");


    listaJugadores.textContent = "";


    jugadores.forEach(function (jugador) {

        let elementoJugador =
            document.createElement("li");


        elementoJugador.innerText =
            `${jugador.nombre} | #${jugador.dorsal} | ${jugador.posicion} `;


        let botonBorrar =
            document.createElement("button");

        botonBorrar.innerText = "Eliminar";


        botonBorrar.addEventListener("click", function () {

            jugadores = jugadores.filter(
                elemento => elemento.dorsal !== jugador.dorsal
            );


            guardarJugadores();
            mostrarJugadores();
        });


        elementoJugador.appendChild(botonBorrar);

        listaJugadores.appendChild(elementoJugador);
    });
}



// ========================
// EVENTOS
// ========================

function aniadirEvento() {

    let tipo =
        document.getElementById("tipoEvento").value;

    let fecha =
        document.getElementById("fechaEvento").value;

    let hora =
        document.getElementById("horaEvento").value;


    // Validaciones

    if (tipo === "") {

        window.alert("Seleccione un tipo de evento!");

    }
    else if (fecha === "") {

        window.alert("Seleccione una fecha!");

    }
    else if (hora === "") {

        window.alert("Seleccione una hora!");

    }
    else {

        let evento = {
            tipo: tipo,
            fecha: fecha,
            hora: hora
        };


        eventos.push(evento);

        guardarEventos();
        mostrarEventos();
    }
}


function guardarEventos() {

    localStorage.setItem(
        "eventos",
        JSON.stringify(eventos)
    );
}


function cargarEventos() {

    let eventosGuardados =
        localStorage.getItem("eventos");


    if (eventosGuardados !== null) {

        eventos = JSON.parse(eventosGuardados);
    }
}


function mostrarEventos() {

    let listaEventos =
        document.getElementById("listaEventos");


    listaEventos.textContent = "";


    eventos.forEach(function (evento) {

        let elementoEvento =
            document.createElement("p");


        elementoEvento.innerText =
            `${evento.tipo} | ${evento.fecha} | ${evento.hora}`;


        listaEventos.appendChild(elementoEvento);
    });
}



// ========================
// CARGAR DATOS
// ========================

cargarJugadores();
mostrarJugadores();

cargarEventos();
mostrarEventos();