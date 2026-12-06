import { useEffect, useState } from "react"

export default function RegistrarUsuarios() {
    const [nombre, setNombre] = useState("")
    const [correo, setCorreo] = useState("")
    const [contrasena, setContrasena] = useState("")
    const [idRol, setIdRol] = useState("")
    const [roles, setRoles] = useState([])
    const [usuarios, setUsuarios] = useState([])

    const [idActualizar, setIdActualizar] = useState("")
    const [nombreEdit, setNombreEdit] = useState("")
    const [correoEdit, setCorreoEdit] = useState("")
    const [idRolEdit, setIdRolEdit] = useState("")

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

    async function obtenerUsuarios() {
        let token = localStorage.getItem("token")
        const res = await fetch("http://127.0.0.1:3020/usuario/verUsuarios", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            }
        })
        const data = await res.json()
        setUsuarios(data.respuesta || [])
    }

    useEffect(() => {
        obtenerRoles()
        obtenerUsuarios()
    }, [])

    async function guardarUsuario() {
        let token = localStorage.getItem("token")
        const resultado = await fetch("http://127.0.0.1:3020/usuario/registrarUsuario", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                nombre: nombre,
                email: correo,
                contrasena: contrasena,
                id_rol: Number(idRol)
            })
        })

        const datos = await resultado.json()
        alert(datos.mensaje)
        setNombre("")
        setCorreo("")
        setContrasena("")
        setIdRol("")
        await obtenerUsuarios()
    }

    function prepararActualizar(usuario) {
        setIdActualizar(usuario.id)
        setNombreEdit(usuario.name || usuario.nombre || "")
        setCorreoEdit(usuario.email || "")
        setIdRolEdit(usuario.id_rol || "")
    }

    async function actualizarUsuario() {
        let token = localStorage.getItem("token")
        const resultado = await fetch(`http://127.0.0.1:3020/usuario/editarUsuario/${idActualizar}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                nombre: nombreEdit,
                email: correoEdit,
                id_rol: Number(idRolEdit)
            })
        })

        const datos = await resultado.json()
        alert(datos.mensaje)
        setIdActualizar("")
        setNombreEdit("")
        setCorreoEdit("")
        setIdRolEdit("")
        await obtenerUsuarios()
    }

    async function eliminarUsuario(id) {
        let token = localStorage.getItem("token")
        const resultado = await fetch(`http://127.0.0.1:3020/usuario/eliminarUsuario/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            }
        })

        const datos = await resultado.json()
        alert(datos.mensaje)
        await obtenerUsuarios()
    }

    return (
        <div>
            <h1>Registrar Usuario</h1>

            <br />

            <label htmlFor="nombre">Nombre</label>
            <input
                id="nombre"
                type="text"
                placeholder="Nombre Usuario"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
            />
            <br />

            <label htmlFor="correo">Correo</label>
            <input
                id="correo"
                type="email"
                placeholder="Ejemplo@gmail.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
            />
            <br />

            <label htmlFor="contrasena">Contraseña</label>
            <input
                id="contrasena"
                type="password"
                placeholder="******"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
            />
            <br />

            <label htmlFor="rol">Rol</label>
            <select
                id="rol"
                value={idRol}
                onChange={(e) => setIdRol(e.target.value)}
            >
                <option value="">Selecciona un rol</option>
                {roles.map((rol) => (
                    <option key={rol.id} value={rol.id}>
                        {rol.nombre}
                    </option>
                ))}
            </select>
            <br />

            <button onClick={guardarUsuario}>Registrar</button>

            <hr />

            {idActualizar !== "" && (
                <div>
                    <h2>Actualizar usuario</h2>
                    <input
                        type="text"
                        placeholder="Nuevo nombre"
                        value={nombreEdit}
                        onChange={(e) => setNombreEdit(e.target.value)}
                    />
                    <input
                        type="email"
                        placeholder="Nuevo correo"
                        value={correoEdit}
                        onChange={(e) => setCorreoEdit(e.target.value)}
                    />
                    <select
                        value={idRolEdit}
                        onChange={(e) => setIdRolEdit(e.target.value)}
                    >
                        <option value="">Selecciona un rol</option>
                        {roles.map((rol) => (
                            <option key={rol.id} value={rol.id}>
                                {rol.nombre}
                            </option>
                        ))}
                    </select>
                    <button onClick={actualizarUsuario}>Guardar cambio</button>
                    <button onClick={() => setIdActualizar("")}>Cancelar</button>
                    <hr />
                </div>
            )}

            <h2>Usuarios registrados</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>ID Rol</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((usuario) => (
                        <tr key={usuario.id}>
                            <td>{usuario.id}</td>
                            <td>{usuario.name || usuario.nombre}</td>
                            <td>{usuario.email}</td>
                            <td>{usuario.id_rol}</td>
                            <td>
                                <button onClick={() => prepararActualizar(usuario)}>Actualizar</button>
                                <button onClick={() => eliminarUsuario(usuario.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}