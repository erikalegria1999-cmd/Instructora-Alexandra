import { useState } from "react"
import { Form, Button, Card, Alert, Row, Col } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"

function Login() {
    const [correo, setCorreo] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [cargando, setCargando] = useState(false)
    const navigate = useNavigate()

    const manejarLogin = async (e) => {
        e.preventDefault()
        setError("")
        setCargando(true)

        try {
            const respuesta = await fetch("http://localhost:3000/acceso/inicio", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ correo, password })
            })

            const data = await respuesta.json()

            if (respuesta.ok && data.token) {
                localStorage.setItem("token", data.token)
                localStorage.setItem("usuario", JSON.stringify(data.usuario || { correo }))
                navigate("/comidas")
            } else {
                setError(data.mensaje || "Credenciales inválidas")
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
                        <h2 className="mb-4 text-center">Iniciar Sesión</h2>

                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form onSubmit={manejarLogin}>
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
                                variant="dark"
                                className="w-100"
                                disabled={cargando}
                            >
                                {cargando ? "Ingresando..." : "Ingresar"}
                            </Button>
                        </Form>

                        <p className="mt-3 mb-0 text-center text-muted">
                            ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
                        </p>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    )
}

export default Login