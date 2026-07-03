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
const Btnramdon = document.getElementById('ramdon')
const panelArtistaMenu = document.getElementById('panel-artista');
const tituloArtista = document.getElementById('titulo-artista');
const listaCancionesArtista = document.getElementById('lista-canciones-artista');
const btnCerrarCanciones = document.getElementById('btn-cerrar-canciones');
const tarjetasAlbum = document.querySelectorAll('.album-card');

// 2. CREAR LA LISTA DE CANCIONES (ARRAY DE OBJETOS)
const canciones = [
    {id:0, titulo: "Smooth Criminal", artista: "Michael Jackson", src: "./music/Smooth-Criminal.mp3" },
    {id:1, titulo: "Bamboleo", artista: "Gipsy Kings", src: "./music/Bamboléo.mp3" },
    {id:2, titulo: "Cracker Island", artista: "Gorillaz", src: "./music/cracker-island.mp3" },
    {id:3, titulo: "Dame un Break", artista: "Rawayana", src: "./music/dame-un-break.mp3" },
    {id:4, titulo: "Otonoke", artista: "Creepy Nuts", src: "./music/otonoke.mp3" },
    {id:5, titulo: "Harder, Better, Faster, Stronger", artista: "Daft punk", src: "./music/Harder, Better, Faster, Stronger.mp3" },
];

let playlists = {};
let indiceActual = 0; // Canción que está cargada por defecto
let modoAleatorio = false;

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
    tarjeta.addEventListener('click', (evento) => {
        // Si el usuario hizo clic en el selector o dentro de su contenedor, NO reproducimos la canción
        if (evento.target.closest('.añadir-a-playlist')) {
            return;
        }

        const index = parseInt(tarjeta.getAttribute('data-index'));
        cargarCancion(index);
        audio.play();
        btnPlayPause.innerText = "⏸";
    });
});

// 6. FUNCIONES ANTERIOR Y SIGUIENTE (Optimizadas para playlists independientes)
function siguienteCancion() {
    if (listaActualDeIndices.length === 0) return; // Por si la playlist está vacía

    if (modoAleatorio) {
        let nuevoIndice;
        do {
            // Elige un índice al azar pero SOLO de los que están en la playlist activa
            const posicionAzar = Math.floor(Math.random() * listaActualDeIndices.length);
            nuevoIndice = listaActualDeIndices[posicionAzar];
        } while (nuevoIndice === indiceActual && listaActualDeIndices.length > 1);
        indiceActual = nuevoIndice;
    } else {
        // Encontrar en qué parte de la playlist actual estamos
        let posicionEnPlaylist = listaActualDeIndices.indexOf(indiceActual);

        posicionEnPlaylist++; // Avanzamos uno

        // Si llegamos al final de la playlist, volvemos al principio de ella
        if (posicionEnPlaylist >= listaActualDeIndices.length) {
            posicionEnPlaylist = 0;
        }

        // Obtenemos el ID real de la canción
        indiceActual = listaActualDeIndices[posicionEnPlaylist];
    }

    cargarCancion(indiceActual);
    audio.play();
    btnPlayPause.innerText = "⏸";
}

