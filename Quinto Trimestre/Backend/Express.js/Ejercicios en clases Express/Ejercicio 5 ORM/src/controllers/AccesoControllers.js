const Usuarios = require("../models/modelsUsuario")
const roles = require("../models/modelsRoles")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
require("dotenv").config()

class AccesoControllers {
    Registrarse = async (req, res) => {
        let { nombre, email, contrasena, id_rol } = req.body
        let contrasenaencript = await bcrypt.hash(contrasena, 10)
        let respuesta = await Usuarios.create({
            nombre,
            email,
            contrasena: contrasenaencript,
            id_rol
        })

        const token = await jwt.sign(
            {
                id: respuesta.id,
                email: email,
                id_rol: id_rol
            },
            process.env.TOKEN_SECRETO,
            {
                expiresIn: "2h"
            }
        )

        return res.json({
            usuario: email,
            token: token
        })
    }

    Inicio = async(req,res) => {
        const{email,contrasena}=req.body
        const datos = awaitUsuarios.findAll({
            where:{
                email: email
            }
        })
        const validar = await bcrypt.compare(contrasena,respuesta.contrasena)
        if(validar){
            const token = await jwt.sign(
            {
                id: respuesta.id,
                email: respuesta.email,
                id_rol: respuesta.id_rol
            },
            process.env.TOKEN_SECRETO,
            {
                expiresIn: "2h"
            }
        )
        }
        return res.json({
            usuario: email,
            token: token
        })
    }
}

module.exports = AccesoControllers