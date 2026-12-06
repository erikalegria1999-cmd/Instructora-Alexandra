const Comida = require("../models/modelComida");

class ComidaControllers {
    GuardarComidas = async (req, res) => {
        let { nombre, descripcion, precio, categoria, imagen, disponible } =
            req.body;
        if (!nombre || precio === undefined || precio === "" || precio === null) {
            return res.json({
                mensaje: "El nombre y el precio son obligatorios",
            });
        }
        let resultado = await Comida.create({
            nombre,
            descripcion,
            precio,
            categoria,
            imagen,
            disponible: disponible ?? true,
            id_usuario: req.usuario.id,
        });
        return res.json({
            mensaje: "Comida registrada correctamente",
            resultado,
        });
    }; //guardar
    VerComida = async (req, res) => {
        let resultado = await Comida.findAll();
        return res.json({
            resultado,
        });
    }; //ver
    BuscarId = async (req, res) => {
        const { id } = req.params;
        let buscar = await Comida.findByPk(id);
        if (!buscar) {
            return res.json({
                mensaje: "Comida no encontrada",
            });
        }
        return res.json({
            resultado: buscar,
        });
    }; //buscar
    ActualizarComida = async (req, res) => {
        const { id } = req.params;
        const { nombre, descripcion, precio, categoria, imagen, disponible } =
            req.body;
        let buscar = await Comida.findByPk(id);
        if (!buscar) {
            return res.json({
                mensaje: "Comida no encontrada",
            });
        }
        await buscar.update({
            nombre,
            descripcion,
            precio,
            categoria,
            imagen,
            disponible,
        });
        return res.json({
            mensaje: "Comida actualizada correctamente",
            resultado: buscar,
        });
    }; //actualizar
    EliminarComida = async (req, res) => {
        const { id } = req.params;
        const buscar = await Comida.findByPk(id);
        if (!buscar) {
            return res.json({
                mensaje: "Comida no encontrada",
            });
        }
        await buscar.destroy();
        return res.json({
            mensaje: "Comida eliminada correctamente",
        });
    }; //eliminar
}

module.exports = ComidaControllers;
