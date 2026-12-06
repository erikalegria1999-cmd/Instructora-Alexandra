import { Card, Button, Row, Col } from "react-bootstrap"
import { Link } from "react-router-dom"

function Home() {
    const token = localStorage.getItem("token")

    return (
        <Row className="justify-content-center">
            <Col md={8}>
                <Card className="p-4 shadow-sm text-center">
                    <Card.Body>
                        <h1 className="mb-3">Sistema de Gestión de Restaurante</h1>
                        <p className="text-muted mb-4">
                            Explora la carta de platos disponibles, consulta el detalle de cada comida
                            y administra el menú de tu restaurante.
                        </p>
                        <div className="d-flex justify-content-center gap-3 flex-wrap">
                            <Button as={Link} to="/comidas" variant="primary">
                                Ver comidas
                            </Button>
                            {token ? (
                                <Button as={Link} to="/comidas/nuevo" variant="success">
                                    Registrar comida
                                </Button>
                            ) : (
                                <>
                                    <Button as={Link} to="/login" variant="outline-dark">
                                        Iniciar sesión
                                    </Button>
                                    <Button as={Link} to="/register" variant="outline-primary">
                                        Crear cuenta
                                    </Button>
                                </>
                            )}
                        </div>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    )
}

export default Home