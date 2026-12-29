import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import ThreeBackground from '../../components/ThreeBackground'
import './Auth.css'

/** Se abre desde el enlace del correo de recuperación, que ya trae una sesión temporal. */
export default function NuevaContrasena() {
  const { user, loading: cargandoSesion } = useAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const navigate = useNavigate()

  const guardar = async (e) => {
    e.preventDefault()
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }
    setError('')
    setGuardando(true)
    const { error } = await supabase.auth.updateUser({ password })
    setGuardando(false)
    if (error) setError('No se pudo guardar. Pide un enlace nuevo e intenta otra vez.')
    else navigate('/perfil')
  }

  const enlaceVencido = !cargandoSesion && !user

  return (
    <div className="auth-page">
      <ThreeBackground mood="tranquilo" />
      <form className="auth-card card" onSubmit={guardar}>
        <div className="auth-header">
          <h1 className="auth-title">Nueva contraseña</h1>
          <p className="auth-sub">
            {enlaceVencido
              ? 'Este enlace ya venció. Pide uno nuevo para continuar.'
              : 'Escribe la contraseña que usarás desde ahora.'}
          </p>
        </div>
        {!enlaceVencido && (
          <div className="form-group">
            <label htmlFor="nueva">Contraseña</label>
            <input id="nueva" className="input" type="password" autoComplete="new-password"
              placeholder="Mínimo 6 caracteres" value={password}
              onChange={(e) => setPassword(e.target.value)} />
          </div>
        )}
        {error && <div className="auth-error" role="alert">{error}</div>}
        {enlaceVencido ? (
          <button type="button" className="btn-primary auth-submit" onClick={() => navigate('/auth')}>Volver a Entrar</button>
        ) : (
          <button className="btn-primary auth-submit" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar contraseña'}</button>
        )}
      </form>
    </div>
  )
}
