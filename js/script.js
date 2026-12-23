
"use strict";

const config = window.CONFIG;

const obtener = (id) => document.getElementById(id);

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================================
   FUNCIONES AUXILIARES
========================================= */

function mostrar(id) {
    obtener(id).hidden = false;
}

function ocultar(id) {
    obtener(id).hidden = true;
}

function escribir(id, texto) {
    obtener(id).textContent = texto;
}

function dosDigitos(numero) {
    return String(numero).padStart(2, "0");
}

function crearElemento(etiqueta, clase, texto) {

    const elemento = document.createElement(etiqueta);

    if (clase) {
        elemento.className = clase;
    }

    if (texto !== undefined) {
        elemento.textContent = texto;
    }

    return elemento;
}

function formatearFecha(fecha) {

    return new Intl.DateTimeFormat("es-PE", {

        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "America/Lima"

    }).format(
        new Date(fecha + "T12:00:00-05:00")
    );
}

function desplazarHasta(elemento) {

    elemento.scrollIntoView({

        behavior: movimientoReducido ? "auto" : "smooth",
        block: "center"

    });
}


/* =========================================
   1. CARGAR LAS FOTOGRAFÍAS PRINCIPALES
========================================= */

function cargarFotoPrincipal(id, ruta) {

    const imagen = obtener(id);

    imagen.addEventListener("error", () => {

        imagen.hidden = true;

    }, { once: true });

    imagen.src = ruta;
}

cargarFotoPrincipal(
    "fotoPortada",
    config.fotoPortada
);

cargarFotoPrincipal(
    "fotoDisco",
    config.fotoDisco
);

escribir(
    "nombresPareja",
    config.remitente + " & " + config.nombreCorto
);


/* =========================================
   2. CORAZÓN INTERACTIVO
========================================= */

let toques = 0;

const toquesNecesarios = 5;

const botonCorazon = obtener("botonCorazon");

const rellenoCorazon = obtener("rellenoCorazon");

const indicadores = obtener(
    "indicadoresCorazon"
).children;

const mensajesCorazon = [

    "Cada toque guarda un pedacito de nosotros.",

    "Un poquito más...",

    "Estamos cada vez más cerca.",

    "Solo falta un último toque.",

    "Tu regalo está listo. ♡"

];

botonCorazon.addEventListener("click", () => {

    if (toques >= toquesNecesarios) {
        return;
    }

    toques++;

    const alturaTotal = 190;

    const posicion = alturaTotal -
        (alturaTotal * toques / toquesNecesarios);

    rellenoCorazon.setAttribute("y", posicion);

    rellenoCorazon.style.y = posicion + "px";

    indicadores[toques - 1].classList.add("activo");

    escribir(
        "mensajeCorazon",
        mensajesCorazon[toques - 1]
    );

    botonCorazon.setAttribute(

        "aria-label",

        `Corazón, ${toques} de ${toquesNecesarios} toques`

    );

    if (toques === toquesNecesarios) {

        botonCorazon.disabled = true;

        /* La interacción permite solicitar la reproducción
           en navegadores móviles. */

        reproducirMusica();

        setTimeout(() => {

            ocultar("bienvenida");

            mostrar("contenidoPrincipal");

            window.scrollTo(0, 0);

            celebrar(18);

            actualizarGaleria();

        }, movimientoReducido ? 0 : 500);

    }

});


/* =========================================
   3. REPRODUCTOR DE MÚSICA
========================================= */

const audio = obtener("audioMusica");

const disco = obtener("discoVinilo");

const botonMusica = obtener("botonReproducir");

const controlMusica = obtener("controlMusica");

const iconoReproducir = obtener("iconoReproducir");

const barraMusica = obtener("barraMusica");

let errorMusica = false;

audio.src = config.cancion.archivo;

escribir("tituloCancion", config.cancion.titulo);

escribir("artistaCancion", config.cancion.artista);


