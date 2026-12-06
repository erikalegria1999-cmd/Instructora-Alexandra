let conexion = require("../database/db")
let { DataTypes} = require("sequelize")

const Usuarios = conexion.define("usuarios",{
    id:{
        type: DataTypes.INTEGER,
        primaryKey:true, 
        autoIncrement:true
    },
    nombre:{
        type:DataTypes.STRING(100),
        allowNull:false
    },
    email:{
        type: DataTypes.STRING(200),
        allowNull: false,
        unique:true
    },
    contrasena:{
        type: DataTypes.STRING(100),
        allowNull:false


    },
    id_rol:{
        type: DataTypes.INTEGER,
        allowNull:false
    }
},{
    tableName:"usuarios",
    timestamps:false
})
    Usuarios.associate = (models) => {
        Usuarios.belongsTo(models.roles, {
            foreignKey: "id_rol",
            as: "rol"
        })

}

module.exports = Usuarios