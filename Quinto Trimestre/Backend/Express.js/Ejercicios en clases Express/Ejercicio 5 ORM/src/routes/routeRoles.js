const RolesControllers = require("../controllers/RolesControllers")
const express = require("express")
const rutaRoles = express.Router()
const roles = new RolesControllers()
require("dotenv").config()

const jwt = require("jsonwebtoken")
//next
function verificarToken(req, res, next) {
    let token = req.headers.authorization
    if (!token) {
        return res.json({ "mensaje": "token invalido" })
    }

    let tokenSB = token.split(" ")[1]
    jwt.verify(tokenSB, process.env.TOKEN_SECRETO, (error, roles) => {
        if (error) {
            return res.json({ "mensaje": "token invalido" })
        } else {
            req.rol = roles
            next()
        }
    })
}


rutaRoles.post("/registrarRoles", roles.guardarRoles)
rutaRoles.get("/verRoles",verificarToken, roles.verRoles)
rutaRoles.get("/buscarRoles/:id", roles.buscarId)
rutaRoles.put("/editarRoles/:id", roles.actualizarRoles)
rutaRoles.delete("/eliminarRoles/:id", roles.eliminarRoles)

module.exports = rutaRoles