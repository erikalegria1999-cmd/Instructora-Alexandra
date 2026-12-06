import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export default function RegistrarRoles() {
    const [nombre, setNombre] = useState("")
    const [roles, setRoles] = useState([])
    const [idActualizar, setIdActualizar] = useState("")
    const [nuevoNombre, setNuevoNombre] = useState("")
    const navegar = useNavigate()

    async function obtenerRoles() {
        let token = localStorage.getItem("token")
        const res = await fetch("http://127.0.0.1:3020/roles/verRoles", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            }
        })
        const data = await res.json()
        setRoles(data.respuesta || [])
    }

    useEffect(() => {
        obtenerRoles()
    }, [])

    async function guardarRoles() {
        let token = localStorage.getItem("token")
        const resultado = await fetch("http://127.0.0.1:3020/roles/registrarRoles", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({ nombre })
        })

        const datos = await resultado.json()
        alert(datos.mensaje)
        setNombre("")
        await obtenerRoles()
        navegar("/usuario/registrarUsuarios")
    }

    function prepararActualizar(rol) {
        setIdActualizar(rol.id)
        setNuevoNombre(rol.nombre)
    }

    async function actualizarRol() {
        let token = localStorage.getItem("token")
        const resultado = await fetch(`http://127.0.0.1:3020/roles/editarRoles/${idActualizar}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({ nombre: nuevoNombre })
        })

        const datos = await resultado.json()
        alert(datos.mensaje)
        setIdActualizar("")
        setNuevoNombre("")
        await obtenerRoles()
    }

    async function eliminarRol(id) {
        let token = localStorage.getItem("token")
        const resultado = await fetch(`http://127.0.0.1:3020/roles/eliminarRoles/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            }
        })

        const datos = await resultado.json()
        alert(datos.mensaje)
        await obtenerRoles()
    }

    return (
        <div>
            <h1>Registrar Rol</h1>
            <br />

            <label htmlFor="nombre">Nombre</label>
            <input
                id="nombre"
                type="text"
                placeholder="Nombre del rol"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            <button onClick={guardarRoles}>Registrar</button>

            <hr />

            {idActualizar !== "" && (
                <div>
                    <h2>Actualizar rol</h2>
                    <input
                        type="text"
                        placeholder="Nuevo nombre del rol"
                        value={nuevoNombre}
                        onChange={(e) => setNuevoNombre(e.target.value)}
                    />
                    <button onClick={actualizarRol}>Guardar cambio</button>
                    <button onClick={() => setIdActualizar("")}>Cancelar</button>
                    <hr />
                </div>
            )}

            <h2>Roles creados</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {roles.map((rol) => (
                        <tr key={rol.id}>
                            <td>{rol.id}</td>
                            <td>{rol.nombre}</td>
                            <td>
                                <button onClick={() => prepararActualizar(rol)}>Actualizar</button>
                                <button onClick={() => eliminarRol(rol.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}