function formatoTiempo(segundos) {

    if (!Number.isFinite(segundos)) {
        return "0:00";
    }

    const minutos = Math.floor(segundos / 60);

    const resto = Math.floor(segundos % 60);

    return minutos + ":" + dosDigitos(resto);
}


function actualizarBotonesMusica() {

    const reproduciendo = !audio.paused;

    disco.classList.toggle(
        "girando",
        reproduciendo
    );

    controlMusica.classList.toggle(
        "reproduciendo",
        reproduciendo
    );

    controlMusica.textContent =
        reproduciendo ? "Ⅱ" : "♫";

    botonMusica.setAttribute(

        "aria-label",

        reproduciendo
            ? "Pausar canción"
            : "Reproducir canción"

    );

    controlMusica.setAttribute(

        "aria-label",

        reproduciendo
            ? "Pausar música"
            : "Reproducir música"

    );

    if (reproduciendo) {

        iconoReproducir.innerHTML = `
            <rect x="7" y="5"
                  width="4" height="14"
                  fill="currentColor"/>

            <rect x="14" y="5"
                  width="4" height="14"
                  fill="currentColor"/>
        `;

    } else {

        iconoReproducir.innerHTML = `
            <path d="M8 5L19 12L8 19Z"
                  fill="currentColor"/>
        `;

    }

}


async function reproducirMusica() {

    if (errorMusica) {

        escribir(
            "estadoMusica",
            "La canción todavía no está disponible."
        );

        return;
    }

    try {

        await audio.play();

        escribir("estadoMusica", "");

    } catch (error) {

        escribir(
            "estadoMusica",
            "Toca el botón para escuchar nuestra canción."
        );

    }

}


function alternarMusica() {

    if (audio.paused) {

        reproducirMusica();

    } else {

        audio.pause();

    }

}

botonMusica.addEventListener(
    "click",
    alternarMusica
);

controlMusica.addEventListener(
    "click",
    alternarMusica
);

audio.addEventListener(
    "play",
    actualizarBotonesMusica
);

audio.addEventListener(
    "pause",
    actualizarBotonesMusica
);

audio.addEventListener(
    "ended",
    actualizarBotonesMusica
);

audio.addEventListener("loadedmetadata", () => {

    escribir(

        "duracionMusica",

        formatoTiempo(audio.duration)

    );

});

audio.addEventListener("timeupdate", () => {

    escribir(

        "tiempoActual",

        formatoTiempo(audio.currentTime)

    );

    if (
        Number.isFinite(audio.duration) &&
        audio.duration > 0
    ) {

        barraMusica.value =
            audio.currentTime / audio.duration * 100;

    }

});

barraMusica.addEventListener("input", () => {

    if (
        Number.isFinite(audio.duration) &&
        audio.duration > 0
    ) {

        audio.currentTime =
            barraMusica.value / 100 * audio.duration;

    }

});

audio.addEventListener("error", () => {

    errorMusica = true;

    escribir(
        "estadoMusica",
        "La canción todavía no está disponible."
    );

    actualizarBotonesMusica();

});


/* =========================================
   4. CONTADOR DEL TIEMPO JUNTOS
========================================= */

/* Se toma como referencia la medianoche en Perú.
   Si conoces la hora exacta, puedes cambiarla. */

const fechaInicio = new Date(

    config.fechaInicio + "T00:00:00-05:00"

).getTime();


function actualizarContador() {

    const diferencia = Math.max(

        0,

        Date.now() - fechaInicio

    );

    const totalSegundos = Math.floor(

        diferencia / 1000

    );

    const dias = Math.floor(
        totalSegundos / 86400
    );

    const horas = Math.floor(
        totalSegundos % 86400 / 3600
    );

    const minutos = Math.floor(
        totalSegundos % 3600 / 60
    );

    const segundos = totalSegundos % 60;

    escribir("dias", dosDigitos(dias));

    escribir("horas", dosDigitos(horas));

    escribir("minutos", dosDigitos(minutos));

    escribir("segundos", dosDigitos(segundos));

}

