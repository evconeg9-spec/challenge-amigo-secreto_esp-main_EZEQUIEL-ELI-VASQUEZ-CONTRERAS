// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
function agregarAmigo(){
    let amigo=document.querySelector('#amigo').value;
    if(amigo===''){
        alert('Por favor, ingrese un nombre válido.');
    }else{
        listaAmigos.push(amigo);
        mensajeListaAmigos=mensajeListaAmigos+amigo+'<br>';
        document.querySelector('#listaAmigos').innerHTML=mensajeListaAmigos;
        document.querySelector('#amigo').value='';
    }
}

function sortearAmigo(){
    let cantidadAmigos=listaAmigos.length;
    let indiceAmigo=Math.floor(Math.random()*cantidadAmigos);
    document.querySelector('#resultado').innerHTML="El amigo secreto sorteado es "+listaAmigos[indiceAmigo];
}

let listaAmigos =[];
let mensajeListaAmigos='';