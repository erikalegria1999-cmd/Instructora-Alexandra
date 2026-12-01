const routeUsuarios = require("../controllers/UsuariosControllers")
const express = require("express")
const rutaUsuarios = express.Router()
const usuario = new routeUsuarios()



rutaUsuarios.post("/registrarUsuario",usuario.guardarUsuario)
rutaUsuarios.get("/verUsuario",usuario.verUsuario)
rutaUsuarios.get("/buscar/:id",usuario.buscarId)
rutaUsuarios.put("/editarUsuario",usuario.actualizar)
rutaUsuarios.delete("/eliminarUsuario",usuario.eliminar)

module.exports= rutaUsuarios
