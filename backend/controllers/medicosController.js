const conexion=require("../config/conexion");

/* Crear médico */
exports.crearMedico=async(req,res)=>{

    const{
        usuario_id,
        fecha_nacimiento,
        direccion,
        telefono
    }=req.body;

    await conexion.query(
        `
        INSERT INTO medico
        (usuario_id,fecha_nacimiento,direccion,telefono)
        VALUES($1,$2,$3,$4)
        `,
        [
            usuario_id,
            fecha_nacimiento,
            direccion,
            telefono
        ]
    );

    res.json("Médico registrado");

};