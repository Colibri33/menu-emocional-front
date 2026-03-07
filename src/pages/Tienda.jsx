import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { MENU } from '../lib/data'

// Primeros 5 platos del menú como slides del hero
const FOTOS_HERO = MENU.slice(0, 5).map(p => ({ src: p.foto, nombre: p.nombre }))
import Navbar from '../components/Navbar'
import ThreeBackground from '../components/ThreeBackground'
import './Tienda.css'

function BanderaColombia() {
  return (
    <svg width="26" height="18" viewBox="0 0 26 18" style={{ borderRadius: 3, boxShadow: '0 1px 4px rgba(0,0,0,0.2)', flexShrink: 0 }}>
      <rect width="26" height="18" fill="#FCD116"/>
      <rect y="9" width="26" height="4.5" fill="#003893"/>
      <rect y="13.5" width="26" height="4.5" fill="#CE1126"/>
    </svg>
  )
}



export default function Tienda() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const mood = state?.mood
  const platoSugerido = state?.platoSugerido

  const [carrito, setCarrito] = useState(platoSugerido ? [{ ...platoSugerido, cantidad: 1 }] : [])
  const [filtro, setFiltro] = useState('Todos')
  const [toast, setToast] = useState(null)
  const [slideActivo, setSlideActivo] = useState(0)

  const categorias = ['Todos', ...new Set(MENU.map(p => p.categoria))]
  const platosVisibles = filtro === 'Todos' ? MENU : MENU.filter(p => p.categoria === filtro)

  const agregarAlCarrito = (plato) => {
    setCarrito(prev => {
      const existe = prev.find(p => p.id === plato.id)
      if (existe) return prev.map(p => p.id === plato.id ? { ...p, cantidad: p.cantidad + 1 } : p)
      return [...prev, { ...plato, cantidad: 1 }]
    })
    setToast(plato.nombre)
    setTimeout(() => setToast(null), 2200)
  }

  const totalItems = carrito.reduce((s, p) => s + p.cantidad, 0)
  const totalPrecio = carrito.reduce((s, p) => s + p.precio * p.cantidad, 0)

  return (
    <div className="tienda">
      <ThreeBackground mood={mood || 'default'} />
      <Navbar />

      {/* ── HERO SPLIT ── */}
      <div className="tienda-hero">

        {/* Lado izquierdo */}
        <motion.div className="hero-left"
          initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}>

          <motion.div className="hero-badge"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}>
            <BanderaColombia />
            <span>Cocina colombiana auténtica</span>
          </motion.div>

          <h1 className="hero-titulo">
            Nuestro<br />
            <span className="hero-script">Menú</span>
          </h1>

          <p className="hero-sub">
            Cada plato preparado con amor,<br />tradición y sabor colombiano.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-n">{MENU.length}</span>
              <span className="stat-l">Platos</span>
            </div>
            <div className="hero-divider" />
            <div className="hero-stat">
              <span className="stat-n">35</span>
              <span className="stat-l">Min entrega</span>
            </div>
            <div className="hero-divider" />
            <div className="hero-stat">
              <span className="stat-n">100%</span>
              <span className="stat-l">Colombiano</span>
            </div>
          </div>
        </motion.div>

        {/* Lado derecho — galería slides */}
        <div className="hero-right">
          <div className="slides-container">
            <AnimatePresence mode="wait">
              <motion.div key={slideActivo} className="slide-main"
                initial={{ opacity: 0, x: 60, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.96 }}
                transition={{ duration: 0.5 }}>
                <img src={FOTOS_HERO[slideActivo].src} alt={FOTOS_HERO[slideActivo].nombre} />
                <div className="slide-label">{FOTOS_HERO[slideActivo].nombre}</div>
              </motion.div>
            </AnimatePresence>

            {/* Thumbnails */}
            <div className="slides-thumbs">
              {FOTOS_HERO.map((f, i) => (
                <motion.button key={i}
                  className={`thumb ${i === slideActivo ? 'thumb-active' : ''}`}
                  onClick={() => setSlideActivo(i)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}>
                  <img src={f.src} alt={f.nombre} />
                </motion.button>
              ))}
            </div>

            {/* Navegación */}
            <div className="slides-nav">
              <button className="slide-btn" onClick={() => setSlideActivo(i => (i - 1 + FOTOS_HERO.length) % FOTOS_HERO.length)}>←</button>
              <div className="slide-dots">
                {FOTOS_HERO.map((_, i) => (
                  <button key={i} className={`slide-dot ${i === slideActivo ? 'slide-dot-active' : ''}`}
                    onClick={() => setSlideActivo(i)} />
                ))}
              </div>
              <button className="slide-btn" onClick={() => setSlideActivo(i => (i + 1) % FOTOS_HERO.length)}>→</button>
            </div>
          </div>
        </div>
      </div>

      {/* ── CUERPO ── */}
      <div className="tienda-body">

        {/* Carrito flotante */}
        <AnimatePresence>
          {totalItems > 0 && (
            <motion.button className="carrito-flotante"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => navigate('/carrito', { state: { carrito } })}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}>
              <span className="cf-count">{totalItems}</span>
              <span className="cf-label">Ver carrito</span>
              <span className="cf-precio">${totalPrecio.toLocaleString('es-CO')}</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Filtros grandes */}
        <div className="filtros-section">
          <p className="filtros-label">Explorar por categoría</p>
          <div className="filtros-row">
            {categorias.map(cat => (
              <motion.button key={cat}
                className={`filtro ${filtro === cat ? 'filtro-on' : ''}`}
                onClick={() => setFiltro(cat)}
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}>
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Título sección */}
        <div className="seccion-header">
          <h2 className="seccion-titulo">
            {filtro === 'Todos' ? 'Todos los platos' : filtro}
          </h2>
          <span className="seccion-count">{platosVisibles.length} platos</span>
        </div>

        {/* Grid */}
        <div className="platos-grid">
          <AnimatePresence>
            {platosVisibles.map((plato, i) => (
              <motion.div key={plato.id}
                className={`plato-card ${plato.mood_ideal === mood ? 'plato-highlighted' : ''}`}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ delay: i * 0.05 }}
                layout>

                {plato.mood_ideal === mood && (
                  <div className="plato-rec-badge">Para ti hoy</div>
                )}

                <div className="plato-img-wrap">
                  <img src={plato.foto} alt={plato.nombre} className="plato-foto" />
                  <div className="plato-img-top">
                    <span className="plato-cat-badge">{plato.categoria}</span>
                    <BanderaColombia />
                  </div>
                  <div className="plato-precio-overlay">
                    <span className="plato-precio">${plato.precio.toLocaleString('es-CO')}</span>
                    <span className="plato-moneda">COP</span>
                  </div>
                </div>

                <div className="plato-body">
                  <h3 className="plato-nombre">{plato.nombre}</h3>
                  <p className="plato-desc">{plato.descripcion}</p>
                  <div className="plato-tags">
                    {plato.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  {plato.calorias && (
                    <span className="plato-calorias">{plato.calorias} kcal</span>
                  )}
                </div>

                <div className="plato-footer">
                  <motion.button className="btn-agregar"
                    onClick={() => agregarAlCarrito(plato)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}>
                    Agregar al pedido
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Info strip */}
        <motion.div className="info-strip"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <div className="info-item">
            <strong>35 — 50 min</strong>
            <span>Tiempo de entrega</span>
          </div>
          <div className="info-sep" />
          <div className="info-item">
            <strong>Domicilio gratis</strong>
            <span>En tu primer pedido</span>
          </div>
          <div className="info-sep" />
          <div className="info-item info-bandera">
            <BanderaColombia />
            <div>
              <strong>100% colombiano</strong>
              <span>Ingredientes frescos y locales</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div className="toast"
            initial={{ opacity: 0, y: 30, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 30, x: '-50%' }}>
            {toast} agregado al carrito
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
