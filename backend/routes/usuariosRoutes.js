const express=require("express");

const router=
express.Router();

const usuariosController=
require("../controllers/usuariosController");


router.post(
"/",
usuariosController.crearUsuario
);

router.get(
"/",
usuariosController.consultarUsuarios
);

router.put(
"/:documento",
usuariosController.actualizarUsuario
);

module.exports=
router;