function anteriorCancion() {
    if (listaActualDeIndices.length === 0) return;

    if (modoAleatorio) {
        let nuevoIndice;
        do {
            const posicionAzar = Math.floor(Math.random() * listaActualDeIndices.length);
            nuevoIndice = listaActualDeIndices[posicionAzar];
        } while (nuevoIndice === indiceActual && listaActualDeIndices.length > 1);
        indiceActual = nuevoIndice;
    } else {
        // Encontrar en qué parte de la playlist actual estamos
        let posicionEnPlaylist = listaActualDeIndices.indexOf(indiceActual);

        posicionEnPlaylist--; // Retrocedemos uno

        // Si retrocedemos del principio, vamos al final de la playlist
        if (posicionEnPlaylist < 0) {
            posicionEnPlaylist = listaActualDeIndices.length - 1;
        }

        indiceActual = listaActualDeIndices[posicionEnPlaylist];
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


// 9. FUNCIONALIDAD DEL BOTÓN RANDOM (ALEATORIO)
modoAleatorio = false; // El interruptor arranca apagado

Btnramdon.addEventListener('click', () => {
    // Esto invierte el valor: si es false pasa a true, y si es true pasa a false
    modoAleatorio = !modoAleatorio;

    // Le damos feedback visual para saber si está encendido o apagado
    if (modoAleatorio) {
        // Estilo activado (invertimos los colores como en tu hover)
        Btnramdon.style.backgroundColor = '#face91';
        Btnramdon.style.color = '#4f0200';
        Btnramdon.style.boxShadow = '0px 0px 12px #f86903';
    } else {
        // Estilo desactivado (volvemos a la normalidad vaciando los estilos)
        Btnramdon.style.backgroundColor = '';
        Btnramdon.style.color = '';
        Btnramdon.style.boxShadow = '';
    }
});


// ==========================================
// 10. LÓGICA DE PLAYLISTS DINÁMICAS (OPTIMIZADA)
// ==========================================
let misPlaylists = {
    "Todas": [0, 1, 2, 3, 4, 5]
};
let playlistSeleccionada = "Todas";
// Guarda los índices de las canciones de la playlist activa
let listaActualDeIndices = [0, 1, 2, 3, 4, 5];

const inputNombre = document.getElementById('nombrePlaylist');
const btnCrear = document.getElementById('btnCrearPlaylist');
const ulPlaylists = document.getElementById('listaDePlaylists');
// Capturamos todos los selectores de las tarjetas de canciones
const selectoresPlaylists = document.querySelectorAll('.select-playlist');

function renderizarMenuPlaylists() {
    ulPlaylists.innerHTML = "";

    // 1. Renderizar el menú lateral izquierdo
    for (let nombre in misPlaylists) {
        const li = document.createElement('li');
        li.textContent = nombre;
        if (nombre === playlistSeleccionada) li.classList.add('activa');

        li.addEventListener('click', () => {
            playlistSeleccionada = nombre;
            renderizarMenuPlaylists();
            filtrarCancionesPorPlaylist(nombre);
        });

        ulPlaylists.appendChild(li);
    }

    // 2. Actualizar los menús desplegables de CADA canción
    selectoresPlaylists.forEach(select => {
        // Guardamos la opción por defecto "Añadir a..."
        select.innerHTML = '<option value="" disabled selected>➕ Añadir a...</option>';

        // Agregamos las playlists creadas (excepto "Todas") como opciones seleccionables
        for (let nombre in misPlaylists) {
            if (nombre !== "Todas") {
                const option = document.createElement('option');
                option.value = nombre;
                option.textContent = nombre;
                select.appendChild(option);
            }
        }
    });
}

function filtrarCancionesPorPlaylist(nombrePlaylist) {
    // 1. Conseguimos los índices permitidos de esta playlist
    const indicesPermitidos = misPlaylists[nombrePlaylist];

    // Actualizamos nuestra lista de reproducción activa con estos índices
    listaActualDeIndices = [...indicesPermitidos];

    // 2. Filtrado visual en el HTML
    listaCanciones.forEach(tarjeta => {
        const index = parseInt(tarjeta.getAttribute('data-index'));
        if (indicesPermitidos.includes(index)) {
            tarjeta.style.display = "block";
        } else {
            tarjeta.style.display = "none";
        }
    });

    // Si la canción que está sonando no pertenece a la nueva playlist, carga la primera
    if (listaActualDeIndices.length > 0 && !listaActualDeIndices.includes(indiceActual)) {
        cargarCancion(listaActualDeIndices[0]);
    }
}

// Evento para crear una playlist
btnCrear.addEventListener('click', () => {
    const nombre = inputNombre.value.trim();
    if (nombre && !misPlaylists[nombre]) {
        misPlaylists[nombre] = [];
        inputNombre.value = "";
        renderizarMenuPlaylists();
    }
});

// Escuchar cuando el usuario elija una playlist directamente en la tarjeta de la canción
selectoresPlaylists.forEach(select => {
    // Evita que al hacer clic en el menú desplegable se reproduzca la canción por error
    select.addEventListener('click', (evento) => {
        evento.stopPropagation();
    });

    select.addEventListener('change', (evento) => {
        const playlistDestino = evento.target.value;
        const cancionIndex = parseInt(select.getAttribute('data-song-index'));

        if (!misPlaylists[playlistDestino].includes(cancionIndex)) {
            misPlaylists[playlistDestino].push(cancionIndex);
            Swal.fire({
                icon: 'success',
                iconColor: ' #4f0200 ',
               
                text: `se agrego co exito a ${playlistDestino}`,
         
                background: '#face91',
                customClass: {
                    popup: 'ventana-class',
                    confirmButton: 'confirmar',
                    icon: 'icono-class'
                }
            })

        } else {
            Swal.fire({
                title: `Esta canción ya forma parte de ${playlistDestino}`,
                background: '#face91',
                icon: 'info',
                iconColor: ' #4f0200',
                buttonsStyling: false,
                customClass: {
                    popup: 'ventana-class',
                    confirmButton: 'confirmar',
                    icon: 'icono-class',
                }
            });
        }

        // Resetear el select al texto "Añadir a..." original
        select.value = "";
    });
});

// Inicialización
renderizarMenuPlaylists();

// Activar el botón principal de reproducción
btnPlayPause.addEventListener('click', alternarPlayPause);


// ==========================================================================
// SECCIÓN: CONTROL DE ÁLBUMES Y PANEL LATERAL DE CANCIONES DEL ARTISTA
// ==========================================================================

// 1. Base de datos simulada (subcarpetas de cada artista dentro de /music)
const cancionesPorArtista = {
    "michael": [
        { titulo: "Smooth Criminal", src: "./music/michael/Smooth-Criminal.mp3" },
        { titulo: "Billie Jean", src: "./music/michael/Billie-Jean.mp3" },
        { titulo: "Thriller", src: "./music/michael/Thriller.mp3" },
        { titulo: "Bad", src: "./music/michael/Bad.mp3" },
        { titulo: "Beat It", src: "./music/michael/Beat-It.mp3" }
    ],
    "gypsy king": [
        { titulo: "Bamboleo", src: "./music/gipsy-king/Bamboléo.mp3" },
        { titulo: "Volare", src: "./music/gipsy-king/Volare.mp3" },
        { titulo: "Baila me", src: "./music/gipsy-king/Baila-Me.mp3" },
        { titulo: "Trista pena", src: "./music/gipsy-king/Trista-Pena.mp3" },
        { titulo: "Mira la chica", src: "./music/gipsy-king/Mira-La-chica.mp3" }
    ],
    "rawa": [
        { titulo: "Dame un break", src: "./music/rawayana/dame-un-break.mp3" },
        { titulo: "High", src: "./music/rawayana/high.mp3" },
        { titulo: "Bienvenidos a la tierra", src: "./music/rawayana/bienvenidos-a-la-tierra.mp3" },
        { titulo: "Funky Fiesta", src: "./music/rawayana/Funky-Fiesta.mp3" },
        { titulo: "incomprndido", src: "./music/rawayana/incomprendido.mp3" },
          
    ],
    

    
    "gorillaz": [
        { titulo: "Cracker Island", src: "./music/gorillaz/cracker-island.mp3" },
        { titulo: " On Melancholy Hill", src: "./music/gorillaz/On-Melancholy-Hill.mp3" },
        { titulo: "Clint Eastwood", src: "./music/gorillaz/Clint-Eastwood.mp3" },
        { titulo: "Tomorrow comes today", src: "./music/gorillaz/Tomorrow-comes-Today.mp3" },
        { titulo: "19-2000", src: "./music/gorillaz/19-2000.mp3" },
    ],
    "creepy-nuts": [
        { titulo: "Otonoke", src: "./music/creepy-nuts/otonoke.mp3" },
        { titulo: "Bling-Bang-Bang-Born", src: "./music/creepy-nuts/bling-bang-bang-born.mp3" },
        { titulo: "Mirage", src: "./music/creepy-nuts/Mirage.mp3" },
        { titulo: "doppelgänger", src: "./music/creepy-nuts/doppelgänger.mp3" },
        { titulo: "Fright", src: "./music/creepy-nuts/Fright.mp3" },
        
    ],
    "Daft-punk": [
        { titulo: "Harder, Better, Faster, Stronger", src: "./music/Daft-punk/Harder, Better, Faster, Stronger.mp3" },
        { titulo: "One More Time", src: "./music/Daft-punk/One-More-time.mp3" },
        { titulo: "Around the world", src:"./music/Daft-punk/Around-the-World.mp3"},
        { titulo: "Digital love", src:"./music/Daft-punk/Digital-Love.mp3"},
        { titulo: "Get lucky", src:"./music/Daft-punk/Get-Lucky.mp3"},
        
        
    ]
};



// Elementos de tu reproductor principal (asegúrate de que los IDs coincidan con los tuyos)
const reproductorAudio = document.getElementById('audio-real'); 
const infoCancionActual = document.getElementById('info-cancion'); 

// 3. FUNCIÓN: Clic en una tarjeta de álbum -> Carga canciones y ABRE el panel
tarjetasAlbum.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        const artistaId = tarjeta.getAttribute('data-artista');
        const canciones = cancionesPorArtista[artistaId];

        // Limpiar canciones del artista anterior
        listaCancionesArtista.innerHTML = "";

        if (canciones && canciones.length > 0) {
            // Ponemos el título del artista en mayúsculas
            tituloArtista.textContent = artistaId.toUpperCase().replace('-', ' ');

            // Generamos la lista de canciones dinámicamente
          canciones.forEach(cancion => {
    const li = document.createElement('li');
          li.innerHTML = `
        <img src="./imagenes/logo3.png" width="150px" height="150px" style="border-radius: 100%; object-fit: cover; border: 2px solid #f86903;"> 
        
        <h3 style="margin: 15px 0 5px 0;">${cancion.titulo}</h3>
        <p style="margin: 0 0 15px 0; font-size: 0.9rem;">by ${artistaId}</p>
        
        <button class="btn-accion btn-reproducir-reps" style="padding: 5px 20px; border-radius: 10px; margin-bottom: 15px;">▶ Reproducir</button>
        
        <div class="añadir-a-playlist" style="width: 100%; border-top: 1px dashed rgba(250, 206, 145, 0.3); padding-top: 15px;">
            <select class="select-playlist select-dinamico" data-src="${cancion.src}">
                <option value="" disabled selected>➕ Añadir a...</option>
                </select>
        </div>
    `;
                // Evento para reproducir la canción seleccionada
                const btnPlay = li.querySelector('.btn-reproducir-reps');
                btnPlay.addEventListener('click', () => {
                    if (reproductorAudio) {
                        reproductorAudio.src = cancion.src;
                        reproductorAudio.play();
                    }
                    if (infoCancionActual) {
                        infoCancionActual.textContent = `${cancion.titulo} - ${artistaId}`;
                    }
                    if (btnPlayPause) {
                        btnPlayPause.textContent = "⏸"; // Cambia el control principal a pausa
                    }
                });

                listaCancionesArtista.appendChild(li);
            });

            // Agregamos la clase de CSS para que el panel aparezca deslizándose
            if (panelArtistaMenu) {
                panelArtistaMenu.classList.add('abierto');
            }
        }
    });
});

