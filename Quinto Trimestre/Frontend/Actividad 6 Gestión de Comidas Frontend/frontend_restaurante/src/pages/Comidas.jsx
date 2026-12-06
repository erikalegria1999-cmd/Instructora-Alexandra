import { useState, useEffect } from "react"
import { Row, Col, Card, Button, Badge, Alert, Spinner } from "react-bootstrap"
import { Link } from "react-router-dom"

function Comidas() {
    const [comidas, setComidas] = useState([])
    const [mensaje, setMensaje] = useState("")
    const [error, setError] = useState("")
    const [cargando, setCargando] = useState(true)

    const token = localStorage.getItem("token")

    const obtenerComidas = async () => {
        setCargando(true)
        setError("")

        try {
            const respuesta = await fetch("http://localhost:3000/comidas/verComida", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            const data = await respuesta.json()

            if (data.mensaje === "token invalido") {
                setError("Debes iniciar sesión para consultar las comidas.")
                setComidas([])
            } else if (Array.isArray(data.resultado)) {
                setComidas(data.resultado)
            } else {
                setError(data.mensaje || "No se pudieron cargar las comidas.")
            }
        } catch {
            setError("Error de conexión con el servidor.")
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        if (!token) {
            setError("Inicia sesión para ver y administrar las comidas.")
            setCargando(false)
            return
        }
        obtenerComidas()
    }, [])

    const eliminarComida = async (id, nombre) => {
        const confirmar = window.confirm(`¿Estás seguro de eliminar "${nombre}"?`)
        if (!confirmar) return

        setMensaje("")
        setError("")

        try {
            const respuesta = await fetch(`http://localhost:3000/comidas/eliminarComida/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            const data = await respuesta.json()

            if (data.mensaje && data.mensaje.toLowerCase().includes("eliminada")) {
                setMensaje(data.mensaje)
                setComidas(comidas.filter((item) => item.id !== id))
            } else {
                setError(data.mensaje || "No se pudo eliminar la comida.")
            }
        } catch {
            setError("Error de conexión al intentar eliminar.")
        }
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Menú y Gestión de Comidas</h2>
                {token && (
                    <Button as={Link} to="/comidas/nuevo" variant="success">
                        + Nueva comida
                    </Button>
                )}
            </div>

            {mensaje && <Alert variant="success">{mensaje}</Alert>}
            {error && (
                <Alert variant="danger">
                    {error} {!token && <Link to="/login">Ir a iniciar sesión</Link>}
                </Alert>
            )}

            {cargando ? (
                <div className="text-center my-5">
                    <Spinner animation="border" />
                </div>
            ) : comidas.length === 0 && !error ? (
                <Alert variant="info">No hay comidas registradas todavía.</Alert>
            ) : (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {comidas.map((comida) => (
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

                                    <div className="d-flex gap-2 mt-2">
                                        <Button
                                            as={Link}
                                            to={`/comidas/${comida.id}`}
                                            variant="outline-primary"
                                            size="sm"
                                        >
                                            Ver detalle
                                        </Button>

                                        {token && (
                                            <>
                                                <Button
                                                    as={Link}
                                                    to={`/comidas/editar/${comida.id}`}
                                                    variant="warning"
                                                    size="sm"
                                                >
                                                    Editar
                                                </Button>
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => eliminarComida(comida.id, comida.nombre)}
                                                >
                                                    Eliminar
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    )
}

export default Comidas