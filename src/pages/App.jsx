import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Formulario from './pages/Formulario'
import Diagnostico from './pages/Diagnostico'
import Tienda from './pages/Tienda'
import Carrito from './pages/Carrito'
import Confirmacion from './pages/Confirmacion'
import Auth from './pages/auth/Auth'
import Perfil from './pages/Perfil'
import Historial from './pages/Historial'
import Bienestar from './pages/bienestar/Bienestar'
import AuthCallback from './pages/AuthCallback'

<Route path="/auth/callback" element={<AuthCallback />} />
export default function App() {
  return (
    <Routes>
      <Route path="/"             element={<Landing />} />
      <Route path="/formulario"   element={<Formulario />} />
      <Route path="/diagnostico"  element={<Diagnostico />} />
      <Route path="/tienda"       element={<Tienda />} />
      <Route path="/carrito"      element={<Carrito />} />
      <Route path="/confirmacion" element={<Confirmacion />} />
      <Route path="/auth"         element={<Auth />} />
      <Route path="/perfil"       element={<Perfil />} />
      <Route path="/historial"    element={<Historial />} />
      <Route path="/bienestar"    element={<Bienestar />} />
    </Routes>
  )
}
