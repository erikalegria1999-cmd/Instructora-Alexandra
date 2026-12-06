const ComidaControllers = require("../controllers/comidaControllers")
const express = require("express")
const rutaComida = express.Router()
const comida = new ComidaControllers()

require("dotenv").config()
const jwt = require("jsonwebtoken")

function VerificarToken(req,res,next){
    let token = req.headers.authorization
    if(!token){
        return res.json({
            mensaje: "token invalido"
        })
    }
    let tokenSB = token.split(" ")[1]
    jwt.verify(tokenSB, process.env.TOKEN_SECRETO,
        (error,usuario)=>{
            if(error){
                return res.json({
                    mensaje: "token invalido"
                })
            }else{
                req.usuario = usuario
                next()
            }
        }
    )
}
rutaComida.post("/registrarComida",VerificarToken, comida.GuardarComidas)
rutaComida.get("/verComida",VerificarToken,comida.VerComida)
rutaComida.get("/buscarComida/:id",VerificarToken,comida.BuscarId)
rutaComida.put("/editarComida/:id",VerificarToken,comida.ActualizarComida)
rutaComida.delete("/eliminarComida/:id",VerificarToken,comida.EliminarComida)

module.exports = rutaComida