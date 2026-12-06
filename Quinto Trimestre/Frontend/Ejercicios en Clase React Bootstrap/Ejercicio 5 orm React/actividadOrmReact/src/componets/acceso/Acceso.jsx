import { useState } from "react"

function Acceso() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [id_rols, setIdRols] = useState("")

    async function logeo() {
        let respuesta = await fetch("http://localhost:3020/acceso/inicio", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: email,
            contrasena: password,
            id_rol: id_rols,
        }),
        })

        let datos = await respuesta.json()
        console.log(datos)

        if (datos.token) {
        localStorage.setItem("usuario", datos.usuario)
        localStorage.setItem("token", datos.token)
        alert("Inicio de sesión correcto")
        } else {
        alert("Credenciales incorrectas")
        }
    }

    return (
        <div>
        <input
            placeholder="escribir email"
            onChange={(e) => setEmail(e.target.value)}
        />
        <input
            placeholder="escribir password"
            onChange={(e) => setPassword(e.target.value)}
        />
        <input
            placeholder="escribir id_rols"
            onChange={(e) => setIdRols(e.target.value)}
        />
        <button onClick={logeo}>Login</button>
        </div>
    )
    }

export default Acceso