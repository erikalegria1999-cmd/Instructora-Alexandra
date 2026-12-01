const express = require("express")
const cors = require("cors")
require("dotenv").config()

let app = express()
let PORT = process.env.PORT

const rutaUsuarios = require("./src/routes/routeUsuario")
const rutaRoles = require("./src/routes/routeRoles")
const rutaAcceso = require("./src/routes/routeAcesso")

app.use(express.json())
app.use(cors())

app.use("/usuario",rutaUsuarios)

app.use("/roles",rutaRoles)

app.use("/acceso",rutaAcceso)




app.listen(PORT, ()=>{
    console.log("servidor ejecutandose correctamente "+ PORT)
} )