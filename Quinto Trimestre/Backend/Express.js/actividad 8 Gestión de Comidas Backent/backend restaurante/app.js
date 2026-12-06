const express = require("express")
const cors = require("cors")
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 3000

//rutas
const rutaUsuarios =require("./routes/usuarioRoutes")
const rutaComidas = require("./routes/comidaRoutes")
const rutaAcceso = require("./routes/accesoRoutes")

app.use(express.json())
app.use(cors())

app.use("/usuarios",rutaUsuarios)
app.use("/comidas",rutaComidas)
app.use("/acceso",rutaAcceso)

app.listen(PORT,()=>{
    console.log("Servidor en funcionamiento "+ PORT)
})