const {Pool}=require("pg");

const conexion=new Pool({
    user:"postgres",
    host:"localhost",
    database:"historiaClinica",
    password:"12345",
    port:5432
});

module.exports=conexion;