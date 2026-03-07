import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export default function Navbar() {
  const { user, cerrarSesion } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const nombre = user?.user_metadata?.full_name || user?.user_metadata?.nombre || user?.email?.split('@')[0] || ''
  const inicial = nombre.charAt(0).toUpperCase()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Inicio', path: '/' },
    { label: 'Menú', path: '/tienda' },
    { label: 'Bienestar', path: '/bienestar' },
    ...(user ? [{ label: 'Mi historial', path: '/historial' }] : []),
  ]

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Logo */}
      <button className="navbar-logo" onClick={() => navigate('/')}>
        <span className="logo-dona">Doña</span>
        <span className="logo-maria">María</span>
        <span className="logo-punto">·</span>
      </button>

      {/* Links */}
      <div className="navbar-links">
        {links.map(l => (
          <button
            key={l.path}
            className={`nav-link ${pathname === l.path ? 'nav-active' : ''}`}
            onClick={() => navigate(l.path)}
          >
            {l.label}
            {pathname === l.path && (
              <motion.div className="nav-indicator" layoutId="nav-indicator" />
            )}
          </button>
        ))}
      </div>

      {/* Auth */}
      <div className="navbar-auth">
        {user ? (
          <div className="user-menu-wrapper">
            <motion.button
              className="user-chip"
              onClick={() => setMenuOpen(o => !o)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="user-avatar">{inicial}</div>
              <span className="user-nombre">{nombre}</span>
              <svg className={`chevron-icon ${menuOpen ? 'open' : ''}`} width="12" height="12" viewBox="0 0 12 12">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              </svg>
            </motion.button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="user-dropdown"
                  initial={{ opacity: 0, y: -12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  <div className="dropdown-user-header">
                    <div className="dropdown-avatar">{inicial}</div>
                    <div>
                      <p className="dropdown-nombre">{nombre}</p>
                      <p className="dropdown-email">{user.email}</p>
                    </div>
                  </div>
                  <div className="dropdown-divider" />
                  <button onClick={() => { navigate('/perfil'); setMenuOpen(false) }}>Mi perfil</button>
                  <button onClick={() => { navigate('/historial'); setMenuOpen(false) }}>Mi historial</button>
                  <button onClick={() => { navigate('/bienestar'); setMenuOpen(false) }}>Bienestar</button>
                  <div className="dropdown-divider" />
                  <button className="logout-btn" onClick={cerrarSesion}>Cerrar sesión</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <motion.button
            className="btn-entrar"
            onClick={() => navigate('/auth')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Entrar
          </motion.button>
        )}
      </div>
    </motion.nav>
  )
}
