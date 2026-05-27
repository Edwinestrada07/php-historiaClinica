async function guardarUsuario(){

    const datos={

        documento:
        documento.value,

        nombres:
        nombres.value,

        apellidos:
        apellidos.value,

        correo:
        correo.value,

        contrasena:
        contrasena.value,

        rol:
        rol.value

    };


    await fetch(

        "http://localhost:3000/usuarios",

        {

        method:"POST",

        headers:{
        "Content-Type":"application/json"
        },

        body:
        JSON.stringify(datos)

        }

    );

    alert(
        "Usuario guardado"
    );

}