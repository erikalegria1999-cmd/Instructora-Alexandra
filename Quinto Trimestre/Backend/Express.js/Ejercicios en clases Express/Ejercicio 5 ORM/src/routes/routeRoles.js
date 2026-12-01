const RolesControllers = require("../controllers/RolesControllers")
const express = require("express")
const rutaRoles = express.Router()
const roles = new RolesControllers()

rutaRoles.post("/registrarRoles", roles.guardarRoles)
rutaRoles.get("/verRoles", roles.verRoles)
rutaRoles.get("/buscarRoles/:id", roles.buscarId)
rutaRoles.put("/editarRoles/:id", roles.actualizarRoles)
rutaRoles.delete("/eliminarRoles/:id", roles.eliminarRoles)

module.exports = rutaRoles