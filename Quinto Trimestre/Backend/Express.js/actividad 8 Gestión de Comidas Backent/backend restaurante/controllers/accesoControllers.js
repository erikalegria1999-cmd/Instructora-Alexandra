
const Usuarios = require("../models/modelUsuario")

const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
require("dotenv").config()

class AccesoControllers {

    RegistrarUsuario = async (req, res) => {
        const { nombre, correo, password } = req.body
        if (!nombre || !correo || !password) {
            return res.json({
                mensaje: "Todos los campos son obligatorios"
            })
        }
        const existeUsuario = await Usuarios.findOne({
            where: { correo }
        })
        if (existeUsuario) {
            return res.json({
                mensaje: "El correo ya está registrado"
            })
        }
        const passwordBcrypt = await bcrypt.hash(password, 10)
        const respuesta = await Usuarios.create({
            nombre,
            correo,
            password: passwordBcrypt
        })
        const token = jwt.sign({
            id: respuesta.id,
            correo: respuesta.correo
        },
        process.env.TOKEN_SECRETO,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        })
        return res.json({
            mensaje: "Usuario registrado correctamente",
            usuario: correo,
            token
        })
    }

    Inicio = async (req, res) => {
        const { correo, password } = req.body
        if (!correo || !password) {
            return res.json({
                mensaje: "Correo y contraseña obligatorios"
            })
        }
        const datos = await Usuarios.findOne({
            where: { correo }
        })
        if (!datos) {
            return res.json({
                mensaje: "Credenciales incorrectas"
            })
        }
        const validarPassword = await bcrypt.compare(
            password,
            datos.password
        )
        if (!validarPassword) {
            return res.json({
                mensaje: "Credenciales incorrectas"
            })
        }
        const token = jwt.sign({
            id: datos.id,
            correo: datos.correo
        },
        process.env.TOKEN_SECRETO,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        })

        return res.json({
            mensaje: "Inicio de sesión exitoso",
            usuario: datos.correo,
            token
        })
    }
}

module.exports = AccesoControllers
