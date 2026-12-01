let Usuarios = require("../models/modelsUsuario")
class UsuarioControllers {
    guardarUsuario =
    async(req,res)=>{
        let {nombre,contrasena,email,id_rol}=req.body
        let resultado = await Usuarios.create({nombre,contrasena,email,id_rol})
        return res.json({
            mensaje: "usuario Registrado"
        })
}
    verUsuario = async(req,res)=>{
        let respuesta = await Usuarios.findAll()
        return res.json({
            "respuesta":respuesta
        })
    }
    buscarId = async(req,res)=>{
        const{id}=req.params
        let buscar = await Usuarios.findByPk(id)
        return res.json({
            resultado : buscar
        })
    }
    actualizar = async(req,res)=>{
        const id=req.params.id
        const {nombre,contrasena,email}=req.body
        let buscar = await Usuarios.findByPk(id)
        if(buscar){
            await buscar.update({
                nombre,contrasena,email})}
    }
    eliminar = async(req,res)=>{
        let id = req.params.id
        let buscar = await Usuarios.findByPk(id)
        if (buscar){
            await buscar.destroy()
            return res.json({
                mensaje: "Usuario eliminado"
            })
        }
    }
}

module.exports= UsuarioControllers