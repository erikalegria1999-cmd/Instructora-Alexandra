import { useState, useEffect } from "react"
import { Form, Button, Card, Alert, Spinner, Row, Col } from "react-bootstrap"
import { Link, useNavigate, useParams } from "react-router-dom"

function EditarComida() {
    const { id } = useParams()
    const navigate = useNavigate()
    const token = localStorage.getItem("token")

    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [precio, setPrecio] = useState("")
    const [categoria, setCategoria] = useState("")
    const [imagen, setImagen] = useState("")
    const [disponible, setDisponible] = useState(true)
    const [error, setError] = useState("")
    const [cargandoDatos, setCargandoDatos] = useState(true)
    const [guardando, setGuardando] = useState(false)

    useEffect(() => {
        const cargarComida = async () => {
            try {
                const respuesta = await fetch(`http://localhost:3000/comidas/buscarComida/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                const data = await respuesta.json()

                if (data.resultado) {
                    const plato = data.resultado
                    setNombre(plato.nombre || "")
                    setDescripcion(plato.descripcion || "")
                    setPrecio(plato.precio ?? "")
                    setCategoria(plato.categoria || "")
                    setImagen(plato.imagen || "")
                    setDisponible(Boolean(plato.disponible))
                } else {
                    setError(data.mensaje || "Comida no encontrada.")
                }
            } catch {
                setError("Error de conexión al cargar la comida.")
            } finally {
                setCargandoDatos(false)
            }
        }

        cargarComida()
    }, [id])

    const manejarActualizacion = async (e) => {
        e.preventDefault()
        setError("")
        setGuardando(true)

        try {
            const respuesta = await fetch(`http://localhost:3000/comidas/editarComida/${id}`, {
                method: "PUT",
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
            } else if (data.mensaje && data.mensaje.toLowerCase().includes("actualizada")) {
                navigate("/comidas")
            } else {
                setError(data.mensaje || "No se pudo actualizar la comida.")
            }
        } catch {
            setError("Error de conexión con el servidor.")
        } finally {
            setGuardando(false)
        }
    }

    if (cargandoDatos) {
        return (
            <div className="text-center my-5">
                <Spinner animation="border" />
            </div>
        )
    }

    return (
        <Row className="justify-content-center">
            <Col md={7}>
                <Card className="p-4 shadow-sm">
                    <Card.Body>
                        <h2 className="mb-4">Editar Comida</h2>

                        {error && <Alert variant="danger">{error}</Alert>}

                        <Form onSubmit={manejarActualizacion}>
                            <Form.Group className="mb-3">
                                <Form.Label>Nombre *</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={nombre}
                                    onChange={(e) => setNombre(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Descripción</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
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
                                    value={imagen}
                                    onChange={(e) => setImagen(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Check
                                    type="switch"
                                    id="disponible-editar"
                                    label="Disponible en el menú"
                                    checked={disponible}
                                    onChange={(e) => setDisponible(e.target.checked)}
                                />
                            </Form.Group>

                            <div className="d-flex gap-2">
                                <Button type="submit" variant="warning" disabled={guardando}>
                                    {guardando ? "Actualizando..." : "Actualizar comida"}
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

export default EditarComida