// 4. FUNCIÓN: Clic en el botón "❌ Cerrar" -> oculta el panel
if (btnCerrarCanciones && panelArtistaMenu) {
    btnCerrarCanciones.addEventListener('click', () => {
        // Quitamos la clase 'abierto' para que el CSS lo devuelva a right: -400px
        panelArtistaMenu.classList.remove('abierto'); 
    });
}



// ==========================================================================
// DETECTOR UNIVERSAL DE CAMBIOS PARA PLAYLISTS (LISTA PRINCIPAL Y PANEL)
// ==========================================================================
document.addEventListener('change', function(evento) {
    // Detectamos si cambió CUALQUIER select con la clase de tus playlists
    if (evento.target.classList.contains('select-playlist')) {
        const selectActual = evento.target;
        const playlistSeleccionada = selectActual.value;
        
        // Si el select está en el panel lateral, necesitamos activar tu lógica original manualmente
        // Buscamos si en tu script original existe una función para añadir canciones.
        // Como tu código original probablemente escucha el evento 'change' directamente en los elementos que ya existían,
        // vamos a buscar la función que hace el trabajo real.
        
        const ruta = selectActual.getAttribute('data-src');
        const titulo = selectActual.getAttribute('data-titulo') || selectActual.closest('li').querySelector('h3').textContent;

        // --- SOLUCIÓN DE INYECCIÓN DIRECTA EN EL MENÚ DE PLAYLISTS ---
        // Buscamos el elemento de la playlist en tu menú izquierdo <ul> con id "listaDePlaylists"
        const playlistsItems = document.querySelectorAll('#listaDePlaylists li');
        let playlistDestino = null;

        playlistsItems.forEach(li => {
            const nombreLimpio = li.textContent.replace('❌', '').replace('🗑️', '').trim();
            if (nombreLimpio === playlistSeleccionada) {
                playlistDestino = li;
            }
        });

        if (playlistDestino) {
            // Buscamos si la playlist ya tiene una lista interna <ul> para guardar canciones sueltas
            let ulCanciones = playlistDestino.querySelector('ul');
            if (!ulCanciones) {
                ulCanciones = document.createElement('ul');
                ulCanciones.className = "canciones-guardadas";
                ulCanciones.style.paddingLeft = "20px";
                playlistDestino.appendChild(ulCanciones);
            }

            // Comprobamos si la canción ya existe en esa playlist para no duplicarla
            const cancionesExistentes = Array.from(ulCanciones.querySelectorAll('li')).map(li => li.getAttribute('data-src'));
            
            if (!cancionesExistentes.includes(ruta)) {
                // Creamos el elemento de la canción exactamente como lo hace tu lista principal
                const nuevoLiCancion = document.createElement('li');
                nuevoLiCancion.textContent = `🎵 ${titulo}`;
                nuevoLiCancion.setAttribute('data-src', ruta);
                nuevoLiCancion.style.cursor = "pointer";
                nuevoLiCancion.style.marginTop = "5px";
                nuevoLiCancion.style.fontSize = "0.9rem";
                nuevoLiCancion.style.listStyle = "none";

                // Le damos la función de reproducir al hacerle click dentro de la playlist
                nuevoLiCancion.addEventListener('click', function(e) {
                    e.stopPropagation(); // Evita conflictos con clicks del contenedor
                    const audioReal = document.getElementById('audio-real');
                    const infoCancion = document.getElementById('info-cancion');
                    const btnPlayPause = document.getElementById('play-pause');
                    
                    if (audioReal) {
                        audioReal.src = ruta;
                        audioReal.play();
                    }
                    if (infoCancion) infoCancion.textContent = titulo;
                    if (btnPlayPause) btnPlayPause.textContent = "⏸";
                });

                ulCanciones.appendChild(nuevoLiCancion);

                // Lanzamos tu alerta de SweetAlert2
                if (typeof Swal !== 'undefined') {
                    Swal.fire({
                        title: '¡Añadida con éxito!',
                        text: `"${titulo}" se guardó en la playlist "${playlistSeleccionada}"`,
                        icon: 'success',
                        confirmButtonColor: '#f86903',
                        background: '#4f0200',
                        color: '#face91'
                    });
                }
            }
        }
        
        // Reseteamos el selector al texto "Añadir a..."
        selectActual.value = "";
    }
});


