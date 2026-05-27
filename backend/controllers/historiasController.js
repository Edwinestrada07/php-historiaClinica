const conexion=require("../config/conexion");

exports.crearHistoria=async(req,res)=>{

    const{
        paciente_id,
        fecha_creacion,
        resumen
    }=req.body;

    await conexion.query(
        `
        INSERT INTO historia
            (
                paciente_id,
                fecha_creacion,
                resumen
            )
        VALUES
        ($1,$2,$3)
        `,
        [
            paciente_id,
            fecha_creacion,
            resumen
        ]
    );

    res.json("Historia creada");

};