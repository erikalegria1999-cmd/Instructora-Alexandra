import { useState, useEffect } from "react"
import { Row, Col, Card, Badge, Button, Alert, Spinner, Form } from "react-bootstrap"
import { Link } from "react-router-dom"

function Menu() {
    const [comidas, setComidas] = useState([])
    const [filtroCategoria, setFiltroCategoria] = useState("todas")
    const [soloDisponibles, setSoloDisponibles] = useState(false)
    const [error, setError] = useState("")
    const [cargando, setCargando] = useState(true)

    const token = localStorage.getItem("token")

    useEffect(() => {
        const cargarMenu = async () => {
            if (!token) {
                setError("Inicia sesión para consultar el menú disponible.")
                setCargando(false)
                return
            }

            try {
                const respuesta = await fetch("http://localhost:3000/comidas/verComida", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                const data = await respuesta.json()

                if (data.mensaje === "token invalido") {
                    setError("Tu sesión no es válida. Vuelve a iniciar sesión.")
                    setComidas([])
                } else if (Array.isArray(data.resultado)) {
                    setComidas(data.resultado)
                } else {
                    setError(data.mensaje || "No se pudo cargar el menú.")
                }
            } catch {
                setError("Error de conexión con el servidor.")
            } finally {
                setCargando(false)
            }
        }

        cargarMenu()
    }, [token])

    const categorias = ["todas", ...new Set(comidas.map((item) => item.categoria).filter(Boolean))]

    const comidasFiltradas = comidas.filter((comida) => {
        const coincideCategoria =
            filtroCategoria === "todas" || comida.categoria === filtroCategoria
        const coincideDisponibilidad = !soloDisponibles || Boolean(comida.disponible)
        return coincideCategoria && coincideDisponibilidad
    })

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                <h2 className="mb-0">Menú del Restaurante</h2>
                {token && (
                    <Button as={Link} to="/comidas" variant="outline-primary">
                        Ir a administración
                    </Button>
                )}
            </div>

            {error && (
                <Alert variant="danger">
                    {error} {!token && <Link to="/login">Iniciar sesión</Link>}
                </Alert>
            )}

            {!error && (
                <Row className="mb-4 g-3 align-items-center">
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>Filtrar por categoría</Form.Label>
                            <Form.Select
                                value={filtroCategoria}
                                onChange={(e) => setFiltroCategoria(e.target.value)}
                            >
                                {categorias.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat === "todas" ? "Todas las categorías" : cat}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>

                    <Col md={6} className="pt-md-4">
                        <Form.Check
                            type="switch"
                            id="solo-disponibles-menu"
                            label="Mostrar solo platos disponibles"
                            checked={soloDisponibles}
                            onChange={(e) => setSoloDisponibles(e.target.checked)}
                        />
                    </Col>
                </Row>
            )}

            {cargando ? (
                <div className="text-center my-5">
                    <Spinner animation="border" />
                </div>
            ) : comidasFiltradas.length === 0 && !error ? (
                <Alert variant="info">No hay comidas que coincidan con el filtro.</Alert>
            ) : (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {comidasFiltradas.map((comida) => (
                        <Col key={comida.id}>
                            <Card className="h-100 shadow-sm">
                                {comida.imagen ? (
                                    <Card.Img
                                        variant="top"
                                        src={comida.imagen}
                                        alt={comida.nombre}
                                        style={{ height: "200px", objectFit: "cover" }}
                                    />
                                ) : (
                                    <div
                                        className="bg-secondary text-white d-flex align-items-center justify-content-center"
                                        style={{ height: "200px" }}
                                    >
                                        Sin imagen
                                    </div>
                                )}

                                <Card.Body className="d-flex flex-column">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <Card.Title className="mb-0">{comida.nombre}</Card.Title>
                                        <Badge bg={comida.disponible ? "success" : "secondary"}>
                                            {comida.disponible ? "Disponible" : "No disponible"}
                                        </Badge>
                                    </div>

                                    <Card.Subtitle className="mb-2 text-muted">
                                        {comida.categoria || "Sin categoría"}
                                    </Card.Subtitle>

                                    <Card.Text className="fw-bold fs-5 mt-auto">
                                        ${Number(comida.precio).toLocaleString("es-CO")}
                                    </Card.Text>

                                    <Button
                                        as={Link}
                                        to={`/comidas/${comida.id}`}
                                        variant="primary"
                                        size="sm"
                                        className="mt-2"
                                    >
                                        Ver detalle
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    )
}

export default Menu