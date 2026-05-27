async function guardarMedico(){

const datos={

usuario_id:usuario_id.value,
fecha_nacimiento:fecha_nacimiento.value,
direccion:direccion.value,
telefono:telefono.value

};

await fetch(

"http://localhost:3000/medicos",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(datos)

}

);

alert("Médico registrado");

}


async function consultarMedicos(){

const respuesta=

await fetch(
"http://localhost:3000/medicos"
);

const datos=

await respuesta.json();

let tabla="";

datos.forEach(m=>{

tabla+=`

<tr>

<td>${m.usuario_id}</td>
<td>${m.fecha_nacimiento}</td>
<td>${m.direccion}</td>
<td>${m.telefono}</td>

</tr>

`;

});

tablaMedicos.innerHTML=tabla;

}



async function actualizarMedico(){

const datos={

fecha_nacimiento:fecha_nacimiento.value,
direccion:direccion.value,
telefono:telefono.value

};

await fetch(

`http://localhost:3000/medicos/${usuario_id.value}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(datos)

}

);

alert("Actualizado");

}