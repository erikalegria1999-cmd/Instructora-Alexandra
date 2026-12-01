

const accesoControlls = require("../controllers/AccesoControllers")
const express = require("express")
const rutaAceso = express.Router()
const acceso = new accesoControlls()

rutaAceso.post("/registrarAcceso",acceso.Registrarse)



module.exports = rutaAceso





