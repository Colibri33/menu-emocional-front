import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import ThreeBackground from '../components/ThreeBackground'
import './Carrito.css'

export default function Carrito() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const [items, setItems] = useState(state?.carrito || [])
  const [nombre, setNombre] = useState('')
  const [direccion, setDireccion] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const total = items.reduce((s, p) => s + p.precio * p.cantidad, 0)

  const cambiarCantidad = (id, delta) => {
    setItems(prev =>
      prev.map(p => p.id === id ? { ...p, cantidad: p.cantidad + delta } : p)
          .filter(p => p.cantidad > 0)
    )
  }

  const handlePedido = async () => {
    if (!nombre.trim() || !direccion.trim()) {
      setError('Por favor completa tu nombre y dirección.')
      return
    }
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    navigate('/confirmacion', { state: { nombre, total, items } })
  }

  if (items.length === 0) {
    return (
      <div className="carrito-empty">
        <ThreeBackground mood="default" />
        <motion.div className="empty-content"
          initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <div className="empty-icon">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <circle cx="28" cy="28" r="28" fill="#FEF3EC"/>
              <path d="M16 18h4l4 16h14l3-10H22" stroke="#C4632A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <circle cx="26" cy="38" r="2" fill="#C4632A"/>
              <circle cx="36" cy="38" r="2" fill="#C4632A"/>
            </svg>
          </div>
          <h2 className="empty-titulo">Tu carrito está vacío</h2>
          <p className="empty-sub">Explora el menú y elige lo que más te apetece hoy</p>
          <motion.button className="btn-ir-menu"
            onClick={() => navigate('/tienda')}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            Ver menú
          </motion.button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="carrito-page">
      <ThreeBackground mood="default" />

      {/* Topbar */}
      <div className="carrito-topbar">
        <button className="btn-volver" onClick={() => navigate(-1)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Volver al menú
        </button>
        <h1 className="carrito-titulo">Tu pedido</h1>
        <div />
      </div>

      <div className="carrito-layout">

        {/* ── Platos seleccionados ── */}
        <motion.div className="col-card"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}>

          <h2 className="col-titulo">Platos seleccionados</h2>

          <AnimatePresence>
            {items.map(item => (
              <motion.div key={item.id} className="carrito-item"
                layout exit={{ opacity: 0, y: -12 }}>

                {/* Foto grande */}
                <div className="item-foto-wrap">
                  <img src={item.foto} alt={item.nombre} className="item-foto" />
                </div>

                {/* Nombre + precio + controles */}
                <div className="item-bottom-row">
                  <div className="item-info">
                    <h3 className="item-nombre">{item.nombre}</h3>
                    <p className="item-precio-unit">${item.precio.toLocaleString('es-CO')} c/u</p>
                  </div>

                  <div className="item-qty-wrap">
                    <motion.button className="qty-btn"
                      onClick={() => cambiarCantidad(item.id, -1)}
                      whileTap={{ scale: 0.88 }}>−</motion.button>
                    <span className="qty-num">{item.cantidad}</span>
                    <motion.button className="qty-btn"
                      onClick={() => cambiarCantidad(item.id, 1)}
                      whileTap={{ scale: 0.88 }}>+</motion.button>
                  </div>

                  <span className="item-subtotal">
                    ${(item.precio * item.cantidad).toLocaleString('es-CO')}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Footer */}
          <div className="items-footer">
            <span className="items-footer-label">
              Total: <strong>${total.toLocaleString('es-CO')} COP</strong>
            </span>
            <span className="items-footer-envio">
              Envío: <span className="gratis-text">Gratis</span>
            </span>
          </div>
        </motion.div>

        {/* ── Datos del pedido ── */}
        <motion.div className="col-card"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}>

          <h2 className="col-titulo">Datos del pedido</h2>

          <div className="form-group">
            <label className="form-label">Tu nombre</label>
            <input
              type="text"
              placeholder="¿Cómo te llamas?"
              value={nombre}
              onChange={e => { setNombre(e.target.value); setError('') }}
              className={`form-input ${error && !nombre.trim() ? 'form-input-error' : ''}`}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Dirección de entrega</label>
            <input
              type="text"
              placeholder="Calle, barrio, ciudad..."
              value={direccion}
              onChange={e => { setDireccion(e.target.value); setError('') }}
              className={`form-input ${error && !direccion.trim() ? 'form-input-error' : ''}`}
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div className="error-box"
                initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}>
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="resumen-rows">
            <div className="resumen-row">
              <span>Subtotal</span>
              <span>${total.toLocaleString('es-CO')}</span>
            </div>
            <div className="resumen-row">
              <span>Domicilio</span>
              <span className="gratis-text">Gratis</span>
            </div>
            <div className="resumen-row resumen-total-row">
              <span>Total</span>
              <strong>${total.toLocaleString('es-CO')} COP</strong>
            </div>
          </div>

          <motion.button className="btn-confirmar"
            onClick={handlePedido}
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.03 }}
            whileTap={{ scale: 0.97 }}>
            {loading ? (
              <span className="btn-loading">
                <motion.span className="spinner"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }} />
                Procesando...
              </span>
            ) : 'Confirmar pedido'}
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
