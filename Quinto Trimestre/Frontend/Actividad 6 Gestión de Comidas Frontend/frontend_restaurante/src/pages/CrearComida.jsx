import { useState } from "react"
import { Form, Button, Card, Alert, Row, Col } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"

function CrearComida() {
    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [precio, setPrecio] = useState("")
    const [categoria, setCategoria] = useState("")
    const [imagen, setImagen] = useState("")
    const [disponible, setDisponible] = useState(true)
    const [error, setError] = useState("")
    const [cargando, setCargando] = useState(false)

    const navigate = useNavigate()
    const token = localStorage.getItem("token")

    const manejarCreacion = async (e) => {
        e.preventDefault()
        setError("")
        setCargando(true)

        try {
            const respuesta = await fetch("http://localhost:3000/comidas/registrarComida", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    nombre,
                    descripcion,
                    precio: precio === "" ? "" : Number(precio),
                    categoria,
                    imagen,
                    disponible
                })
            })

            const data = await respuesta.json()

            if (data.mensaje === "token invalido") {
                setError("Tu sesión expiró. Vuelve a iniciar sesión.")
            } else if (data.mensaje && data.mensaje.toLowerCase().includes("correctamente")) {
                navigate("/comidas")
            } else {
                setError(data.mensaje || "No se pudo registrar la comida.")
            }
        } catch {
            setError("Error de conexión con el servidor.")
        } finally {
            setCargando(false)
        }
    }

    return (
        <Row className="justify-content-center">
            <Col md={7}>
                <Card className="p-4 shadow-sm">
                    <Card.Body>
                        <h2 className="mb-4">Registrar Nueva Comida</h2>

                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form onSubmit={manejarCreacion}>
                            <Form.Group className="mb-3">
                                <Form.Label>Nombre *</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Ej: Bandeja Paisa"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Descripción</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    placeholder="Ingredientes o detalles del plato"
                                    value={descripcion}
                                    onChange={(e) => setDescripcion(e.target.value)}
                                />
                            </Form.Group>

                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Precio *</Form.Label>
                                        <Form.Control
                                            type="number"
                                            step="0.01"
                                            placeholder="Ej: 28000"
                                            value={precio}
                                            onChange={(e) => setPrecio(e.target.value)}
                                        />
                                    </Form.Group>
                                </Col>

                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Categoría</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Ej: Plato fuerte, Bebida, Postre"
                                            value={categoria}
                                            onChange={(e) => setCategoria(e.target.value)}
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-3">
                                <Form.Label>URL de la imagen</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="https://..."
                                    value={imagen}
                                    onChange={(e) => setImagen(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Check
                                    type="switch"
                                    id="disponible-crear"
                                    label="Disponible en el menú"
                                    checked={disponible}
                                    onChange={(e) => setDisponible(e.target.checked)}
                                />
                            </Form.Group>

                            <div className="d-flex gap-2">
                                <Button type="submit" variant="success" disabled={cargando}>
                                    {cargando ? "Guardando..." : "Guardar comida"}
                                </Button>
                                <Button as={Link} to="/comidas" variant="secondary">
                                    Cancelar
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    )
}

export default CrearComida