import { Navbar, Nav, Container, Button } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"

function NavbarMenu() {
    const navigate = useNavigate()
    const token = localStorage.getItem("token")
    const usuarioRaw = localStorage.getItem("usuario")

    let usuario = null
    if (usuarioRaw) {
        try {
            usuario = JSON.parse(usuarioRaw)
        } catch {
            usuario = { correo: usuarioRaw }
        }
    }

    const cerrarSesion = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("usuario")
        navigate("/login")
    }

    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
            <Container>
                <Navbar.Brand as={Link} to="/">Restaurante App</Navbar.Brand>
                <Navbar.Toggle aria-controls="menu-principal" />
                <Navbar.Collapse id="menu-principal">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                        <Nav.Link as={Link} to="/comidas">Comidas</Nav.Link>
                        {token && (
                            <Nav.Link as={Link} to="/comidas/nuevo">Crear comida</Nav.Link>
                        )}
                    </Nav>

                    <Nav className="align-items-center gap-2">
                        {token ? (
                            <>
                                <Navbar.Text>
                                    {usuario?.correo || usuario?.nombre || "Usuario activo"}
                                </Navbar.Text>
                                <Button
                                    variant="outline-light"
                                    size="sm"
                                    onClick={cerrarSesion}
                                >
                                    Cerrar sesión
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login">Iniciar sesión</Nav.Link>
                                <Nav.Link as={Link} to="/register">Registrarse</Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default NavbarMenu