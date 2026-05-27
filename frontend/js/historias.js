async function guardarHistoria(){

const datos={

paciente_id:paciente_historia.value,
fecha_creacion:fecha_creacion.value,
resumen:resumen.value

};

await fetch(

"http://localhost:3000/historias",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(datos)

}

);

alert(
"Historia registrada"
);

}



async function consultarHistorias(){

const respuesta=

await fetch(

"http://localhost:3000/historias"

);

const datos=

await respuesta.json();

let tabla="";

datos.forEach(h=>{

tabla+=`

<tr>

<td>${h.paciente_id}</td>
<td>${h.fecha_creacion}</td>
<td>${h.resumen}</td>

</tr>

`;

});

tablaHistorias.innerHTML=tabla;

}



async function actualizarHistoria(){

const datos={

fecha_creacion:fecha_creacion.value,
resumen:resumen.value

};

await fetch(

`http://localhost:3000/historias/${paciente_historia.value}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(datos)

}

);

alert("Historia actualizada");

}