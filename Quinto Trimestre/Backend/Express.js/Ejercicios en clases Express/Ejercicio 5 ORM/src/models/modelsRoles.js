let conexion = require("../database/db")
let { DataTypes } = require("sequelize")

const Roles = conexion.define("roles", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: true
    }
}, {
    tableName: "roles",
    timestamps: false
})
    Roles.associate = (models) => {
        Roles.hasMany(models.usuarios, {
        foreignKey: "id_rol",
        as: "usuarios"
        })
}


module.exports = Roles