actualizarContador();

setInterval(actualizarContador, 1000);


/* =========================================
   5. GALERÍA DE FOTOGRAFÍAS
========================================= */

const carrusel = obtener("carruselFotos");

let fotoActual = 0;

function crearImagen(ruta, descripcion) {

    const imagen = document.createElement("img");

    imagen.alt = descripcion;

    imagen.loading = "lazy";

    imagen.decoding = "async";

    imagen.addEventListener("error", () => {

        const reemplazo = crearElemento(

            "div",

            "foto-no-disponible",

            "Fotografía por agregar"

        );

        imagen.replaceWith(reemplazo);

    }, { once: true });

    imagen.src = ruta;

    return imagen;

}

function cargarGaleria() {

    const fragmento = document.createDocumentFragment();

    config.fotos.forEach((foto, indice) => {

        const tarjeta = crearElemento(

            "figure",

            "tarjeta-foto"

        );

        const marco = crearElemento(

            "div",

            "marco-foto"

        );

        const imagen = crearImagen(

            foto.archivo,

            `Fotografía ${indice + 1} de Heidy y Walter`

        );

        const pie = crearElemento(

            "figcaption",

            "",

            foto.texto || `Recuerdo ${dosDigitos(indice + 1)}`

        );

        marco.appendChild(imagen);

        tarjeta.append(marco, pie);

        fragmento.appendChild(tarjeta);

    });

    carrusel.appendChild(fragmento);

    actualizarGaleria();

}


function actualizarGaleria() {

    const tarjetas = Array.from(carrusel.children);

    if (!tarjetas.length || carrusel.clientWidth === 0) {

        return;

    }

    const rectCarrusel = carrusel.getBoundingClientRect();

    const centroCarrusel = rectCarrusel.left +
        carrusel.clientWidth / 2;

    let distanciaMenor = Infinity;

    tarjetas.forEach((tarjeta, indice) => {

        const rect = tarjeta.getBoundingClientRect();

        const centroTarjeta = rect.left + rect.width / 2;

        const distancia = Math.abs(

            centroCarrusel - centroTarjeta

        );

        if (distancia < distanciaMenor) {

            distanciaMenor = distancia;

            fotoActual = indice;

        }

    });

    tarjetas.forEach((tarjeta, indice) => {

        tarjeta.classList.toggle(

            "activa",

            indice === fotoActual

        );

    });

    escribir(

        "numeroFoto",

        `${dosDigitos(fotoActual + 1)} / ${dosDigitos(tarjetas.length)}`

    );

    obtener("progresoFotos").style.width =

        ((fotoActual + 1) / tarjetas.length * 100) + "%";

    obtener("fotoAnterior").disabled = fotoActual === 0;

    obtener("fotoSiguiente").disabled =

        fotoActual === tarjetas.length - 1;

}


function moverGaleria(direccion) {

    const tarjetas = Array.from(carrusel.children);

    const destino = Math.max(

        0,

        Math.min(

            tarjetas.length - 1,

            fotoActual + direccion

        )

    );

    const tarjeta = tarjetas[destino];

    if (!tarjeta) {
        return;
    }

    const rectCarrusel = carrusel.getBoundingClientRect();

    const rectTarjeta = tarjeta.getBoundingClientRect();

    const desplazamiento =

        rectTarjeta.left -
        rectCarrusel.left -
        (carrusel.clientWidth - rectTarjeta.width) / 2;

    carrusel.scrollTo({

        left: carrusel.scrollLeft + desplazamiento,

        behavior: movimientoReducido ? "auto" : "smooth"

    });

}


let actualizacionPendiente = false;

carrusel.addEventListener("scroll", () => {

    if (actualizacionPendiente) {
        return;
    }

    actualizacionPendiente = true;

    requestAnimationFrame(() => {

        actualizarGaleria();

        actualizacionPendiente = false;

    });

}, { passive: true });


