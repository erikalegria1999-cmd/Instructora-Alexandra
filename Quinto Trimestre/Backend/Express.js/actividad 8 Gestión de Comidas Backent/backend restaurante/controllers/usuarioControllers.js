const Usuarios = require("../models/modelUsuario")
const bcrypt = require("bcryptjs")

class UsuarioControllers {
    GuardarUsuario = async (req, res) => {
        let { nombre, correo, password } = req.body
        if (!nombre || !correo || !password) {
            return res.json({
                mensaje: "Todos los campos son obligatorios",
            })
        }
        const existeCorreo = await Usuarios.findOne({ where: { correo } })
        if (existeCorreo) {
            return res.json({
                mensaje: "El correo ya está registrado",
            })
        }

        const passwordEncriptada = await bcrypt.hash(password, 10)
        const resultado = await Usuarios.create({
            nombre,
            correo,
            password: passwordEncriptada,
        })
        return res.json({
            mensaje: "usuario Registrado Correctamente",
            resultado: {
                id: resultado.id,
                nombre: resultado.nombre,
                correo: resultado.correo,
            },
        })
    } //Guardar

    VerUsuario = async (req, res) => {
        let respuesta = await Usuarios.findAll({
            attributes: { exclude: ["password"] },
        })
        return res.json({
            respuesta,
        })
    } //Ver

    BuscarId = async (req, res) => {
        const { id } = req.params
        let buscar = await Usuarios.findByPk(id, {
            attributes: { exclude: ["password"] },
        })
        if (!buscar) {
            return res.json({
                mensaje: "Usuario no encontrado",
            })
        }
        return res.json({
            resultado: buscar,
        })
    } //BUSCARID

    Actualizar = async (req, res) => {
        const { id } = req.params
        const { nombre, correo, password } = req.body
        let buscar = await Usuarios.findByPk(id)
        if (!buscar) {
            return res.json({
                mensaje: "Usuario no encontrado",
            })
        }
        const datosActualizar = {
            nombre: nombre ?? buscar.nombre,
            correo: correo ?? buscar.correo,
        }
        if (password) {
            datosActualizar.password = await bcrypt.hash(password, 10)
        }
        await buscar.update(datosActualizar)
        return res.json({
            mensaje: "Usuario actualizado correctamente",
            resultado: {
                id: buscar.id,
                nombre: buscar.nombre,
                correo: buscar.correo,
            },
        })
    } //ACTUALIZAR
    Eliminar = async (req, res) => {
        const { id } = req.params
        let buscar = await Usuarios.findByPk(id)
        if (!buscar) {
            return res.json({
                mensaje: "Usuario no encontrado",
            })
        }
        await buscar.destroy()
        return res.json({
            mensaje: "usuario eliminado",
        })
    } //ELIMINAR
}

module.exports = UsuarioControllers