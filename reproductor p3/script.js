
const panelInfo = document.querySelector("#info-cancion");
const botonesPlay = document.querySelectorAll(".play")
 let siguiente= document.querySelector("#siguiente")
let anterior = document.querySelector("#anterior")
botonesPlay.forEach(function(boton) {
    
  
    boton.addEventListener("click", function() {
        
        const cancionElemento = boton.parentElement;
       
        const titulo = cancionElemento.querySelector("h3").innerText;
        const artista = cancionElemento.querySelector("p").innerText;
        
        panelInfo.innerHTML = `estas escuchando: <strong>${titulo}</strong> - ${artista}`;
        
    });
});
 
siguiente.addEventListener('click',function(boton){
    if(cancionElemento===siguiente){
        cancionElemento.parentElement

    }
})