function actualizarTodosLosSelectores() {
    // Buscamos TODOS los selectores de playlist en la página, no importa dónde estén
    const selectores = document.querySelectorAll('.select-playlist');
    
    selectores.forEach(select => {
        // Guardamos el ID de la canción que tiene asociada este select
        const songIndex = select.getAttribute('data-song-index');
        
        // Limpiamos el selector dejando solo la opción por defecto
        select.innerHTML = `<option value="" disabled selected>➕ Añadir a...</option>`;
        
        // Añadimos cada playlist que exista en nuestro objeto global
        Object.keys(playlists).forEach(nombrePlaylist => {
            const option = document.createElement('option');
            option.value = nombrePlaylist;
            option.textContent = nombrePlaylist;
            select.appendChild(option);
        });
    });
}





function mostrarCancionesArtista(artistaSeleccionado) {
    const listaPanel = document.getElementById('lista-canciones-artista');
    listaPanel.innerHTML = ''; // Limpiamos el panel anterior
    
    // Filtramos las canciones que pertenecen a este artista
    const cancionesFiltradas = cancionesDB.filter(c => c.artista.toLowerCase().includes(artistaSeleccionado.toLowerCase()));
    
    cancionesFiltradas.forEach(cancion => {
        const li = document.createElement('li');
        li.innerHTML = `
            <img src="${cancion.img}" width="200px" height="200px"> 
            <h3>${cancion.titulo}</h3> 
            <p>by ${cancion.artista}</p> 
            
            <div class="añadir-a-playlist">
                <select class="select-playlist" data-song-index="${cancion.id}">
                    <option value="" disabled selected>➕ Añadir a...</option>
                </select>
            </div>
        `;
        listaPanel.appendChild(li);
    });
    
    // ¡IMPORTANTE! Como acabamos de crear nuevos <select>, los rellenamos con las playlists actuales
    actualizarTodosLosSelectores();
    
    // Código para mostrar el panel (añadir clase 'abierto')
    document.getElementById('panel-artista').classList.add('abierto');
}






