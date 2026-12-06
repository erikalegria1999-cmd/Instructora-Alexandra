import { BrowserRouter, Routes, Route } from "react-router-dom"
import Usuarios from "../src/componets/usuarios/Usuarios"
import Roles from "../src/componets/roles/Roles"
import Acceso from "./componets/acceso/Acceso"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/usuario/registrarUsuarios" element={<Usuarios />} />
        <Route path="/roles/registrarRoles" element={<Roles />} />
        <Route path="/acceso/registrarInicio" element={<Acceso></Acceso>} >
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App