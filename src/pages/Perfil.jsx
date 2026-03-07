import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import './Perfil.css'

export default function Perfil() {
  const { user, actualizarPerfil, cerrarSesion } = useAuth()
  const navigate = useNavigate()
  const [nombre, setNombre] = useState(user?.user_metadata?.nombre || user?.user_metadata?.full_name || '')
  const [ciudad, setCiudad] = useState(user?.user_metadata?.ciudad || '')
  const [guardado, setGuardado] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!user) { navigate('/auth'); return null }

  const handleGuardar = async () => {
    setLoading(true); setError('')
    const { error } = await actualizarPerfil({ nombre, ciudad })
    if (error) setError('No se pudo guardar. Intenta de nuevo.')
    else { setGuardado(true); setTimeout(() => setGuardado(false), 3000) }
    setLoading(false)
  }

  const inicial = nombre.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()

  return (
    <div className="perfil-page">
      <Navbar />
      <div className="perfil-container">
        <motion.div className="perfil-card card"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>

          <div className="perfil-avatar-big">{inicial}</div>
          <h1 className="perfil-nombre">{nombre || 'Sin nombre'}</h1>
          <p className="perfil-email">{user.email}</p>

          <div className="perfil-form">
            <div className="form-group">
              <label>Nombre</label>
              <input className="input" placeholder="¿Cómo te llamas?"
                value={nombre} onChange={e => setNombre(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Ciudad</label>
              <input className="input" placeholder="Ej: Bogotá, Medellín..."
                value={ciudad} onChange={e => setCiudad(e.target.value)} />
            </div>

            {error && <p className="perfil-error">{error}</p>}

            {guardado && (
              <motion.p className="perfil-ok"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                ✓ Perfil actualizado
              </motion.p>
            )}

            <button className="btn-primary perfil-save"
              onClick={handleGuardar} disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </div>

          <div className="perfil-stats">
            <button onClick={() => navigate('/historial')}>
              <span className="ps-icon">📊</span>
              <span>Mi historial emocional</span>
              <span className="ps-arrow">→</span>
            </button>
            <button onClick={() => navigate('/bienestar')}>
              <span className="ps-icon">🌿</span>
              <span>Módulo de bienestar</span>
              <span className="ps-arrow">→</span>
            </button>
            <button onClick={() => navigate('/formulario')}>
              <span className="ps-icon">🧠</span>
              <span>Nuevo diagnóstico</span>
              <span className="ps-arrow">→</span>
            </button>
          </div>

          <button className="perfil-logout" onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </motion.div>
      </div>
    </div>
  )
}
