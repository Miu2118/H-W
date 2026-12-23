
/* =========================================
   CONFIGURACIÓN DEL REGALO
   Heidy & Walter
========================================= */

window.CONFIG = {

    /* DATOS DE LA PAREJA */

    remitente: "Heidy",
    nombreCompletoRemitente: "Heidy Ampuero",

    destinatario: "Walter Aranda",

    nombreCorto: "Walter",

    fechaInicio: "2026-11-22",

    fechaAniversario: "2026-12-22",


    /* FOTOGRAFÍAS PRINCIPALES */

    fotoPortada: "recursos/fotos/foto03.jpeg",

    fotoDisco: "recursos/fotos/foto02.jpeg",


    /* CANCIÓN */

    cancion: {

        titulo: "Desde que te tengo",

        artista: "Carín León",

        archivo: "recursos/musica/desde_que_te_tengo.mp3"

    },


    /* GALERÍA DE FOTOGRAFÍAS */

    fotos: [

        {
            archivo: "recursos/fotos/foto01.jpeg",
            texto: "Heidy & Walter"
        },

        {
            archivo: "recursos/fotos/foto02.jpeg",
            texto: "Heidy & Walter · 02"
        },

        {
            archivo: "recursos/fotos/foto03.jpeg",
            texto: "Heidy & Walter · 03"
        },

        {
            archivo: "recursos/fotos/foto04.jpeg",
            texto: "Heidy & Walter · 04"
        },

        {
            archivo: "recursos/fotos/foto05.jpeg",
            texto: "Heidy & Walter · 05"
        },

        {
            archivo: "recursos/fotos/foto06.jpeg",
            texto: "Heidy & Walter · 06"
        },

        {
            archivo: "recursos/fotos/foto07.jpeg",
            texto: "Heidy & Walter · 07"
        },

        {
            archivo: "recursos/fotos/foto08.jpeg",
            texto: "Heidy & Walter · 08"
        },

        {
            archivo: "recursos/fotos/foto09.jpeg",
            texto: "Heidy & Walter · 09"
        },

        {
            archivo: "recursos/fotos/foto10.jpeg",
            texto: "Heidy & Walter · 10"
        },

        {
            archivo: "recursos/fotos/foto11.jpeg",
            texto: "Heidy & Walter · 11"
        },

        {
            archivo: "recursos/fotos/foto12.jpeg",
            texto: "Heidy & Walter · 12"
        }

    ],


    /* CARTA PERSONALIZADA */

    carta: `Hoy es nuestra primera Navidad juntos, no sabes lo feliz que estoy y quería que tuvieras algo para recordarla siempre.

Hay fechas que uno celebra cada año casi por costumbre. Esta, para mí, se siente nueva porque estás tú y eso la hace aún más especial.

Gracias por llegar a mi vida. Gracias por tu cariño, por tu amor, por tu paciencia y por hacer que un día cualquiera se vuelva especial (cocinar juntos y reírnos siempre).

También quiero que sepas cuánto te admiro. Veo el esfuerzo que pones en tu trabajo, y me siento muy orgullosa de ti.

Me ilusiona mucho descubrir contigo todo lo que nos traerá el próximo año y ver cómo cada meta que nos trazamos, la concretamos de la mano. Ojalá un día leamos esta carta (conservémosla virtualmente), muchas Navidades después, y nos dé ternura recordar cómo empezó todo, mi vida.

Esta es la primera y quiero que vengan muchas más a tu lado, mi amorcito.

Te amo mucho. Feliz primera Navidad juntos, mi amor.`,


    /* RECUERDOS DEL PRIMER MES */

    recuerdos: [

        {
            fecha: "2026-11-22",

            titulo: "El comienzo de nosotros",

            descripcion: "Me pidió ser su novia."
        },

        {
            fecha: "2026-12-11",

            titulo: "Compritas para nuestra casita",

            descripcion: "Compritas para nuestra casita por días."
        },

        {
            fecha: "2026-12-12",

            titulo: "Nuestro primer tripcito",

            descripcion: "Primer tripcito juntos."
        },

        {
            fecha: "2026-12-13",

            titulo: "Una casita de jengibre",

            descripcion: "Armamos nuestra casita de jengibre."
        },

        {
            fecha: "2026-12-14",

            titulo: "Imaginando nuestra vida juntos",

            descripcion: "Sacando presupuesto para todo lo que debemos comprar para vivir juntos."
        }

    ],


    /* PREGUNTAS DEL JUEGO */

    preguntas: [

        {
            pregunta: "¿Dónde fue nuestro primer beso?",

            opciones: [
                "En el cine",
                "En tu carro",
                "En un parque"
            ],

            correcta: 1,

            mensaje: "Nuestro primer beso, en tu carro. ♡"
        },

        {
            pregunta: "¿Quién dio el primer beso?",

            opciones: [
                "Tú",
                "Yo",
                "Los dos a la misma vez"
            ],

            correcta: 0,

            mensaje: "Tú diste el primer beso. ♡"
        },

        {
            pregunta: "¿Quién dijo primero te amo?",

            opciones: [
                "Tú",
                "Yo",
                "Los dos a la misma vez"
            ],

            correcta: 1,

            mensaje: "Fui yo quien dijo primero te amo. ♡"
        },

        {
            pregunta: "¿Qué pensaste cuando me volviste a ver este año?",

            opciones: [
                "Qué linda",
                "Qué seria",
                "Con ella me caso",
                "En qué lío me estoy metiendo"
            ],

            /* Cualquier respuesta es válida */

            correcta: null,

            mensajes: [
                "Qué bonito saberlo. ♡",
                "¿Tan seria me veía?",
                "Esa respuesta me gusta muchísimo. ♡",
                "¡En el mejor lío, espero!"
            ]
        }

    ],


    /* SORPRESA FINAL */

    regalo: {

        destino: "Marcahuasi",

        fecha: "Por confirmar",

        mensaje: "Porque todavía tenemos muchos lugares por conocer, recuerdos por crear y aventuras por vivir juntos."

    }

};