// Captura el cambio de cualquier select de playlist en la aplicación
document.addEventListener('change', function (event) {
    // Verificamos si el elemento que cambió tiene la clase 'select-playlist'
    if (event.target.classList.contains('select-playlist')) {
        const selectElement = event.target;
        const nombrePlaylistSeleccionada = selectElement.value;
        const songIndex = selectElement.getAttribute('data-song-index');

        if (nombrePlaylistSeleccionada) {
            // Llamamos a la función encargada de guardar la canción (adapta el nombre a tu código)
            agregarCancionAPlaylist(nombrePlaylistSeleccionada, songIndex);
            
            // (Opcional) Alerta de éxito con SweetAlert2 que ya tienes integrado
            Swal.fire({
                title: '¡Añadida!',
                text: `Canción agregada a la playlist: ${nombrePlaylistSeleccionada}`,
                icon: 'success',
                confirmButtonClass: 'confirmar'
            });

            // Reseteamos el selector a la opción por defecto "➕ Añadir a..."
            selectElement.value = "";
        }
    }
});





// ==========================================================================
// SECCIÓN: CONTROL DE GÉNEROS Y PANEL LATERAL (TARJETAS DINÁMICAS)
// ==========================================================================

// 1. Tu base de datos de canciones por género
const cancionesPorgenero = {
    "rock": [
        { titulo: "Believer", src: "./music/rock/Believer.mp3" },
        { titulo: "(I Can't Get No) Satisfaction", src: "./music/rock/(I-Can't-Get-No)-Satisfaction.mp3" },
        { titulo: "Don't Stop Me Now", src: "./music/rock/Don't-Stop-Me-Now.mp3" },
        { titulo: "Holiday", src: "./music/rock/Holiday.mp3" },
        { titulo: "I Was Made For Lovin You", src: "./music/rock/I-Was-Made-For-Lovin-You.mp3" },
    ],
    "pop": [
        { titulo: "Ahora te puedes marchar", src: "./music/pop/Ahora-te-puedes-marchar.mp3" },
        { titulo: "Baby One More Time", src: "./music/pop/Baby-One-More-Time.mp3" },
        { titulo: "Blinding Lights", src: "./music/pop/Blinding-Lights.mp3" },
        { titulo: "Mi-Mi-Mi", src: "./music/pop/Mi-Mi-Mi.mp3" },
        { titulo: "My-Ordinary-Life-The-Living-Tombstone", src: "./music/pop/My-Ordinary-Life-The-Living-Tombstone.mp3" },
    ],
    "urbano": [ // Corregido el nombre de la clave para que coincida con el HTML
        { titulo: "Amárrame", src: "./music/urbano/Amárrame.mp3" },
        { titulo: "Limbo", src: "./music/urbano/Limbo.mp3" },
        { titulo: "OLIMPO", src: "./music/urbano/OLIMPO.mp3" },
        { titulo: "Quedate-Quvedo", src: "./music/urbano/Quedate-Quvedo.mp3" },
        { titulo: "Stop", src: "./music/urbano/Stop.mp3" },
    ]
};

