const CSV_URL="https://docs.google.com/spreadsheets/d/e/2PACX-1vRyiFwx38JkG2NfE75xFMamIO_8VZ1NZ6xGa6Hyr8YfaCkcHTWJrC7TWpGV6TQ73-RZmfXcLbDmuMBC/pub?gid=1258700857&single=true&output=csv";

let participantes=[];

let indice=0;

const titulo=document.getElementById("titulo");

const texto=document.getElementById("texto");

const boton=document.getElementById("boton");

async function cargarCSV(){

const r=await fetch(CSV_URL);

const csv=await r.text();

const filas=csv.split(/\r?\n/);

for(let i=4;i<100 && i<filas.length;i++){

let c=filas[i].split(",");

let nombre=(c[9]||"").trim();

let palabra=(c[10]||"").trim();

if(nombre!="")

participantes.push({

nombre,

palabra

});

}

mezclar(participantes);

}

function mezclar(a){

for(let i=a.length-1;i>0;i--){

let j=Math.floor(Math.random()*(i+1));

[a[i],a[j]]=[a[j],a[i]];

}

}

boton.onclick=async()=>{

boton.disabled=true;

await cargarCSV();

mostrarParticipante();

};

function mostrarParticipante(){

if(indice>=participantes.length){

finJuego();

return;

}

titulo.innerHTML="PARTICIPANTE";

texto.innerHTML="<b style='font-size:42px'>"+participantes[indice].nombre+"</b>";

boton.innerHTML="VER PALABRA";

boton.disabled=false;

boton.onclick=mostrarPalabra;

}

function mostrarPalabra(){

titulo.innerHTML="PALABRA";

texto.innerHTML="<b style='font-size:42px;color:#d00000'>"+participantes[indice].palabra+"</b>";

boton.innerHTML="SIGUIENTE";

boton.onclick=()=>{

indice++;

mostrarParticipante();

};

}

function finJuego(){

let ganador=participantes[Math.floor(Math.random()*participantes.length)];

titulo.innerHTML="A JUGAR";

texto.innerHTML="<div style='font-size:32px'>Empieza:</div><br><div style='font-size:46px;font-weight:bold;color:#0a8f08'>"+ganador.nombre+"</div>";

boton.innerHTML="REINICIAR";

boton.onclick=()=>location.reload();

}