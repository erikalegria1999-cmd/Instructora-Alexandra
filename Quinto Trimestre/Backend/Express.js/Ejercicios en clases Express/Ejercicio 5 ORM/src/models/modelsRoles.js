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

module.exports = Roles