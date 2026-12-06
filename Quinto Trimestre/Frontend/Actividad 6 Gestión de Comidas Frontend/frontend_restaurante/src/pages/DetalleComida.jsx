import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { Card, Button, Badge, Alert, Spinner, Row, Col } from "react-bootstrap"

function DetalleComida() {
    const { id } = useParams()
    const [comida, setComida] = useState(null)
    const [error, setError] = useState("")
    const [cargando, setCargando] = useState(true)

    const token = localStorage.getItem("token")

    useEffect(() => {
        const buscarPorId = async () => {
            if (!token) {
                setError("Debes iniciar sesión para ver el detalle de la comida.")
                setCargando(false)
                return
            }

            try {
                const respuesta = await fetch(`http://localhost:3000/comidas/buscarComida/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                const data = await respuesta.json()

                if (data.resultado) {
                    setComida(data.resultado)
                } else {
                    setError(data.mensaje || "Comida no encontrada.")
                }
            } catch {
                setError("Error de conexión con el servidor.")
            } finally {
                setCargando(false)
            }
        }

        buscarPorId()
    }, [id])

    if (cargando) {
        return (
            <div className="text-center my-5">
                <Spinner animation="border" />
            </div>
        )
    }

    if (error) {
        return (
            <div>
                <Alert variant="danger">{error}</Alert>
                <Button as={Link} to="/comidas" variant="secondary">
                    Volver a comidas
                </Button>
            </div>
        )
    }

    return (
        <Row className="justify-content-center">
            <Col md={8}>
                <Card className="shadow-sm">
                    {comida.imagen && (
                        <Card.Img
                            variant="top"
                            src={comida.imagen}
                            alt={comida.nombre}
                            style={{ maxHeight: "350px", objectFit: "cover" }}
                        />
                    )}
                    <Card.Body>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h2 className="mb-0">{comida.nombre}</h2>
                            <Badge bg={comida.disponible ? "success" : "secondary"}>
                                {comida.disponible ? "Disponible" : "No disponible"}
                            </Badge>
                        </div>

                        <p className="text-muted">
                            <strong>Categoría:</strong> {comida.categoria || "Sin categoría"}
                        </p>

                        <p>
                            <strong>Descripción:</strong>{" "}
                            {comida.descripcion || "Sin descripción registrada."}
                        </p>

                        <h4 className="text-primary mb-4">
                            Precio: ${Number(comida.precio).toLocaleString("es-CO")}
                        </h4>

                        <div className="d-flex gap-2">
                            <Button as={Link} to="/comidas" variant="secondary">
                                Volver al listado
                            </Button>
                            {token && (
                                <Button
                                    as={Link}
                                    to={`/comidas/editar/${comida.id}`}
                                    variant="warning"
                                >
                                    Editar comida
                                </Button>
                            )}
                        </div>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    )
}

export default DetalleComida