import { BrowserRouter, Routes, Route } from "react-router-dom"
import Usuarios from "../src/componets/usuarios/Usuarios"
import Roles from "../src/componets/roles/Roles"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/usuario/registrarUsuarios" element={<Usuarios />} />
        <Route path="/roles/registrarRoles" element={<Roles />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App