const routeUsuarios = require("../controllers/UsuariosControllers")
const express = require("express")
const rutaUsuarios = express.Router()
const usuario = new routeUsuarios()
require("dotenv").config()

const jwt = require("jsonwebtoken")
//next 
function verificarToken(req, res, next) {
    let token = req.headers.authorization
    if (!token) {
        return res.json({ "mensaje": "token invalido" })
    }

    let tokenSB = token.split(" ")[1]
    jwt.verify(tokenSB, process.env.TOKEN_SECRETO, (error, usuarios) => {
        if (error) {
            return res.json({ "mensaje": "token invalido" })
        } else {
            req.usuario = usuarios
            next()
        }
    })
}

rutaUsuarios.post("/registrarUsuario", usuario.guardarUsuario)
rutaUsuarios.get("/verUsuario", verificarToken, usuario.verUsuario)
rutaUsuarios.get("/buscar/:id", verificarToken, usuario.buscarId)
rutaUsuarios.put("/editarUsuario/:id", verificarToken, usuario.actualizar)
rutaUsuarios.delete("/eliminarUsuario/:id", verificarToken, usuario.eliminar)

module.exports = rutaUsuarios