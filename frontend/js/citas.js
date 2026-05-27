async function guardarCita(){

const datos={

paciente_id:paciente_id.value,
medico_id:medico_id.value,
fecha_inicio:fecha_inicio.value,
hora:hora.value,
motivo:motivo.value,
estado:estado.value

};

await fetch(

"http://localhost:3000/citas",

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(datos)

}

);

alert("Cita registrada");

}



async function consultarCitas(){

const respuesta=

await fetch(

"http://localhost:3000/citas"

);

const datos=

await respuesta.json();

let tabla="";

datos.forEach(c=>{

tabla+=`

<tr>

<td>${c.paciente_id}</td>
<td>${c.medico_id}</td>
<td>${c.fecha_inicio}</td>
<td>${c.hora}</td>
<td>${c.motivo}</td>

</tr>

`;

});

tablaCitas.innerHTML=tabla;

}



async function actualizarCita(){

const datos={

fecha_inicio:fecha_inicio.value,
hora:hora.value,
motivo:motivo.value,
estado:estado.value

};

await fetch(

`http://localhost:3000/citas/${paciente_id.value}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(datos)

}

);

alert("Actualizada");

}