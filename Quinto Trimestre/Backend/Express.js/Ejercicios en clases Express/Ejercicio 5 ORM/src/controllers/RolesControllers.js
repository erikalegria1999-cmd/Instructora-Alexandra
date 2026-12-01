let Roles = require("../models/modelsRoles")

class RolesControllers {
    guardarRoles = async (req, res) => {
        let { nombre } = req.body
        let resultado = await Roles.create({ nombre })
        return res.json({
            mensaje: "rol Registrado",
            resultado
        })
    }

    verRoles = async (req, res) => {
        let respuesta = await Roles.findAll()
        return res.json({
            respuesta
        })
    }

    buscarId = async (req, res) => {
        const { id } = req.params
        let buscar = await Roles.findByPk(id)
        return res.json({
            resultado: buscar
        })
    }

    actualizarRoles = async (req, res) => {
        const { id } = req.params
        const { nombre } = req.body
        let buscar = await Roles.findByPk(id)
        if (!buscar) {
            return res.json({ mensaje: "Rol no encontrado" })
        }
        await buscar.update({ nombre })
        return res.json({
            mensaje: "Rol actualizado",
            resultado: buscar
        })
    }

    eliminarRoles = async (req, res) => {
        const { id } = req.params
        let buscar = await Roles.findByPk(id)
        if (!buscar) {
            return res.json({ mensaje: "Rol no encontrado" })
        }
        await buscar.destroy()
        return res.json({
            mensaje: "Rol eliminado"
        })
    }
}

module.exports = RolesControllers