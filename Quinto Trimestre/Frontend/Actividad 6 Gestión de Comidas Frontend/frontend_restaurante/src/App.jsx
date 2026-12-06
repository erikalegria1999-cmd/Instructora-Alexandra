import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Container } from "react-bootstrap"
import NavbarMenu from "./components/NavbarMenu"
import RutaProtegida from "./components/RutaProtegida"


import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Comidas from "./pages/Comidas"
import DetalleComida from "./pages/DetalleComida"
import CrearComida from "./pages/CrearComida"
import EditarComida from "./pages/EditarComida"

function App() {
    return (
        <BrowserRouter>
            <NavbarMenu />
            <Container className="pb-5">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/comidas" element={<Comidas />} />
                    <Route path="/comidas/:id" element={<DetalleComida />} />
                    <Route
                        path="/comidas/nuevo"
                        element={
                            <RutaProtegida>
                                <CrearComida />
                            </RutaProtegida>
                        }
                    />
                    <Route
                        path="/comidas/editar/:id"
                        element={
                            <RutaProtegida>
                                <EditarComida />
                            </RutaProtegida>
                        }
                    />
                </Routes>
            </Container>
        </BrowserRouter>
    )
}

export default App