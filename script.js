// 1. CAPTURAR ELEMENTOS DEL HTML
const audio = document.getElementById('audio-real');
const btnPlayPause = document.getElementById('play-pause');
const btnSiguiente = document.getElementById('siguiente');
const btnAnterior = document.getElementById('anterior');
const infoCancion = document.getElementById('info-cancion');
const progreso = document.getElementById('progreso');
const tiempoActualTxt = document.getElementById('tiempo');
const duracionTxt = document.getElementById('duracion');
const listaCanciones = document.querySelectorAll('.canciones li');

// 2. CREAR LA LISTA DE CANCIONES (ARRAY DE OBJETOS)
const canciones = [
    { titulo: "Smooth Criminal", artista: "Michael Jackson", src: "./music/Smooth-Criminal.mp3" },
    { titulo: "Bamboleo", artista: "Gipsy Kings", src: "./music/Bamboléo.mp3" },
    { titulo: "Cracker Island", artista: "Gorillaz", src: "./music/cracker-island.mp3" },
    { titulo: "Dame un Break", artista: "Rawayana", src: "./music/dame-un-break.mp3" },
    { titulo: "Otonoke", artista: "Creepy Nuts", src: "./music/otonoke.mp3" }
];

let indiceActual = 0; // Canción que está cargada por defecto

// 3. FUNCIÓN PARA CARGAR UNA CANCIÓN EN EL REPRODUCTOR
function cargarCancion(indice) {
    indiceActual = indice;
    // Cambiamos la fuente del elemento <audio>
    audio.src = canciones[indiceActual].src;
    // Cambiamos el texto del panel de control
    infoCancion.innerText = `${canciones[indiceActual].titulo} - ${canciones[indiceActual].artista}`;
    
    // Resetear barra de progreso al cambiar de canción
    progreso.value = 0;
    tiempoActualTxt.innerText = "0:00";
}

// 4. FUNCIÓN PARA REPRODUCIR O PAUSAR (Requisito 3)
function alternarPlayPause() {
    if (audio.paused) {
        audio.play();
        btnPlayPause.innerText = "⏸"; // Cambia el icono a Pausa
    } else {
        audio.pause();
        btnPlayPause.innerText = "▶"; // Cambia el icono a Play
    }
}

// 5. REPRODUCIR AL HACER CLICK EN LA LISTA
listaCanciones.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        const index = parseInt(tarjeta.getAttribute('data-index'));
        cargarCancion(index);
        audio.play();
        btnPlayPause.innerText = "⏸";
    });
});

// Escuchar el click del botón Play principal
btnPlayPause.addEventListener('click', alternarPlayPause);


// 6. FUNCIONES ANTERIOR Y SIGUIENTE (Requisito 4)
function siguienteCancion() {
    indiceActual++;
    // Si llegamos al final de la lista, volvemos a la primera (índice 0)
    if (indiceActual >= canciones.length) {
        indiceActual = 0;
    }
    cargarCancion(indiceActual);
    audio.play();
    btnPlayPause.innerText = "⏸";
}

function anteriorCancion() {
    indiceActual--;
    // Si retrocedemos de la primera, vamos a la última de la lista
    if (indiceActual < 0) {
        indiceActual = canciones.length - 1;
    }
    cargarCancion(indiceActual);
    audio.play();
    btnPlayPause.innerText = "⏸";
}

btnSiguiente.addEventListener('click', siguienteCancion);
btnAnterior.addEventListener('click', anteriorCancion);


// 7. BARRA DE PROGRESO Y TIEMPOS (Requisito 2)

// Formatear segundos a formato de minutos y segundos (ej: 125s -> 2:05)
function formatearTiempo(segundos) {
    if (isNaN(segundos)) return "0:00";
    const min = Math.floor(segundos / 60);
    const seg = Math.floor(segundos % 60);
    return `${min}:${seg < 10 ? '0' : ''}${seg}`;
}

// Evento 'timeupdate': se ejecuta automáticamente cada vez que la canción avanza
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        // Calcular el porcentaje actual de la canción
        const porcentaje = (audio.currentTime / audio.duration) * 100;
        progreso.value = porcentaje;

        // Actualizar los textos de tiempo en pantalla
        tiempoActualTxt.innerText = formatearTiempo(audio.currentTime);
        duracionTxt.innerText = formatearTiempo(audio.duration);
    }
});

// Permitir que el usuario arrastre la barra y la canción se mueva a ese punto
progreso.addEventListener('input', () => {
    // Calcular el segundo exacto basado en el porcentaje de la barra de rango
    const nuevoTiempo = (progreso.value / 100) * audio.duration;
    audio.currentTime = nuevoTiempo;
});

// Pasar automáticamente a la siguiente canción cuando la actual termine
audio.addEventListener('ended', siguienteCancion);

// Inicializar cargando la primera canción al abrir la página
cargarCancion(0);


// 8. FUNCIONALIDAD DEL BUSCADOR

// Capturamos el nuevo input que creamos en el HTML
const buscador = document.getElementById('buscador');

buscador.addEventListener('input', () => {
    // Convertimos lo que escribió el usuario a minúsculas
    const textoUsuario = buscador.value.toLowerCase();

    // Recorremos cada tarjeta de canción (los <li> del HTML)
    listaCanciones.forEach(tarjeta => {
        // Obtenemos el texto del título (<h3>) y del artista (<p>) dentro de esta tarjeta
        const titulo = tarjeta.querySelector('h3').innerText.toLowerCase();
        const artista = tarjeta.querySelector('p').innerText.toLowerCase();

        // Comprobamos si el texto escrito está incluido en el título o en el artista
        if (titulo.includes(textoUsuario) || artista.includes(textoUsuario)) {
            // Si coincide, mostramos la tarjeta
            tarjeta.style.display = "block"; 
        } else {
            // Si no coincide, ocultamos la tarjeta por completo
            tarjeta.style.display = "none";
        }
    });
});