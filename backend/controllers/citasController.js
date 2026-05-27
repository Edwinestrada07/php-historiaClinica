const conexion=require("../config/conexion");

/* Crear cita */
exports.crearCita=async(req,res)=>{

    const{
        paciente_id,
        medico_id,
        fecha_inicio,
        fecha_fin,
        motivo,
        hora,
        estado
    }=req.body;

    await conexion.query(
        `
        INSERT INTO citamedica
            (
                paciente_id,
                medico_id,
                fecha_inicio,
                fecha_fin,
                motivo,
                hora,
                estado
            )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7)
        `,
        [
            paciente_id,
            medico_id,
            fecha_inicio,
            fecha_fin,
            motivo,
            hora,
            estado
        ]
    );

    res.json("Cita creada");

};