// 2. Captura de las tarjetas de género de tu HTML
const tarjetasGenero = document.querySelectorAll('#generos .album-card');

// 3. EVENTO PRINCIPAL: Al hacer clic en una tarjeta de género
tarjetasGenero.forEach(tarjeta => {
    tarjeta.addEventListener('click', () => {
        const generoId = tarjeta.getAttribute('data-genero');
        const canciones = cancionesPorgenero[generoId];

        // Limpiamos el contenedor del panel lateral para que no se mezclen con búsquedas anteriores
        listaCancionesArtista.innerHTML = "";

        if (canciones && canciones.length > 0) {
            // Ponemos el nombre del género en el título del panel lateral
            tituloArtista.textContent = generoId.toUpperCase();

            // Recorremos y dibujamos las tarjetas de canciones en el menú lateral
            canciones.forEach(cancion => {
                const li = document.createElement('li');
                
                // Generamos la misma estructura visual que tus tarjetas de canciones principales
                li.innerHTML = `
                    <img src="./imagenes/logo3.png" width="150px" height="150px" style="border-radius: 100%; object-fit: cover; border: 2px solid #f86903;"> 
                    <h3 style="margin: 15px 0 5px 0;">${cancion.titulo}</h3>
                    <p style="margin: 0 0 15px 0; font-size: 0.9rem;">Género: ${generoId}</p>
                    
                    <button class="btn-accion btn-reproducir-reps" style="padding: 5px 20px; border-radius: 10px; margin-bottom: 15px;">▶ Reproducir</button>
                    
                    <div class="añadir-a-playlist" style="width: 100%; border-top: 1px dashed rgba(250, 206, 145, 0.3); padding-top: 15px;">
                        <select class="select-playlist" data-src="${cancion.src}" data-titulo="${cancion.titulo}">
                            <option value="" disabled selected>➕ Añadir a...</option>
                        </select>
                    </div>
                `;

                // --- CLONAR PLAYLISTS REALES ---
                // Buscamos tus playlists creadas en el menú lateral para inyectarlas como opciones válidas
                const selectElemento = li.querySelector('.select-playlist');
                const playlistsExistentes = document.querySelectorAll('#listaDePlaylists li');
                
                playlistsExistentes.forEach(playlistLi => {
                    const nombrePlaylist = playlistLi.textContent.replace('❌', '').replace('🗑️', '').trim();
                    if(nombrePlaylist) {
                        const option = document.createElement('option');
                        option.value = nombrePlaylist;
                        option.textContent = nombrePlaylist;
                        selectElemento.appendChild(option);
                    }
                });

                // Lógica del botón Reproducir de esta canción de género
                const btnPlay = li.querySelector('.btn-reproducir-reps');
                btnPlay.addEventListener('click', () => {
                    if (reproductorAudio) {
                        reproductorAudio.src = cancion.src;
                        reproductorAudio.play();
                    }
                    if (infoCancionActual) infoCancionActual.textContent = `${cancion.titulo} (${generoId})`;
                    const btnPlayPause = document.getElementById('play-pause');
                    if (btnPlayPause) btnPlayPause.textContent = "⏸";
                });

                // Añadimos la tarjeta armada a la lista del panel
                listaCancionesArtista.appendChild(li);
            });

            // Abrimos el panel lateral reutilizando la misma estructura
            if (panelArtistaMenu) panelArtistaMenu.classList.add('abierto');
        }
    });
});