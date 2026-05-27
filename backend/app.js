const express=require("express");
const cors=require("cors");

const app=express();

app.use(cors());
app.use(express.json());

const usuariosRoutes=
require("./routes/usuariosRoutes");

app.use(
"/usuarios",
usuariosRoutes
);

const puerto=3000;

app.listen(
puerto,
()=>{

console.log(
`Servidor ejecutándose en puerto ${puerto}`
);

});