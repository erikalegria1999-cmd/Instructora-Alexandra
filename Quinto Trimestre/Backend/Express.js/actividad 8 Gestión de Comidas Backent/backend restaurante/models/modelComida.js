const { DataTypes } = require("sequelize")
const conexion = require("../config/database")

const Comida = conexion.define(
    "Comida",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        descripcion: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        precio: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        categoria: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },
        imagen: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        disponible: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
        id_usuario: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: "comidas",
        timestamps: false,
    }
)

Comida.associate = (models) => {
    Comida.belongsTo(models.Usuario, {
        foreignKey: "id_usuario",
        as: "usuario"
    })
}

module.exports = Comida