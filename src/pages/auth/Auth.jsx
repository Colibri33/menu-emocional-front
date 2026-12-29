import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { supabase } from '../../lib/supabase'
import ThreeBackground from '../../components/ThreeBackground'
import './Auth.css'

function OjoIcon({ visible }) {
  return visible ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  )
}

export default function Auth() {
  const [modo, setModo] = useState('login') // login | registro | recuperar
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [loading, setLoading] = useState(false)
  const [verPassword, setVerPassword] = useState(false)

  const { loginConGoogle, registrarse, iniciarSesion } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async () => {
    setError(''); setMensaje(''); setLoading(true)
    try {
      if (modo === 'registro') {
        const { data, error } = await registrarse(email, password, { nombre })
        if (error) throw error
        // Si Supabase no exige confirmar el correo, la sesión queda abierta de una vez
        if (data?.session) {
          navigate('/formulario')
          return
        }
        setMensaje('¡Cuenta creada! Revisa tu correo para confirmar.')
      } else if (modo === 'login') {
        const { error } = await iniciarSesion(email, password)
        if (error) throw error
        navigate('/formulario')
      } else if (modo === 'recuperar') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/reset`
        })
        if (error) throw error
        setMensaje('¡Listo! Revisa tu correo para restablecer tu contraseña.')
      }
    } catch (e) {
      const msgs = {
        'Invalid login credentials': 'Correo o contraseña incorrectos.',
        'User already registered': 'Este correo ya está registrado.',
        'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres.',
        'Email not confirmed': 'Debes confirmar tu correo antes de entrar.',
      }
      const sinConexion = /fetch|network/i.test(e.message || '')
      setError(
        msgs[e.message] ||
        (sinConexion
          ? 'El registro no está disponible en este momento. Puedes continuar sin cuenta.'
          : 'Ocurrió un error. Intenta de nuevo.')
      )
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    await loginConGoogle()
  }

  const cambiarModo = (nuevoModo) => {
    setModo(nuevoModo)
    setError('')
    setMensaje('')
    setVerPassword(false)
  }

  return (
    <div className="auth-page">
      <ThreeBackground mood="tranquilo" />

      <motion.div
        className="auth-card card"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className="auth-header">
          <button className="auth-logo" onClick={() => navigate('/')}>Doña María ·</button>
          <h1 className="auth-title">
            {modo === 'login' && 'Bienvenida de vuelta'}
            {modo === 'registro' && 'Crea tu cuenta'}
            {modo === 'recuperar' && 'Recuperar contraseña'}
          </h1>
          <p className="auth-sub">
            {modo === 'login' && 'Entra para ver tu historial y recomendaciones personalizadas.'}
            {modo === 'registro' && 'Guarda tu historial emocional y recibe sugerencias cada vez más personales.'}
            {modo === 'recuperar' && 'Te enviaremos un enlace para restablecer tu contraseña.'}
          </p>
        </div>

        {/* Google — solo en login y registro */}
        {modo !== 'recuperar' && (
          <>
            <button className="btn-google" onClick={handleGoogle}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continuar con Google
            </button>
            <div className="auth-divider"><span>o con correo</span></div>
          </>
        )}

        <AnimatePresence mode="wait">
          <motion.div key={modo}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>

            {modo === 'registro' && (
              <div className="form-group">
                <label>Tu nombre</label>
                <input className="input" placeholder="¿Cómo te llamas?" value={nombre}
                  onChange={e => setNombre(e.target.value)} />
              </div>
            )}

            <div className="form-group">
              <label>Correo electrónico</label>
              <input className="input" type="email" placeholder="tú@correo.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>

            {modo !== 'recuperar' && (
              <div className="form-group">
                <label>Contraseña</label>
                <div className="input-password-wrap">
                  <input
                    className="input input-password"
                    type={verPassword ? 'text' : 'password'}
                    placeholder={modo === 'registro' ? 'Mínimo 6 caracteres' : '••••••••'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                  />
                  <button
                    type="button"
                    className="btn-ojo"
                    onClick={() => setVerPassword(v => !v)}
                    tabIndex={-1}>
                    <OjoIcon visible={verPassword} />
                  </button>
                </div>
                {modo === 'login' && (
                  <button className="btn-olvidaste" onClick={() => cambiarModo('recuperar')}>
                    ¿Olvidaste tu contraseña?
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {error && (
          <motion.div className="auth-error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {error}
          </motion.div>
        )}
        {mensaje && (
          <motion.div className="auth-success" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {mensaje}
          </motion.div>
        )}

        <button className="btn-primary auth-submit" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Cargando...' : modo === 'login' ? 'Entrar' : modo === 'registro' ? 'Crear cuenta' : 'Enviar enlace'}
        </button>

        {modo === 'recuperar' ? (
          <p className="auth-switch">
            <button onClick={() => cambiarModo('login')}>← Volver al inicio de sesión</button>
          </p>
        ) : (
          <p className="auth-switch">
            {modo === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
            {' '}
            <button onClick={() => cambiarModo(modo === 'login' ? 'registro' : 'login')}>
              {modo === 'login' ? 'Regístrate' : 'Inicia sesión'}
            </button>
          </p>
        )}

        {modo !== 'recuperar' && (
          <p className="auth-skip" onClick={() => navigate('/formulario')}>
            Continuar sin cuenta →
          </p>
        )}
      </motion.div>
    </div>
  )
}