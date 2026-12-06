const conexion = require("../config/database")
const { DataTypes } = require("sequelize")

const Usuario = conexion.define(
    "usuarios",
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
        correo: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            },
        },
        password: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
    },
    {
        tableName: "usuarios",
        timestamps: false,
    }
)

Usuario.associate = (models) => {
    Usuario.hasMany(models.Comida, {
        foreignKey: "id_usuario",
        as: "comidas"
    })
}

module.exports = Usuario