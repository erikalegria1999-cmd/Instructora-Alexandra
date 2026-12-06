

const accesoControlls = require("../controllers/AccesoControllers")
const express = require("express")
const rutaAceso = express.Router()
const acceso = new accesoControlls()

require("dotenv").config()

const jwt = require("jsonwebtoken")
//next
function verificarToken(req,res,next){
    let token = req.headers.authorization
    jwt.verify(token,process.env.TOKEN_SECRETO,(error,accesos)=>{
        if(error){
            return res.json({"mensaje": "token invalido"})
        } else{
            req.acceso = accesos
            next()
        }
    })
}

rutaAceso.post("/registrarAcceso",acceso.Registrarse)
rutaAceso.post("/inicio",acceso.Inicio)


module.exports = rutaAceso





