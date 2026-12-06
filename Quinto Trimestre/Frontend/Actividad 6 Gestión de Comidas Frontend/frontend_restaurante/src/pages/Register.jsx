import { useState } from "react"
import { Form, Button, Card, Alert, Row, Col } from "react-bootstrap"
import { Link } from "react-router-dom"

function Register() {
    const [nombre, setNombre] = useState("")
    const [correo, setCorreo] = useState("")
    const [password, setPassword] = useState("")
    const [mensaje, setMensaje] = useState("")
    const [error, setError] = useState("")
    const [cargando, setCargando] = useState(false)

    const manejarRegistro = async (e) => {
        e.preventDefault()
        setMensaje("")
        setError("")
        setCargando(true)

        try {
            const respuesta = await fetch("http://localhost:3000/usuarios/registrarUsuario", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ nombre, correo, password })
            })

            const data = await respuesta.json()

            if (!respuesta.ok) {
                setError(data.mensaje || "No se pudo completar el registro")
            } else if (data.mensaje && data.mensaje.toLowerCase().includes("correctamente")) {
                setMensaje(data.mensaje)
                setNombre("")
                setCorreo("")
                setPassword("")
            } else {
                setError(data.mensaje || "Verifica los datos ingresados")
            }
        } catch {
            setError("Error de conexión con el servidor")
        } finally {
            setCargando(false)
        }
    }

    return (
        <Row className="justify-content-center">
            <Col md={6}>
                <Card className="p-4 shadow-sm">
                    <Card.Body>
                        <h2 className="mb-4 text-center">Registro de Usuario</h2>

                        {mensaje && <Alert variant="success">{mensaje}</Alert>}
                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form onSubmit={manejarRegistro}>
                            <Form.Group className="mb-3">
                                <Form.Label>Nombre</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Ingresa tu nombre"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Correo electrónico</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder="correo@ejemplo.com"
                                    value={correo}
                                    onChange={(e) => setCorreo(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Contraseña</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Ingresa tu contraseña"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </Form.Group>

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-100"
                                disabled={cargando}
                            >
                                {cargando ? "Registrando..." : "Registrarse"}
                            </Button>
                        </Form>

                        <p className="mt-3 mb-0 text-center text-muted">
                            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link>
                        </p>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    )
}

export default Register