obtener("fotoAnterior").addEventListener(

    "click",

    () => moverGaleria(-1)

);

obtener("fotoSiguiente").addEventListener(

    "click",

    () => moverGaleria(1)

);


carrusel.addEventListener("keydown", (evento) => {

    if (evento.key === "ArrowRight") {

        evento.preventDefault();

        moverGaleria(1);

    }

    if (evento.key === "ArrowLeft") {

        evento.preventDefault();

        moverGaleria(-1);

    }

});

window.addEventListener("resize", actualizarGaleria);

cargarGaleria();


/* =========================================
   6. SOBRE Y CARTA PERSONALIZADA
========================================= */

const botonSobre = obtener("botonSobre");

let cartaAbierta = false;

escribir("textoCarta", config.carta);

botonSobre.addEventListener("click", () => {

    cartaAbierta = !cartaAbierta;

    botonSobre.classList.toggle(

        "abierto",

        cartaAbierta

    );

    botonSobre.setAttribute(

        "aria-expanded",

        String(cartaAbierta)

    );

    if (cartaAbierta) {

        mostrar("cartaAbierta");

        escribir(

            "indicacionSobre",

            "Un pedacito de mi corazón para ti."

        );

        setTimeout(() => {

            desplazarHasta(obtener("cartaAbierta"));

        }, movimientoReducido ? 0 : 350);

    } else {

        ocultar("cartaAbierta");

        escribir(

            "indicacionSobre",

            "Toca el sello para abrir mi carta."

        );

    }

});


/* =========================================
   7. RECUERDOS DEL PRIMER MES
========================================= */

const lineaTiempo = obtener("lineaTiempo");

function cargarRecuerdos() {

    const fragmento = document.createDocumentFragment();

    config.recuerdos.forEach((recuerdo) => {

        const tarjeta = crearElemento(

            "article",

            "recuerdo"

        );

        const fecha = crearElemento(

            "span",

            "fecha-recuerdo",

            formatearFecha(recuerdo.fecha)

        );

        const titulo = crearElemento(

            "h3",

            "",

            recuerdo.titulo

        );

        const descripcion = crearElemento(

            "p",

            "",

            recuerdo.descripcion

        );

        tarjeta.append(

            fecha,

            titulo,

            descripcion

        );

        fragmento.appendChild(tarjeta);

    });

    lineaTiempo.appendChild(fragmento);

}

cargarRecuerdos();


/* =========================================
   8. CUESTIONARIO INTERACTIVO
========================================= */

let indicePregunta = 0;

let preguntaRespondida = false;

const opcionesPregunta = obtener("opcionesPregunta");

const botonSiguiente = obtener("siguientePregunta");


obtener("iniciarJuego").addEventListener("click", () => {

    ocultar("presentacionJuego");

    mostrar("cuestionario");

    indicePregunta = 0;

    cargarPregunta();

    desplazarHasta(obtener("cuestionario"));

});


function cargarPregunta() {

    preguntaRespondida = false;

    const pregunta = config.preguntas[indicePregunta];

    const total = config.preguntas.length;

    escribir(

        "numeroPregunta",

        `PREGUNTA ${dosDigitos(indicePregunta + 1)} / ${dosDigitos(total)}`

    );

    obtener("progresoJuego").style.width =

        ((indicePregunta + 1) / total * 100) + "%";

    escribir("preguntaActual", pregunta.pregunta);

    escribir("respuestaMensaje", "");

    ocultar("siguientePregunta");

    opcionesPregunta.replaceChildren();

    pregunta.opciones.forEach((opcion, indice) => {

        const boton = crearElemento(

            "button",

            "opcion"

        );

        boton.type = "button";

        boton.setAttribute("aria-pressed", "false");

        const letra = crearElemento(

            "span",

            "letra-opcion",

            String.fromCharCode(65 + indice)

        );

        const texto = crearElemento(

            "span",

            "",

            opcion

        );

        boton.append(letra, texto);

        boton.addEventListener("click", () => {

            seleccionarRespuesta(

                indice,

                pregunta,

                boton

            );

        });

        opcionesPregunta.appendChild(boton);

    });

    obtener("preguntaActual").focus({

        preventScroll: true

    });

}


