const conexion=require("../config/conexion");

    /* Crear usuario */
    exports.crearUsuario=async(req,res)=>{

        try{

            const{
                documento,
                nombres,
                apellidos,
                correo,
                contrasena,
                rol
            }=req.body;

            const sql=`
            INSERT INTO usuario
            (documento,nombres,apellidos,correo,contrasena,rol)
            VALUES($1,$2,$3,$4,$5,$6)
            `;

            await conexion.query(sql,
                [
                    documento,
                    nombres,
                    apellidos,
                    correo,
                    contrasena,
                    rol
                ]);

            res.json("Usuario registrado");

        }catch(error){

        res.status(500).json(error.message);

        }

    };

    /* Consultar usuarios */
    exports.consultarUsuarios=async(req,res)=>{

        const datos=
        await conexion.query(
            "SELECT * FROM usuario"
        );

        res.json(datos.rows);

    };


    /* Actualizar usuario */
    exports.actualizarUsuario=async(req,res)=>{

        const {documento}=req.params;

        const{
            nombres,
            apellidos,
            correo
        }=req.body;

        await conexion.query(
        `
            UPDATE usuario
            SET nombres=$1,
            apellidos=$2,
            correo=$3
            WHERE documento=$4
            `,
            [
                nombres,
                apellidos,
                correo,
                documento
            ]
        );

        res.json("Actualizado");
};