function seleccionarRespuesta(indice, pregunta, boton) {

    if (preguntaRespondida) {
        return;
    }

    preguntaRespondida = true;

    const botones = Array.from(

        opcionesPregunta.children

    );

    botones.forEach((opcion) => {

        opcion.disabled = true;

    });

    boton.classList.add("seleccionada");

    boton.setAttribute("aria-pressed", "true");


    /* CUARTA PREGUNTA:
       todas las alternativas son válidas. */

    if (pregunta.correcta === null) {

        const mensaje = pregunta.mensajes
            ? pregunta.mensajes[indice]
            : "Me encanta saberlo. ♡";

        escribir("respuestaMensaje", mensaje);

        celebrar(8);

    } else if (indice === pregunta.correcta) {

        escribir("respuestaMensaje", pregunta.mensaje);

        celebrar(8);

    } else {

        /* No obliga a repetir la pregunta.
           Muestra el recuerdo correcto y permite avanzar. */

        botones[pregunta.correcta].classList.add(

            "correcta"

        );

        escribir(

            "respuestaMensaje",

            "Te cuento cómo fue: " + pregunta.mensaje

        );

    }

    const ultimaPregunta =

        indicePregunta === config.preguntas.length - 1;

    botonSiguiente.textContent = ultimaPregunta

        ? "Descubrir mi sorpresa ♡"

        : "Siguiente →";

    mostrar("siguientePregunta");

}


botonSiguiente.addEventListener("click", () => {

    if (!preguntaRespondida) {
        return;
    }

    indicePregunta++;

    if (indicePregunta < config.preguntas.length) {

        cargarPregunta();

    } else {

        revelarSorpresa();

    }

});


/* =========================================
   9. REVELACIÓN DEL VIAJE A MARCAHUASI
========================================= */

function revelarSorpresa() {

    ocultar("cuestionario");

    ocultar("presentacionJuego");

    escribir(

        "destinoViaje",

        config.regalo.destino

    );

    escribir(

        "fechaViaje",

        config.regalo.fecha

    );

    escribir(

        "mensajeRegalo",

        config.regalo.mensaje

    );

    mostrar("sorpresaFinal");

    celebrar(45);

    setTimeout(() => {

        obtener("tituloSorpresa").focus({

            preventScroll: true

        });

        desplazarHasta(obtener("tituloSorpresa"));

    }, movimientoReducido ? 0 : 180);

}


/* =========================================
   10. CELEBRACIÓN CON CORAZONES
========================================= */

let temporizadorCelebracion;

function celebrar(cantidad) {

    if (movimientoReducido) {
        return;
    }

    const contenedor = obtener("celebracion");

    const colores = [

        "#172B46",

        "#E5B9C3",

        "#BDCDD9",

        "#B77589"

    ];

    const figuras = [

        "♡",

        "♥",

        "✦",

        "✧"

    ];

    clearTimeout(temporizadorCelebracion);

    contenedor.replaceChildren();

    for (let i = 0; i < cantidad; i++) {

        const particula = crearElemento(

            "span",

            "particula",

            figuras[i % figuras.length]

        );

        particula.style.left =

            Math.random() * 100 + "%";

        particula.style.color =

            colores[i % colores.length];

        particula.style.fontSize =

            (12 + Math.random() * 16) + "px";

        particula.style.animationDelay =

            Math.random() * 0.7 + "s";

        particula.style.setProperty(

            "--desplazamiento",

            (Math.random() * 130 - 65) + "px"

        );

        contenedor.appendChild(particula);

    }

    temporizadorCelebracion = setTimeout(() => {

        contenedor.replaceChildren();

    }, 4500);

}
